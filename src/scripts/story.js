// The page: both phones, the five-step scroll story (Lenis + GSAP ScrollTrigger) and the hero's tilt.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { phone, act } from './screens.js';

const STEPS=[
 {k:'cart',t:'Bill in seconds.',d:'Scan, tap or say the order in Tamil. Print it or send it on WhatsApp.',c:[
  [-.98,-.62,90,14,'<small>Tap the mic and say</small><b>“rendu kilo sakkarai”</b>'],
  [.98,-.15,130,-14,'<small>Kadai adds</small><b>Sugar 2 kg</b><em>₹96.00</em>'],
  [.92,.62,60,-10,'<small>Bill sent on</small><b>WhatsApp</b>']]},
 {k:'home',t:'See today at a glance.',d:"Today's sales, the bills, and who still has to pay you.",c:[
  [-1,-.5,110,14,"<small>Today's sales</small><b>₹10,138.65</b><em>↗ 753% vs yesterday</em>"],
  [1,.05,80,-12,'<small>Bills today</small><b>20</b>avg ₹506.93'],
  [.92,.66,60,-10,'<small>To collect</small><b class="red">₹5.4k</b>7 customers']]},
 {k:'stats',t:'Know your profit.',d:'Sales, purchases, expenses and profit for the month, day by day.',c:[
  [-1,-.45,120,14,'<small>Gross profit, Nov</small><b>₹7,495.12</b><em>↗ 36%</em>'],
  [1,-.2,80,-12,'<small>Expense</small><b class="red">₹10,840.00</b>'],
  [.9,.6,60,-10,'<small>Best day</small><b>Sat, 14 Nov</b>']]},
 {k:'expiry',t:'Never sell expired stock.',d:'Batches and expiry dates, with a list of what to clear first.',c:[
  [-1,-.5,110,14,'<small>Expired</small><b class="red">₹252.00</b>2 lots'],
  [1,-.05,90,-12,'<small>Clear first</small><b>Electral ORS</b>Batch EL2408'],
  [.92,.62,60,-10,'<small>Expiring in 20 days</small><b class="gold">Dolo 650</b>16 packs']]},
 {k:'online',t:'Take orders online.',d:'Customers order from home; you pack, bill and deliver from the same app.',c:[
  [-1,-.5,120,14,'<small>New order · W10</small><b>Meera S.</b>₹140.00 · T. Nagar'],
  [1,0,80,-12,'<small>Packed and billed</small><b>W-297</b>'],
  [.9,.64,60,-10,'<small>With the rider</small><b><em>Out for delivery</em></b>']]}];

const narrow=()=>matchMedia('(max-width:960px)').matches;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const demo=document.getElementById('demo'),heroPhone=document.getElementById('heroPhone'),cardsEl=document.getElementById('cards');
phone(heroPhone,['home']);
phone(demo,STEPS.map(s=>s.k));
const views=[...demo.querySelectorAll('.view')];

/* Fit both phones to the screen they are on. */
function fit(){
 const hs=document.getElementById('heroScene').clientHeight;
 heroPhone.style.setProperty('--s',Math.min(1.4,(hs*.9-30)/862,(innerWidth*.56)/404).toFixed(3));
 const room=narrow()?innerHeight*.62-90:innerHeight-150;
 demo.style.setProperty('--s',Math.max(.4,Math.min(1.1,room/862,(innerWidth*.6)/404)).toFixed(3));
 place();
}
let cur=-1,slots=[];
function place(){
 const s=+demo.style.getPropertyValue('--s')||.7,pw=404*s,ph=862*s,xf=narrow()?.62:1;
 // A card stays inside the screen: its centre is at most half the screen minus half the card from the scene's centre.
 const r=cardsEl.getBoundingClientRect(),cx=r.left+r.width/2;
 slots.forEach(el=>{const [x,y,z,ry]=el._p,half=(el.firstChild.offsetWidth||160)/2,dx=Math.max(12+half-cx,Math.min(innerWidth-12-half-cx,x*pw*xf));el.style.transform=`translate(-50%,-50%) translate3d(${dx}px,${y*ph*.5}px,${z}px) rotateY(${ry}deg) scale(${Math.max(1,s/.82).toFixed(3)})`});
}
const pills=document.getElementById('pills'),ticks=document.getElementById('ticks'),sayT=document.getElementById('sayT'),sayD=document.getElementById('sayD');
pills.innerHTML=STEPS.map((s,n)=>`<button type="button" aria-label="${s.t}">0${n+1}</button>`).join('');
ticks.innerHTML=STEPS.map(()=>'<i></i>').join('');

