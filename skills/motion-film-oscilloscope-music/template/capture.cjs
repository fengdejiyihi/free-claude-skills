// Headless CPU host for the composition when Chromium is unavailable.
const {createCanvas,GlobalFonts}=require('@napi-rs/canvas'), {once}=require('node:events');
const canvas=createCanvas(1920,1080),doc=require('./cues.json'),{gsap}=require('gsap');
if(!GlobalFonts.registerFromPath('fonts/ibmplexmono.woff2','Plex'))throw Error('Plex missing');
const tl=require('./drawing.js').timeline(gsap,canvas,createCanvas,doc.cues,doc.duration);
gsap.ticker.sleep();
async function render(fps){
  for(let i=0;i<doc.duration*fps;i++){
    tl.seek(i/fps,false);
    if(!process.stdout.write(canvas.data()))await once(process.stdout,'drain');
    if(i%(fps*5)===0)console.error(i/fps,'s');
  }
}
render(Number(process.argv[2])).catch(e=>{console.error(e);process.exitCode=1});
