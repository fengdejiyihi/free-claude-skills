'use strict';
const byId = id => document.getElementById(id);
const deck = byId('deck'), stage = byId('stage'), rail = byId('rail'), screenBox = byId('screen');
const menu = byId('menu'), panel = byId('panel'), note = byId('note'), query = byId('query');
const lang = new URLSearchParams(location.search).get('lang');
let zh = /^(en|zh)$/.test(lang) ? lang === 'zh' : /^zh/i.test(navigator.language);
const label = (en, cn) => zh ? cn : en;
const icons = {
  edit:'M4 20l5-1L21 7l-4-4L5 15zM14 6l4 4',
  play:'M2 4h20M4 4v13h16V4M12 17v1m-4 4 4-4 4 4',
  export:'M12 3v12m-5-5 5 5 5-5M3 15v5h18v-5',
  undo:'M9 5 4 10l5 5M4 10h10a5 5 0 0 1 0 10',
  redo:'M15 5l5 5-5 5m5-5H10a5 5 0 0 0 0 10',
  language:'M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0M2 12h20M12 2C6 6 6 18 12 22 18 18 18 6 12 2Z',
  done:'M4 12l5 5L21 5', notes:'M4 3h16v18H4zM8 7h8M8 11h8M8 15h5',
  up:'M12 20V4m-6 6 6-6 6 6',down:'M12 4v16m-6-6 6 6 6-6',
  duplicate:'M9 9h12v12H9zM15 8V3H3v12h5',delete:'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
  find:'M18 10.5a7.5 7.5 0 1 0-15 0 7.5 7.5 0 0 0 15 0M16 16l5 5',
  theme:'M12 3a9 9 0 1 0 0 18c5 0-1-7 5-7 7 0 4-11-5-11ZM7 11h.4M10 7.5h.4M15 8h.4',
  close:'M6 6l12 12M18 6 6 18',add:'M12 4v16M4 12h16',
  prev:'M20 12H4l6-6m-6 6 6 6',next:'M4 12h16l-6-6m6 6-6 6'
};
const icon = id => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[id]}"/></svg>`;
const colors = ['#e8492f','#15937b','#6575ed','#d84d82'];
const fonts = document.createElement('style');
fonts.textContent = MEDIA.demo ? MEDIA.fonts : MEDIA.fonts.replace(/url\(data:[^)]+\)/g,(_,offset,css)=>
  css.slice(0,offset).split('@font-face').pop().includes('Caveat') ? 'url(vendor/caveat.woff2)' : 'url(vendor/patrickhand.woff2)');
document.head.append(fonts);
// Permanent Marker is Apache-2.0. Load it from Google Fonts at runtime only.
// Reuse the in-memory source in SVG export. Offline, keep Patrick Hand.
const titleReady = (async()=>{
  try {
    const response=await fetch('https://fonts.gstatic.com/s/permanentmarker/v16/Fh4uPib9Iyv2ucM6pGQMWimMp004La2Cf5b6jlg.woff2',{signal:AbortSignal.timeout(8000)});
    if(!response.ok)return;
    const bytes=new Uint8Array(await response.arrayBuffer());
    const face="@font-face{font-family:'Permanent Marker';src:url(data:font/woff2;base64,"+btoa(String.fromCharCode(...bytes))+") format('woff2')}";
    MEDIA.fonts+=face;
    fonts.textContent+=face;
    
    await document.fonts.load('40px "Permanent Marker"');
  } catch { /* bundled fallback */ }
})();