function go(n){
 if(n===cur)return;cur=n;const st=STEPS[n];
 views.forEach((v,j)=>v.classList.toggle('on',j===n));
 [...pills.children].forEach((b,j)=>{b.classList.toggle('on',j===n);b.textContent=j===n?`Step 0${j+1}`:`0${j+1}`});
 [...ticks.children].forEach((t,j)=>t.classList.toggle('on',j===n));
 sayT.textContent=st.t;sayD.textContent=st.d;
 const old=slots;slots=st.c.map(([x,y,z,ry,h],j)=>{const el=document.createElement('div');el.className='slot';el._p=[x,y,z,ry];
  el.innerHTML=`<div class="fc bob" style="position:relative;left:auto;top:auto;animation-delay:${-j*2}s">${h}</div>`;cardsEl.appendChild(el);return el});
 place();
 if(!calm){
  if(old.length)gsap.to(old.map(e=>e.firstChild),{opacity:0,scale:.85,filter:'blur(8px)',duration:.3,ease:'power2.in',onComplete:()=>old.forEach(e=>e.remove())});
  gsap.fromTo(slots.map(e=>e.firstChild),{opacity:0,scale:.7,y:30,filter:'blur(10px)'},{opacity:1,scale:1,y:0,filter:'blur(0px)',duration:.6,ease:'power3.out',stagger:.08,delay:.1});
  gsap.fromTo('.say',{opacity:0,y:18},{opacity:1,y:0,duration:.45,ease:'power2.out'});
 }else old.forEach(e=>e.remove());
}
addEventListener('resize',fit);fit();go(0);

/* Every screen answers a tap (the bill, the voice order, the chart, the tabs, the chips, the orders). */
[demo,heroPhone].forEach(root=>root.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b)act(root,b)}));

/* Scroll: Lenis smooths it, GSAP ScrollTrigger pins the story and moves through the five steps. */
let story=null,lenis=null;
{
 gsap.registerPlugin(ScrollTrigger);
 if(!calm){lenis=new Lenis();lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
 story=ScrollTrigger.create({trigger:'.story',start:'top top',end:()=>'+='+innerHeight*4,pin:true,
  snap:calm?false:{snapTo:[.1,.3,.5,.7,.9],duration:{min:.2,max:.6},delay:.15,ease:'power2.inOut'},
  onUpdate:self=>{go(Math.min(4,Math.floor(self.progress*5)));
   if(!calm)gsap.set('.story .rig',{rotateY:-10+self.progress*20,rotateX:4})}});
 if(!calm)gsap.to('#heroScene',{yPercent:-12,rotateX:14,opacity:.25,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
}
pills.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const n=[...pills.children].indexOf(b);
 if(!story){go(n);return}const y=story.start+(n+.5)/5*(story.end-story.start);lenis?lenis.scrollTo(y):scrollTo({top:y})});

/* The hero phone turns a little toward the pointer. */
const rig=document.getElementById('heroRig'),scene=document.getElementById('heroScene');
if(!calm&&matchMedia('(pointer:fine)').matches){
 scene.addEventListener('pointermove',e=>{const r=scene.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;rig.style.transform=`rotateY(${x*14}deg) rotateX(${-y*10}deg)`});
 scene.addEventListener('pointerleave',()=>rig.style.transform='');
}
