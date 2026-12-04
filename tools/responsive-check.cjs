// Responsive check: page width, text off screen, small text, overlaps, text over the phone, small taps; a screenshot at each stop.
const {chromium}=require('playwright');
const fs=require('fs');
const W=[[320,640],[360,740],[390,844],[414,896],[768,1024],[1024,768],[1280,800],[1366,768],[1440,900],[1536,864],[1920,900],[1920,1080],[2560,1440]];
(async()=>{const b=await chromium.launch();const out=process.argv[3]||'rs';fs.mkdirSync(out,{recursive:true});
const only=process.argv[4]?process.argv[4].split(',').map(Number):null;
for(const [w,h] of W){if(only&&!only.includes(w))continue;
const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(900);
const total=await p.evaluate(()=>document.documentElement.scrollHeight);
const st=await p.evaluate(()=>{const s=document.querySelector('.story');return s?s.getBoundingClientRect().top+scrollY:0});
const stops=[0];for(let i=0;i<5;i++)stops.push(st+(i*0.2+0.1)*h*4);
for(let y=st+h*4.6;y<total;y+=h*0.9)stops.push(y);
const issues=new Set();let k=0;
// The studio's name: its letters stand above its box (line-height .8), so boxes cannot show a touch. Hide everything
// else, find the top row of ink in a picture, and ask for a gap of at least 16 px under the buttons.
{const g=await p.evaluate(()=>{const w=document.querySelector('.word'),a=document.querySelector('.acts');if(!w||!a)return null;
  const r=w.getBoundingClientRect(),fs=parseFloat(getComputedStyle(w).fontSize);document.body.classList.add('rc-only-word');
  return {x:Math.max(0,r.left),y:Math.max(0,r.top-fs*.5),w:Math.min(innerWidth-Math.max(0,r.left),r.width),h:r.height+fs*.5,acts:a.getBoundingClientRect().bottom}});
 if(g){await p.addStyleTag({content:'.rc-only-word *{visibility:hidden!important}.rc-only-word .word,.rc-only-word .word *{visibility:visible!important}'});
  const png=await p.screenshot({fullPage:true,clip:{x:g.x,y:g.y,width:g.w,height:g.h}});
  const top=await p.evaluate(async(b64)=>{const im=new Image();im.src='data:image/png;base64,'+b64;await im.decode();const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);const d=x.getImageData(0,0,im.width,im.height).data;
   for(let y=0;y<im.height;y++)for(let i=0;i<im.width;i++){const o=(y*im.width+i)*4;if(d[o]<90&&d[o+1]<90&&d[o+2]<90)return y}return -1},png.toString('base64'));
  await p.evaluate(()=>document.body.classList.remove('rc-only-word'));
  const gap=Math.round(g.y+top-g.acts);if(top>=0&&gap<16)issues.add(`name touches the buttons: gap ${gap}px`)}}

for(const y of stops){await p.evaluate(y=>window.scrollTo(0,y),y);await p.waitForTimeout(800);
 const r=await p.evaluate(()=>{const vw=innerWidth,vh=innerHeight,o=[];
  if(document.documentElement.scrollWidth>vw)o.push('page wider: '+document.documentElement.scrollWidth);
  const vis=e=>{for(let n=e;n;n=n.parentElement){const s=getComputedStyle(n);if(s.visibility=='hidden'||s.display=='none'||+s.opacity<0.05)return false}return true};
  const nm=e=>e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(typeof e.className=='string'&&e.className?'.'+e.className.split(' ')[0]:'')+' "'+(e.textContent||'').trim().replace(/\s+/g,' ').slice(0,24)+'"';
  const txt=[...document.querySelectorAll('h1,h2,h3,p,.fc,.say,.ticks,.pills,nav a,.acts,.word')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.bottom>0&&r.top<vh&&!e.closest('.app')&&vis(e)});
  for(const e of txt){const r=e.getBoundingClientRect();if(r.right>vw+1||r.left<-1)o.push('off screen: '+nm(e));
   if(parseFloat(getComputedStyle(e).fontSize)<12)o.push('small text: '+nm(e))}
  const hit=(x,z)=>Math.min(x.right,z.right)-Math.max(x.left,z.left)>4&&Math.min(x.bottom,z.bottom)-Math.max(x.top,z.top)>4;
  for(let i=0;i<txt.length;i++)for(let j=i+1;j<txt.length;j++){const a=txt[i],c=txt[j];if(a.contains(c)||c.contains(a))continue;if(hit(a.getBoundingClientRect(),c.getBoundingClientRect()))o.push('overlap: '+nm(a)+' / '+nm(c))}
  for(const ph of document.querySelectorAll('.device')){const r=ph.getBoundingClientRect();if(!vis(ph)||r.bottom<0||r.top>vh)continue;for(const e of txt){if(e.classList.contains('fc')||e.classList.contains('word')||e.closest('.device'))continue;if(hit(r,e.getBoundingClientRect()))o.push('over phone: '+nm(e))}}
  for(const e of document.querySelectorAll('a,button')){if(e.closest('.app'))continue;const r=e.getBoundingClientRect();if(r.width&&r.bottom>0&&r.top<vh&&vis(e)&&(r.width<24||r.height<24))o.push('small tap: '+nm(e)+' '+Math.round(r.width)+'x'+Math.round(r.height))}
  return o});
 r.forEach(x=>issues.add(x));
 await p.screenshot({path:`${out}/${w}-${String(k++).padStart(2,'0')}.png`});}
console.log(`\n== ${w}x${h} (${k} shots) errors:${errs.length} ${errs.join('|')}`);[...issues].forEach(x=>console.log('  '+x));await p.close()}
await b.close()})();