function makeSlide(s,i) {
  const slide = $(R[s.type](s,i));
  slide.querySelector('h1,h2,p.mk').classList.add('H');
  if (MEDIA.demo) for (const img of slide.querySelectorAll('img')) img.src = MEDIA.images[img.getAttribute('src')];
  return {slide,notes:s.notes || ''};
}
function cleanSlide(slide) {
  const copy = slide.cloneNode(true);
  copy.querySelectorAll('[contenteditable]').forEach(el => el.removeAttribute('contenteditable'));
  copy.querySelectorAll('.chart-edit').forEach(el => el.remove());
  copy.querySelectorAll('text').forEach(el => el.style.visibility = '');
  copy.classList.add('active');
  return copy;
}
// History shares untouched slide nodes. Only an edited page needs a new copy.
let pages = DECK.slides.map(makeSlide), slides = [], cur = 0, accent = '#e8492f', night = false;
let mode = '', origin = '', exporting = false, currentPanel = '', field, selection, typing;
const past = [], future = [];
const snapshot = () => ({pages:pages.slice(),cur,accent,night});
function syncHistory() {
  byId('undo').disabled = !past.length;
  byId('redo').disabled = !future.length;
}
function record(target) {
  if (target && typing === target) return;
  typing = target;
  if (past.length === 50) past.shift();
  past.push(snapshot());
  future.length = 0;
  syncHistory();
}
function restore(from,to) {
  if (!from.length) return;
  to.push(snapshot());
  ({pages,cur,accent,night} = from.pop());
  render();
}
function changed(i) {
  pages[i] = {...pages[i],slide:cleanSlide(slides[i])};
  thumbnail(i);
  sync();
}
function title(i) {
  return slides[i].querySelector('.H').textContent.trim().replace(/\s+/g,' ') || label('Untitled','未命名');
}
function ui() {
  document.documentElement.lang = zh ? 'zh' : 'en';
  const labels = {
    notice:['Preview · changes are not saved','预览 · 修改不会保存'],sort:['Drag to reorder','拖动排序'],
    crumb:['Presentation /','演示文稿 /'],hint:['Select text or click a text box. Without a selection, styles apply to the slide title.','选中文字或点击文本框。未选择时，样式应用于本页标题。'],
    headline:['Headline','标题'],bodyText:['Body','正文'],accentText:['Accent','强调色'],colorLabel:['Accent colour','强调色'],
    paperLabel:['Paper','纸张'],light:['Light','浅色'],dark:['Dark','深色'],exit:['Exit · Esc','退出 · Esc']
  };
  for (const [id,pair] of Object.entries(labels)) byId(id).textContent = label(...pair);
  const buttons = {
    edit:['Edit','编辑'],present:['Present','演示'],play:['Present','演示'],done:['Done','完成'],export:['Export','导出'],
    undo:['Undo','撤销'],redo:['Redo','重做'],language:['中文','English'],speaker:['Speaker notes','演讲者备注'],
    up:['Move up','上移'],down:['Move down','下移'],duplicate:['Duplicate','复制'],delete:['Delete','删除'],
    find:['Find','查找'],text:['Text styles','文字样式'],theme:['Theme','主题'],notes:['Speaker notes','演讲者备注'],
    close:['Close panel','关闭面板'],prev:['Previous slide','上一页'],next:['Next slide','下一页']
  };
  for (const [id,pair] of Object.entries(buttons)) {
    const b = byId(id), name = label(...pair);
    b.title = b.ariaLabel = name + (id==='edit' ? ' (E)' : '');
    b.innerHTML = id==='text' ? '<strong style="font-size:17px">Aa</strong>' : icon(({present:'play',speaker:'notes'})[id]||id);
    if (['edit','present','play','done','export'].includes(id)) b.append(name);
  }
  stage.querySelectorAll('.add').forEach((b,i)=>b.title=b.ariaLabel=label('Add slide after ','在此页后添加幻灯片 · ')+(i+1));
  [...rail.children].forEach((b,i)=>b.ariaLabel=label('Slide ','第 ')+(i+1)+(zh?' 页':'')+' · '+title(i));
  query.placeholder = query.ariaLabel = label('Search slides','搜索幻灯片');
  note.ariaLabel = byId('notes').title;
  colors.forEach((color,i)=>{
    const b = byId('color-'+i);
    b.title = b.ariaLabel = label(['Original','Jade','Indigo','Rose'][i],['原色','青绿','靛蓝','玫红'][i]);
  });
  if(currentPanel) byId('panelTitle').textContent=byId(currentPanel).title;
  sync();
}
function applyTheme() {
  document.documentElement.style.setProperty('--acc',accent);
  for (const slide of document.querySelectorAll('.slide')) {slide.classList.toggle('night',night);slide.classList.toggle('recolored',accent!==colors[0]);}
  colors.forEach((c,i)=>byId('color-'+i).setAttribute('aria-pressed',String(accent===c)));
  byId('dark').setAttribute('aria-pressed',String(night));
  byId('light').setAttribute('aria-pressed',String(!night));
}
function theme(color,dark) {
  if (color===accent && night===dark) return;
  record();
  accent=color;
  night=dark;
  applyTheme();
}
colors.forEach((c,i)=>{
  const b = document.createElement('button');
  b.id='color-'+i;
  b.style.setProperty('--swatch',c);
  b.onclick=()=>theme(c,night);
  byId('palette').append(b);
});
byId('light').onclick=()=>theme(accent,false);
byId('dark').onclick=()=>theme(accent,true);

