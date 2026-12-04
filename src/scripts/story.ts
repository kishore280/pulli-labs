// The page: both phones, the five-step scroll story (Lenis + GSAP ScrollTrigger) and the hero's tilt.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { phone, act, type ScreenKey } from './screens.ts';

/* A floating card: x and y as parts of the phone's size, depth in px, turn in degrees, then its HTML. */
type Card=[x:number,y:number,z:number,ry:number,html:string];
type Step={k:ScreenKey;t:string;d:string;c:Card[]};
type Slot={el:HTMLDivElement;card:HTMLDivElement;p:Card};
function byId(id:string):HTMLElement{const e=document.getElementById(id);if(!e)throw new Error(`#${id} is missing from the page`);return e}

const STEPS:Step[]=[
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
const demo=byId('demo'),heroPhone=byId('heroPhone'),cardsEl=byId('cards');
phone(heroPhone,['home']);
phone(demo,STEPS.map(s=>s.k));
const views=[...demo.querySelectorAll<HTMLElement>('.view')];

/* Fit both phones to the screen they are on. */
function fit(){
 const hs=byId('heroScene').clientHeight;
 const hsVal=Math.min(1.4,(hs*.9-30)/862,(innerWidth*(narrow()?.46:.56))/404).toFixed(3);
 heroPhone.style.setProperty('--s',hsVal);byId('heroScene').style.setProperty('--s',hsVal);
 if(!narrow())clearRoom();
 // Wide: the phone is centred on the screen, so it keeps the top bar's height (and a gap) free above and below.
 const room=narrow()?storyRoom():innerHeight-2*barRoom();
 demo.style.setProperty('--s',Math.max(.3,Math.min(1.1,room/862,(innerWidth*(narrow()?.5:.6))/404)).toFixed(3));
 place();
}
/* On a narrow screen the words sit under the phone: the phone gets the room between the top bar and the words.
   The room is measured with the longest step's words, so the phone keeps one size through the story. */
function storyRoom(){
 const story=byId('kadai'),scene=byId('storyScene'),ui=byId('stepsUi'),top=barRoom();
 const [t,d]=[sayT.textContent,sayD.textContent];
 let low=Infinity;
 for(const st of STEPS){sayT.textContent=st.t;sayD.textContent=st.d;low=Math.min(low,ui.getBoundingClientRect().top)}
 sayT.textContent=t;sayD.textContent=d;
 const bottom=story.getBoundingClientRect().bottom-low+16;
 scene.style.top=top+'px';scene.style.bottom=bottom+'px';
 return story.clientHeight-top-bottom-24;
}
const barRoom=()=>(document.querySelector('nav')?.offsetHeight??64)+12;
function clearRoom(){const scene=byId('storyScene');scene.style.top='';scene.style.bottom=''}
let cur=-1,slots:Slot[]=[];
function place(){
 // On a narrow screen the cards are smaller, so they stand beside the phone and not over it.
 const s=+demo.style.getPropertyValue('--s')||.7,pw=404*s,ph=862*s,k=narrow()?.8:Math.max(1,s/.82);
 // A card stays inside the screen: its centre is at most half the screen minus half the card from the scene's centre.
 const r=cardsEl.getBoundingClientRect(),cx=r.left+r.width/2;
 slots.forEach(({el,card,p:[x,y,z,ry]})=>{const half=(card.offsetWidth||160)/2,dx=Math.max(12+half-cx,Math.min(innerWidth-12-half-cx,x*pw));el.style.transform=`translate(-50%,-50%) translate3d(${dx}px,${y*ph*.5}px,${z}px) rotateY(${ry}deg) scale(${k.toFixed(3)})`});
}
const pills=byId('pills'),ticks=byId('ticks'),sayT=byId('sayT'),sayD=byId('sayD');
pills.innerHTML=STEPS.map((s,n)=>`<button type="button" aria-label="${s.t}">0${n+1}</button>`).join('');
ticks.innerHTML=STEPS.map(()=>'<i></i>').join('');

function go(n:number){
 const st=STEPS[n];if(n===cur||!st)return;cur=n;
 views.forEach((v,j)=>v.classList.toggle('on',j===n));
 [...pills.children].forEach((b,j)=>{b.classList.toggle('on',j===n);b.textContent=j===n?`Step 0${j+1}`:`0${j+1}`});
 [...ticks.children].forEach((t,j)=>t.classList.toggle('on',j===n));
 sayT.textContent=st.t;sayD.textContent=st.d;
 const old=slots;slots=st.c.map((p,j)=>{const el=document.createElement('div'),card=document.createElement('div');el.className='slot';
  card.className='fc bob';card.style.cssText=`position:relative;left:auto;top:auto;animation-delay:${-j*2}s`;card.innerHTML=p[4];el.appendChild(card);cardsEl.appendChild(el);return {el,card,p}});
 place();
 if(!calm){
  if(old.length)gsap.to(old.map(s=>s.card),{opacity:0,scale:.85,filter:'blur(8px)',duration:.3,ease:'power2.in',onComplete:()=>old.forEach(s=>s.el.remove())});
  gsap.fromTo(slots.map(s=>s.card),{opacity:0,scale:.7,y:30,filter:'blur(10px)'},{opacity:1,scale:1,y:0,filter:'blur(0px)',duration:.6,ease:'power3.out',stagger:.08,delay:.1});
  gsap.fromTo('.say',{opacity:0,y:18},{opacity:1,y:0,duration:.45,ease:'power2.out'});
 }else old.forEach(s=>s.el.remove());
}
addEventListener('resize',fit);fit();go(0);

/* Every screen answers a tap (the bill, the voice order, the chart, the tabs, the chips, the orders). */
[demo,heroPhone].forEach(root=>root.addEventListener('click',e=>{const b=e.target instanceof Element?e.target.closest<HTMLElement>('[data-act]'):null;if(b)act(root,b)}));

/* Scroll: Lenis smooths it, GSAP ScrollTrigger pins the story and moves through the five steps. */
gsap.registerPlugin(ScrollTrigger);
const lenis=calm?null:new Lenis();
if(lenis){lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
const story=ScrollTrigger.create({trigger:'.story',start:'top top',end:()=>'+='+innerHeight*4,pin:true,
  snap:calm?undefined:{snapTo:[.1,.3,.5,.7,.9],duration:{min:.2,max:.6},delay:.15,ease:'power2.inOut'},
  onUpdate:self=>{go(Math.min(4,Math.floor(self.progress*5)));
   if(!calm)gsap.set('.story .rig',{rotateY:-10+self.progress*20,rotateX:4})}});
if(!calm)gsap.to('#heroScene',{yPercent:-12,rotateX:14,opacity:.25,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
pills.addEventListener('click',e=>{const b=e.target instanceof Element?e.target.closest('button'):null;if(!b)return;const n=[...pills.children].indexOf(b);
 const y=story.start+(n+.5)/5*(story.end-story.start);if(lenis)lenis.scrollTo(y);else scrollTo({top:y})});

/* The hero phone turns a little toward the pointer. */
const rig=byId('heroRig'),scene=byId('heroScene');
if(!calm&&matchMedia('(pointer:fine)').matches){
 scene.addEventListener('pointermove',e=>{const r=scene.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;rig.style.transform=`rotateY(${x*14}deg) rotateX(${-y*10}deg)`});
 scene.addEventListener('pointerleave',()=>rig.style.transform='');
}
