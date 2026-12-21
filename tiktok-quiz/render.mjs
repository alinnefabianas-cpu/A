// node render.mjs            -> build/video.mp4 (silent), 4 workers
// node render.mjs 1.0 7.5    -> build/still-*.png
import {createRequire} from 'module';import {spawn} from 'child_process';import http from 'http';import fs from 'fs';import path from 'path';
import {timeline} from './timeline.mjs';
const {chromium}=createRequire('/opt/node22/lib/node_modules/')('playwright');
const FPS=30,TL=timeline(),root=process.cwd(),W=4;
const ty={'.html':'text/html','.css':'text/css','.svg':'image/svg+xml','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':ty[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(0,'127.0.0.1');
await new Promise(r=>srv.on('listening',r));
const br=await chromium.launch();
async function page(){const p=await br.newPage({viewport:{width:1080,height:1920}});await p.goto(`http://127.0.0.1:${srv.address().port}/page.html`);
  await p.evaluate(async tl=>{TL=tl;for(const s of tl.scenes){setTime(s.t0+.5);await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()))}await document.fonts.load('50px "Luckiest Guy"')},TL);return p}
const at=process.argv.slice(2).map(Number);
if(at.length){const p=await page();for(const t of at){await p.evaluate(async t=>{setTime(t);await Promise.all([...document.images].map(i=>i.decode()))},t);await p.screenshot({path:`build/still-${t}.png`})}}
else{const N=Math.round(TL.total*FPS);
  await Promise.all(Array.from({length:W},async(_,w)=>{const a=Math.floor(N*w/W),b=Math.floor(N*(w+1)/W),p=await page();
    const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate',FPS,'-i','-','-vf','scale=out_range=tv:out_color_matrix=bt709','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv',`build/part${w}.mp4`],{stdio:['pipe','inherit','inherit']});
    for(let i=a;i<b;i++){await p.evaluate(async t=>{setTime(t);await Promise.all([...document.images].map(i=>i.decode()))},i/FPS);
      const d=await p.screenshot({type:'jpeg',quality:93});if(!ff.stdin.write(d))await new Promise(r=>ff.stdin.once('drain',r))}
    ff.stdin.end();await new Promise(r=>ff.on('close',r))}));
  fs.writeFileSync('build/parts.txt',Array.from({length:W},(_,w)=>`file part${w}.mp4`).join('\n'))}
await br.close();srv.close();