function fit() {
  if (mode==='print') return;
  stage.style.setProperty('--zoom',stage.getBoundingClientRect().width/1920);
  if(mode==='editing') rail.style.setProperty('--zoom',rail.querySelector('.mini').clientWidth/1920);
}
function thumbnail(i) {
  const b = rail.children[i];
  b.querySelector('.mini').replaceChildren(cleanSlide(slides[i]));
  b.querySelector('.caption span').textContent = title(i);
  b.ariaLabel = label('Slide ','第 ')+(i+1)+(zh?' 页':'')+' · '+title(i);
}
function sync() {
  const n=slides.length;
  byId('total').textContent=label('Slides','幻灯片')+' · '+n;
  byId('count').textContent=(cur+1)+' / '+n;
  byId('title').textContent=byId('subject').textContent=title(cur);
  if(note.value!==pages[cur].notes) note.value=pages[cur].notes;
  byId('up').disabled=byId('prev').disabled=cur===0;
  byId('down').disabled=byId('next').disabled=cur===n-1;
  byId('delete').disabled=n===1;
  syncHistory();
}
function select(i) {
  if(i!==cur) field=selection=typing=null;
  cur=i;
  sync();
  slides.forEach((s,k)=>{
    stage.children[k].classList.toggle('current',k===i);
    if (rail.children[k]) rail.children[k].setAttribute('aria-current',String(k===i));
  });
  if (mode==='editing') {
    const b=rail.children[i];
    if (b.offsetTop<rail.scrollTop || b.offsetTop+b.offsetHeight>rail.scrollTop+rail.clientHeight)
      b.scrollIntoView({block:'nearest'});
  }
}
function go(i) {
  if(i<0||i>=slides.length) return;
  select(i);
  if(mode!=='present') screenBox.scrollTop=stage.children[i].offsetTop-stage.firstElementChild.offsetTop;
}
screenBox.onscroll=()=>{
  if (!['editing','reader'].includes(mode)) return;
  const center=screenBox.scrollTop+screenBox.clientHeight/2;
  let nearest=0, best=Infinity;
  [...stage.children].forEach((page,i)=>{
    const d=Math.abs(page.offsetTop+page.firstElementChild.offsetHeight/2-center);
    if(d<best) {nearest=i;best=d;}
  });
  if(nearest!==cur) select(nearest);
};
function move(from,to) {
  if(from===to || to<0 || to>=pages.length) return;
  record();
  pages.splice(to,0,pages.splice(from,1)[0]);
  cur=to;
  render();
}
function insert(i,item) {
  record();
  pages.splice(i+1,0,item);
  cur=i+1;
  render();
}
function add(i) {
  const slide=$(`<section class="slide">
    <div style="position:absolute;left:110px;top:330px;width:1540px">
      <div class="H mk" style="font-size:116px"></div><div class="lead cv" style="margin-top:42px;font-size:46px"></div>
    </div></section>`);
  slide.querySelector('.H').textContent=label('A new chapter','新的篇章');
  slide.querySelector('.lead').textContent=label('Click to add your story.','点击这里，写下你的故事。');
  insert(i,{slide,notes:''});
}
let dragging;
function makeThumb(i) {
  const b=$(`<button class="thumb" id="slide-${i+1}" draggable="true"><div class="mini" inert></div><div class="caption"><small>${i+1}</small><span></span></div></button>`);
  rail.append(b);
  thumbnail(i);
  b.onclick=()=>go(i);
  b.ondragstart=e=>{dragging=i;e.dataTransfer.setData('text/plain',String(i));e.dataTransfer.effectAllowed='move';};
  b.ondragover=e=>{if(dragging!=null){e.preventDefault();b.classList.add('over');}};
  b.ondragleave=()=>b.classList.remove('over');
  b.ondrop=e=>{
    e.preventDefault();
    b.classList.remove('over');
    if(dragging!=null) move(dragging,i);
    dragging=null;
  };
  b.ondragend=()=>{dragging=null;};
}
function render() {
  field=selection=typing=null;
  stage.replaceChildren();
  rail.replaceChildren();
  slides=pages.map(({slide},i)=>{
    const live=cleanSlide(slide);
    const folio=live.querySelector('.foot span:last-child');
    if(folio) folio.textContent=DECK.event+' · '+(i+1)+'/'+pages.length;
    if(mode==='print') stage.append(live);
    else {
      const page=$('<div class="page"><div class="card"></div></div>');
      page.firstChild.append(live);
      if(mode==='editing'){
        const gap=$(`<div class="gap"><button class="add" id="add-${i+1}">${icon('add')}</button></div>`);
        gap.firstChild.onclick=()=>add(i);
        page.append(gap);
        editable(live);
      }
      stage.append(page);
    }
    return live;
  });
  if(mode==='editing') slides.forEach((s,i)=>makeThumb(i));
  applyTheme();
  if(mode==='print') return;
  ui();
  fit();
  go(cur);
  if(mode==='editing'){
    slides.forEach(chartEditors);
    if(currentPanel==='find') search();
  }
}
function switchMode(next) {
  document.activeElement.blur();
  window.getSelection().removeAllRanges();
  showMenu(false);
  openPanel('');
  mode=next;
  document.body.className=mode;
  render();
}
function present() {
  origin=mode;
  switchMode('present');
  if (deck.requestFullscreen && document.fullscreenEnabled) {
    try { deck.requestFullscreen().catch(fit); } catch { fit(); }
  }
}
function exitShow() {
  if(mode!=='present') return;
  switchMode(origin);
  if(document.fullscreenElement===deck) document.exitFullscreen().catch(fit);
}
document.addEventListener('fullscreenchange',()=>{
  if(!document.fullscreenElement) exitShow();
  fit();
});
screenBox.onclick=e=>{if(mode==='present')go(cur+(e.clientX>innerWidth/2?1:-1));};
byId('edit').onclick=()=>switchMode('editing');
byId('done').onclick=()=>switchMode('reader');
byId('play').onclick=byId('present').onclick=present;
byId('exit').onclick=exitShow;
byId('prev').onclick=()=>go(cur-1);
byId('next').onclick=()=>go(cur+1);
byId('language').onclick=()=>{zh=!zh;ui();if(currentPanel==='find')search();};
byId('undo').onclick=()=>restore(past,future);
byId('redo').onclick=()=>restore(future,past);
byId('up').onclick=()=>move(cur,cur-1);
byId('down').onclick=()=>move(cur,cur+1);
byId('duplicate').onclick=()=>insert(cur,pages[cur]);
byId('delete').onclick=()=>{
  if(pages.length<2)return;
  record();
  pages.splice(cur,1);
  cur=Math.min(cur,pages.length-1);
  render();
};
// SVG text has no native contenteditable caret. Position an HTML editing
// surface over each label. The real SVG remains the source for rendering.
function chartEditors(slide) {
  for (const text of slide.querySelectorAll('text')) {
    if(text.textContent==="“") continue;
    const box = text.getBBox(), css = getComputedStyle(text);
    const edit = document.createElement('div');
    edit.className = 'chart-edit';
    edit.contentEditable = 'plaintext-only';
    edit.textContent = text.textContent;
    Object.assign(edit.style, {left: box.x+'px', top:box.y+'px',
      font:css.font, lineHeight:box.height+'px', color:'transparent'});
    edit.chartLabel = text; edit.onfocus = () => { text.style.visibility='hidden'; edit.style.color=getComputedStyle(text).fill; };
    edit.oninput = () => { text.textContent = edit.textContent; };
    edit.onblur = () => { text.style.visibility=''; edit.style.color='transparent'; edit.style.left=text.getBBox().x+'px'; };
    slide.append(edit);
  }
}
function editable(slide) {
  for(const el of slide.querySelectorAll('*')){
    if(el.parentElement.closest('.field') || el.closest('svg,.folio span:last-child,.foot span:last-child')) continue;
    if(![...el.childNodes].some(n=>n.nodeType===3 && n.textContent.trim()) && !el.matches('.H,.field'))continue;
    if(!el.matches('.H') && [...el.children].some(c=>!c.matches('span,br,em,strong,b,i,small'))) continue;
    el.classList.add('field');
    el.contentEditable='true';
  }
}
stage.addEventListener('focusin',e=>{
  if(!e.target.isContentEditable)return;
  select(slides.indexOf(e.target.closest('.slide')));
  field=e.target;
  selection=null;
});
function saveSelection(){
  const sel=getSelection();
  if(!field || document.activeElement!==field || !sel.rangeCount)return;
  const r=sel.getRangeAt(0);
  selection=!r.collapsed && field.contains(r.commonAncestorContainer) ? r.cloneRange() : null;
}
document.addEventListener('selectionchange',saveSelection);
// A toolbar click must not collapse the selection before the format is applied.
for(const id of ['text','styles']) byId(id).onmousedown=e=>{
  if(e.target.closest('button') && field && field===document.activeElement){
    saveSelection();
    e.preventDefault();
  }
};
note.onblur=()=>{typing=null;};
stage.addEventListener('focusout',note.onblur);
stage.onpaste=e=>{
  if(e.target.isContentEditable){
    e.preventDefault();
    document.execCommand('insertText',false,e.clipboardData.getData('text/plain'));
  }
};
stage.ondrop=e=>e.preventDefault();
stage.oninput=e=>{
  const i=slides.indexOf(e.target.closest('.slide'));
  if(i<0) return;
  cur=i;
  record(e.target);
  changed(i);
};
note.oninput=()=>{
  record(note);
  pages[cur]={...pages[cur],notes:note.value};
};
function styleText(look) {
  const target=field || slides[cur].querySelector('.H');
  record();
  if(target.chartLabel) target.chartLabel.dataset.look=look;
  else if(selection && !selection.collapsed && target.contains(selection.commonAncestorContainer)) {
    const span=document.createElement('span');
    span.dataset.look=look;
    span.append(selection.extractContents());
    selection.insertNode(span);
    selection.selectNodeContents(span);
    getSelection().removeAllRanges();
    getSelection().addRange(selection.cloneRange());
  } else target.dataset.look=look;
  changed(cur);
}
byId('headline').onclick=()=>styleText('headline');
byId('bodyText').onclick=()=>styleText('body');
byId('accentText').onclick=()=>styleText('accent');
function search() {
  const q=query.value.trim().toLowerCase(), hits=byId('hits');
  hits.replaceChildren();
  if(!q) return;
  slides.forEach((slide,i)=>{
    const match=[...slide.querySelectorAll('.field,text,.pg')].find(el=>el.textContent.toLowerCase().includes(q));
    if(!match) return;
    const b=document.createElement('button');
    b.id='hit-'+(i+1);
    b.textContent=(i+1)+' · '+match.textContent.trim();
    b.onclick=()=>{openPanel('');go(i);};
    hits.append(b);
  });
  if(!hits.childElementCount) hits.textContent=label('No matches','未找到匹配内容');
}
query.oninput=search;
function openPanel(name) {
  currentPanel=name;
  panel.hidden=!name;
  byId('toolsRail').hidden=!!name;
  if(!name) return;
  byId('panelTitle').textContent=byId(name).title;
  for(const [tool,id] of Object.entries({text:'styles',theme:'colors',notes:'memo',find:'search'}))
    byId(id).hidden=tool!==name;
  if(name==='notes') note.focus();
  if(name==='find'){search();query.focus();query.select();}
}
for(const id of ['text','theme','notes','find']) byId(id).onclick=()=>openPanel(id);
byId('speaker').onclick=()=>openPanel('notes');
byId('close').onclick=()=>openPanel('');
// Use Chromium's own HTML/CSS renderer, including object-position, SVG and
// shadow clipping. An SVG data URL with no external resources stays origin-clean.
async function raster(slide) {
  const copy = cleanSlide(slide);
  for (const img of copy.querySelectorAll('img')) {
    const src = img.getAttribute('src');
    if (src.startsWith('data:')) continue;
    if (location.protocol === 'file:') {
      if (!MEDIA.images[src]) throw Error('Rebuild media.js for '+src);
      img.src = MEDIA.images[src];
    } else {
      const original = [...slide.querySelectorAll('img')].find(el => el.getAttribute('src')===src);
      await original.decode();
      const canvas = document.createElement('canvas');
      canvas.width = original.naturalWidth; canvas.height = original.naturalHeight;
      canvas.getContext('2d').drawImage(original,0,0);
      img.src = canvas.toDataURL();
    }
  }
  const style = document.createElement('style');
  style.textContent = MEDIA.fonts + byId('slideStyle').textContent +
    `:root{--acc:${accent}}`;
  copy.prepend(style,byId('artDefs').cloneNode(true));
  const markup = new XMLSerializer().serializeToString(copy);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080"><foreignObject width="1920" height="1080">${markup}</foreignObject></svg>`;
  const image = new Image();
  image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  await image.decode();
  const canvas = document.createElement('canvas');
  canvas.width=1920; canvas.height=1080;
  canvas.getContext('2d').drawImage(image,0,0);
  return canvas.toDataURL('image/jpeg',.97);
}
function showMenu(open) {
  menu.hidden = !open;
  byId('export').setAttribute('aria-expanded',String(open));
}
async function download(kind) {
  if (exporting) return;
  showMenu(false);
  exporting = true;
  const button = byId('export');
  const message = byId('message');
  message.textContent = '';
  button.disabled = true;
  deck.inert = true;
  try {
    button.textContent = label('Preparing…','准备中…');
    await titleReady;
    await document.fonts.ready;
    const pptx = kind === 'pptx' ? new PptxGenJS() : null;
    const pdf = pptx ? null : new jspdf.jsPDF({orientation:'landscape',unit:'pt',format:[960,540]});
    if (pptx) pptx.layout='LAYOUT_WIDE';
    for (const [i,slide] of slides.entries()) {
      button.textContent = label('Exporting ','导出中 ') + (i+1) + '/' + slides.length + '…';
      await new Promise(resolve => requestAnimationFrame(() => setTimeout(resolve,0)));
      const data = await raster(slide);
      if (pptx) {
        const page = pptx.addSlide();
        page.addImage({data,x:0,y:0,w:40/3,h:7.5});
        page.addNotes(pages[i].notes);
      } else {
        if (i) pdf.addPage([960,540],'landscape');
        pdf.addImage(data,'JPEG',0,0,960,540);
      }
    }
    const blob = pptx ? await pptx.write({outputType:'blob'}) : pdf.output('blob');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'Sketchnotes' + '.' + kind;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href),60000);
  } catch (error) {
    message.textContent = label('Export failed. ','导出失败。') + error.message;
  } finally {
    deck.inert = false;
    ui();
    button.disabled = exporting = false;
  }
}
byId('export').onclick = () => {openPanel('');showMenu(menu.hidden);};
byId('pptx').onclick = () => download('pptx');
byId('pdf').onclick = () => download('pdf');
document.addEventListener('click', e => { if (!e.target.closest('#exports')) showMenu(false); });
addEventListener('resize',fit);
function loadView() {
  cur=Math.max(0,Math.min(pages.length-1,(parseInt(location.hash.slice(1))||1)-1));
  switchMode(location.hash==='#print'?'print':'reader');
}
addEventListener('hashchange',loadView);
addEventListener('keydown',e=>{
  if(mode==='print'||exporting||e.isComposing) return;
  if(e.key==='Escape'){
    if(mode==='present') exitShow();
    else {showMenu(false);openPanel('');document.activeElement.blur();}
    return;
  }
  if(e.target.isContentEditable||e.target.matches('input,textarea')||e.altKey) return;
  if(e.metaKey||e.ctrlKey){
    if(mode==='editing' && e.key.toLowerCase()==='z'){
      e.preventDefault();
      if(e.shiftKey)restore(future,past);else restore(past,future);
    }
    return;
  }
  if(mode==='reader' && e.key.toLowerCase()==='e')switchMode('editing');
  if(mode==='present' && ['ArrowRight','PageDown',' ','ArrowLeft','PageUp'].includes(e.key)){
    e.preventDefault();
    go(cur+(['ArrowLeft','PageUp'].includes(e.key)?-1:1));
  }
});
loadView();
