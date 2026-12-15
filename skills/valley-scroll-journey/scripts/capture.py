#!/usr/bin/python3.12
"""Deterministic frame capture of a motion page with WebKitGTK (no Chromium needed).

The page must expose window.__seek(t) (seconds) that renders the exact frame for time t,
and set window.__ready = true once assets/fonts are loaded. Page is opened with ?capture=1.

usage: xvfb-run -s "-screen 0 1920x1200x24" python3.12 capture.py page.html outdir --w 1440 --h 810 --fps 60 --dur 7
"""
import argparse, os, sys, time
import gi
gi.require_version("Gtk", "3.0")
gi.require_version("WebKit2", "4.1")
from gi.repository import Gtk, WebKit2, GLib

ap = argparse.ArgumentParser()
ap.add_argument("page"); ap.add_argument("out")
ap.add_argument("--w", type=int, default=1440); ap.add_argument("--h", type=int, default=810)
ap.add_argument("--fps", type=int, default=60); ap.add_argument("--dur", type=float, default=7.0)
ap.add_argument("--times", default="", help="comma list of seconds: capture only these (stills)")
ap.add_argument("--query", default="capture=1")
ap.add_argument("--probe", action="store_true", help="with --times: print text elements that fall outside the viewport")
a = ap.parse_args()
os.makedirs(a.out, exist_ok=True)

win = Gtk.OffscreenWindow()
win.set_default_size(a.w, a.h)
s = WebKit2.Settings()
s.set_enable_webgl(True)
s.set_hardware_acceleration_policy(WebKit2.HardwareAccelerationPolicy.ALWAYS)
s.set_allow_file_access_from_file_urls(True)
s.set_allow_universal_access_from_file_urls(True)
s.set_enable_write_console_messages_to_stdout(True)
view = WebKit2.WebView.new_with_settings(s)
view.set_size_request(a.w, a.h)
win.add(view)
win.show_all()

if a.times:
    times = [float(x) for x in a.times.split(",")]
else:
    n = int(round(a.fps * a.dur))
    times = [i / a.fps for i in range(n)]
PROBE_JS = """(()=>{const W=innerWidth,H=innerHeight,bad=[];
for(const e of document.querySelectorAll('body *')){
  if(e.closest('[aria-hidden=true],script,style'))continue;
  const own=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());
  if(!own)continue;
  let vis=true;for(let p=e;p&&p!==document.body;p=p.parentElement){const cs=getComputedStyle(p);if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity<0.05){vis=false;break}}
  if(!vis)continue;
  const r=e.getBoundingClientRect();if(!r.width)continue;
  if(r.right>W+1||r.left<-1||r.bottom>H+1||r.top<-1)bad.push(e.textContent.trim().slice(0,24)+' @'+[r.left,r.top,r.right,r.bottom].map(Math.round).join(','));
}
return JSON.stringify({W,H,scrollW:document.documentElement.scrollWidth,outside:bad.slice(0,10)})})()"""
state = {"i": 0, "t0": time.time()}
loop = GLib.MainLoop()

def js(code, cb):
    view.evaluate_javascript(code, -1, None, None, None, cb, None)

def poll_ready():
    def got(v, res, _):
        try:
            r = v.evaluate_javascript_finish(res)
            ok = r.to_boolean()
        except Exception as e:
            ok = False
        if ok:
            GLib.timeout_add(300, step)
        else:
            GLib.timeout_add(200, poll_ready)
    js("!!window.__ready", got)
    return False

def step():
    i = state["i"]
    if i >= len(times):
        print(f"captured {len(times)} frames in {time.time()-state['t0']:.1f}s", flush=True)
        loop.quit(); return False
    t = times[i]
    def seeked(v, res, _):
        try: v.evaluate_javascript_finish(res)
        except Exception as e: print("seek err", e, flush=True)
        # give the compositor a beat to paint
        GLib.timeout_add(30, snap)
    js(f"window.__seek({t:.5f}); true", seeked)
    return False

def snap():
    def done(v, res, _):
        surf = v.get_snapshot_finish(res)
        name = f"f{state['i']:05d}.png" if not a.times else f"t{times[state['i']]:.2f}.png"
        surf.write_to_png(os.path.join(a.out, name))
        def after(*_):
            state["i"] += 1
            if state["i"] % 60 == 0: print("frame", state["i"], flush=True)
            GLib.idle_add(step)
        if a.probe and a.times:
            def probed(v2, res2, _):
                try: print(f"PROBE t={times[state['i']]:.2f} " + v2.evaluate_javascript_finish(res2).to_string(), flush=True)
                except Exception as e: print("PROBE error", e, flush=True)
                after()
            js(PROBE_JS, probed)
        else:
            after()
    view.get_snapshot(WebKit2.SnapshotRegion.VISIBLE, WebKit2.SnapshotOptions.NONE, None, done, None)
    return False

def loaded(v, ev):
    if ev == WebKit2.LoadEvent.FINISHED:
        GLib.timeout_add(500, poll_ready)
view.connect("load-changed", loaded)
url = "file://" + os.path.abspath(a.page) + ("?" + a.query if a.query else "")
view.load_uri(url)
GLib.timeout_add_seconds(3600, lambda: (print("timeout"), loop.quit()))
loop.run()
