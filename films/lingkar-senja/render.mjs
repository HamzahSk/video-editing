import puppeteer from 'puppeteer';
import {spawn} from 'node:child_process';
import {mkdirSync} from 'node:fs';
const fps=Number(process.env.FPS||12), dur=32, out=process.env.OUT||'out/silent.mp4';
mkdirSync('out',{recursive:true});
const browser=await puppeteer.launch({args:['--no-sandbox','--disable-dev-shm-usage']});
const page=await browser.newPage(); await page.setViewport({width:1280,height:720});
await page.goto('file://'+process.cwd()+'/index.html'); await page.waitForFunction(()=>window.READY);
const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate',String(fps),'-i','-',
 '-c:v','libx264','-pix_fmt','yuv420p','-crf','24','-preset','medium','-r',String(fps),out],{stdio:['pipe','inherit','inherit']});
for(let i=0;i<dur*fps;i++){await page.evaluate(t=>window.render(t),i/fps);
 const buf=await page.screenshot({type:'jpeg',quality:88}); if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}
ff.stdin.end(); await new Promise((res,rej)=>ff.on('close',c=>c?rej(new Error('ffmpeg '+c)):res()));
await browser.close(); console.log('rendered',out,fps,'fps');
