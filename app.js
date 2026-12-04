{
/* Icons: Feather (MIT), the set the app itself uses. */
const P={
 search:'<circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>',
 left:'<path d="M15 18l-6-6 6-6"/>',right:'<path d="M9 18l6-6-6-6"/>',
 camera:'<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
 mic:'<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4"/>',
 x:'<path d="M18 6L6 18M6 6l12 12"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',
 arrow:'<path d="M5 12h14M12 5l7 7-7 7"/>',
 home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
 file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8"/>',
 chart:'<path d="M18 20V10M12 20V4M6 20v-6"/>',
 grid:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
 globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
 clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',xc:'<circle cx="12" cy="12" r="10"/><path d="M15 9l-6 6M9 9l6 6"/>',
 truck:'<rect x="1" y="3" width="15" height="13"/><path d="M16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
 down:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
 minc:'<circle cx="12" cy="12" r="10"/><path d="M8 12h8"/>',
 box:'<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12"/>',
 user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
 trend:'<path d="M23 6l-9.5 9.5-5-5L1 18"/><path d="M17 6h6v6"/>',
 wifi:'<path d="M5 12.55a11 11 0 0 1 14.08 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01"/>',
};
const i=(n,s='')=>`<svg viewBox="0 0 24 24" style="${s}" aria-hidden="true">${P[n]}</svg>`;
const rs=n=>'₹'+n.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});

/* Android status bar: time, signal, wifi, battery. The punch hole sits in the middle of it. */
const status=`<div class="sb"><span>9:41</span><span>
 <svg viewBox="0 0 24 24" style="fill:#fff;stroke:none"><path d="M2 22h20V2z"/></svg>${i('wifi')}
 <svg viewBox="0 0 24 24" style="stroke:#fff"><rect x="7" y="3" width="10" height="19" rx="2"/><rect x="9" y="8" width="6" height="12" style="fill:#fff;stroke:none"/></svg></span></div>`;
const header=t=>`${status}<div class="bar">${i('left','width:22px;height:22px')}<span class="serif">${t}</span></div>`;
const navbar=`<div class="navb"><div class="on">${i('home')}Home</div><div>${i('file')}Invoices</div><div>${i('chart')}Reports</div><div>${i('grid')}More</div></div>`;

/* Each screen keeps a little state, and a tap changes it: the screen is drawn again from it. */
const S={
 cart:[{n:'Britannia Good Day Cashew 200g',c:'1009',p:40,q:1},{n:'Aavin Milk 500ml (Toned)',c:'1020',p:22,q:1}],
 listening:null,
 day:13,
 tab:'sales',
 days:0,
 orders:[{id:'W10',n:'Meera Subramanian',a:140,w:'T. Nagar',st:'New'},{id:'W11',n:'Suresh Babu',a:188.5,w:'Mylapore',st:'New'}],
};
const OFTEN={'Ponni Rice (Kg)':['1004',62],'Tata Salt 1kg':['1012',28],'Sugar (Kg)':['1007',48],'Mysore Pak 250g':['1031',120]};
const SALES=[2410,1530,1290,4060,2050,1310,2180,3090,1720,2590,1520,690,1190,10138.65];
const PURCH=[5200,0,3100,0,8400,0,2600,0,6100,0,1900,4200,0,3622.63];
const LOTS=[
 {n:'Electral ORS Sachet 21g',b:'EL2408 · Exp 09/11/26',q:'6 Pcs',v:108,d:-5},
 {n:'Britannia Fruit Cake 130g',b:'FC0921 · Exp 12/11/26',q:'6 Pack',v:144,d:-2},
 {n:'Dolo 650 Tablet (15)',b:'DL25118 · Exp 04/12/26',q:'16 Pack',v:416,d:20},
 {n:'Britannia Fruit Cake 130g',b:'FC1002 · Exp 09/12/26',q:'18 Pack',v:432,d:25},
 {n:'Horlicks 500g',b:'HL5511 · Exp 02/01/27',q:'4 Pack',v:1120,d:49},
 {n:'Aavin Ghee 200ml',b:'AG0213 · Exp 25/01/27',q:'10 Pcs',v:1450,d:72}];
const dayName=k=>`${['Sat','Sun','Mon','Tue','Wed','Thu','Fri'][(k-13+700)%7]}, ${k+1} Nov`;
const T='cursor:pointer';

const SCREENS={
 cart:()=>{const items=S.cart.reduce((s,l)=>s+l.q,0),total=S.cart.reduce((s,l)=>s+l.p*l.q,0);return `${header('New Bill')}
  <div class="body" style="padding-top:12px;display:flex;flex-direction:column;gap:10px">
   <div style="display:flex;gap:8px">
    <div class="card" style="flex:1;display:flex;align-items:center;gap:10px;height:52px;padding:0 14px;color:var(--soft)">${i('search','color:var(--forest)')}Search or scan</div>
    <div class="card" style="width:52px;display:grid;place-items:center;color:var(--forest);border:1.5px solid var(--forest)">${i('camera','width:20px;height:20px')}</div>
    <button data-act="mic" aria-label="Say the order" class="${S.listening?'live':''}" style="width:52px;border-radius:18px;background:var(--forest);color:#fff;display:grid;place-items:center">${i('mic','width:20px;height:20px')}</button>
   </div>
   ${S.listening?`<div class="card" style="padding:12px 16px;border:1.5px solid var(--forest)"><div class="cap" style="color:var(--forest)">LISTENING · TAMIL OR ENGLISH</div><div style="font-size:17px;font-weight:700;margin-top:4px">“${S.listening}”<span class="caret"></span></div></div>`:''}
   <div style="display:flex;background:#ebe5d6;border-radius:14px;padding:3px;font-weight:600;font-size:14px;text-align:center">
    <div style="flex:1;background:var(--paper);border-radius:11px;padding:8px;color:var(--forest)">Cart (${S.cart.length})</div><div style="flex:1;padding:8px;color:var(--soft)">Products</div></div>
   ${S.cart.map((l,k)=>`<div class="card${l.fresh?' fresh':''}" style="padding:12px 16px">
     <div style="display:flex;justify-content:space-between;font-weight:700">${l.n}<button data-act="del" data-k="${k}" aria-label="Remove ${l.n}">${i('x','color:var(--soft)')}</button></div>
     <div style="color:var(--soft);font-size:13px;margin:2px 0 8px">${l.c} · ${rs(l.p)} / ${l.u||'Pack'}</div>
     <div style="display:flex;justify-content:space-between;align-items:center">
      <div style="display:flex;align-items:center;gap:16px;border:1px solid var(--line);background:#f1ecdf;border-radius:999px;padding:5px 12px">
       <button data-act="qty" data-k="${k}" data-d="-1" aria-label="One less">${i('minus','color:var(--soft)')}</button><b>${l.q}</b><button data-act="qty" data-k="${k}" data-d="1" aria-label="One more">${i('plus','color:var(--forest)')}</button></div>
      <b class="rs" style="color:var(--forest);font-size:17px">${rs(l.p*l.q)}</b></div></div>`).join('')}
   <div class="cap" style="margin-top:2px">OFTEN SOLD · TAP TO ADD</div>
   <div style="display:flex;flex-wrap:wrap;gap:8px">${Object.keys(OFTEN).filter(n=>!S.cart.some(l=>l.n===n)).map(t=>`<button class="chip" data-act="add" data-n="${t}">${i('plus')}${t}</button>`).join('')}</div>
  </div>
  <div style="flex:none;background:var(--paper);border-radius:20px 20px 0 0;padding:14px 16px 22px;display:flex;align-items:center;gap:14px;box-shadow:0 -4px 14px rgba(60,50,20,.06)">
   <div><div style="font-size:13px;color:var(--soft)">${items} items</div><div class="serif rs" style="font-size:26px">${rs(total)}</div></div>
   <div style="flex:1;height:52px;border-radius:16px;background:var(--forest);color:#fff;display:flex;align-items:center;justify-content:center;gap:8px;font-weight:700;font-size:17px">Checkout ${i('arrow')}</div></div>`},

 home:()=>{const max=Math.max(...SALES),v=SALES[S.day];return `${status}
  <div style="background:var(--forest);color:#fff;padding:6px 20px 56px;flex:none">
   <div class="cap" style="color:#c9a24a">SATURDAY, 14 NOVEMBER</div>
   <div style="display:flex;justify-content:space-between;align-items:center"><span class="serif" style="font-size:26px">Sri Lakshmi Stores</span><span style="width:38px;height:38px;border-radius:50%;border:1px solid #3d6b5a;display:grid;place-items:center;font-weight:700">S</span></div>
   <div style="margin-top:12px;height:44px;border-radius:999px;background:#2a5547;display:flex;align-items:center;gap:10px;padding:0 16px;color:#c8d6cf;font-size:14px">${i('search')}Search products, bills, customers…</div></div>
  <div class="body" style="margin-top:-44px;padding-top:0">
   <div class="card" style="padding:18px 20px">
    <div style="display:flex;justify-content:space-between;align-items:center"><span class="cap">${S.day===13?"TODAY'S SALES":dayName(S.day).toUpperCase()}</span>${S.day===13?'<span class="pill" style="background:#e4efe7;color:var(--leaf)">↗ 753% vs yesterday</span>':''}</div>
    <div class="serif rs" style="font-size:38px;margin:4px 0">${rs(v)}</div>
    <div style="font-size:13px;color:var(--soft)">${S.day===13?'20 bills · avg ₹506.93 · yesterday ₹1.2k':`${Math.max(2,Math.round(v/430))} bills`}</div>
    <div style="font-size:12px;font-weight:600;margin-top:12px">Last 14 days · tap a bar</div>
    <div style="display:flex;align-items:flex-end;gap:5px;height:84px;margin-top:6px;border-bottom:1px solid var(--line)">${SALES.map((h,k)=>`<button data-act="day" data-k="${k}" aria-label="${dayName(k)}" style="flex:1;align-self:stretch;display:flex;align-items:flex-end"><i style="display:block;width:100%;height:${Math.max(6,h/max*100)}%;border-radius:4px 4px 0 0;background:${k===S.day?'var(--gold)':'var(--mint)'}"></i></button>`).join('')}</div>
    <div style="display:flex;justify-content:space-between;font-size:13px;margin-top:10px">Nov so far <b class="rs" style="margin-right:auto;margin-left:6px">₹35,547.25</b><b>54% of Oct</b></div>
    <div style="height:6px;border-radius:9px;background:#ece6d6;margin-top:8px"><div style="width:54%;height:100%;border-radius:9px;background:var(--gold)"></div></div></div>
   <div class="serif" style="font-size:20px;margin:16px 0 10px">Quick actions</div>
   <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">${[['truck','#2f6fd6','Purchase entry'],['down','#c03a7a','Collect due'],['minc','#b5462e','Add expense'],['box','#9a6b0a','Add product']].map(([n,c,t])=>`<div class="card" style="padding:12px 4px;text-align:center;font-size:12px;font-weight:600"><div style="width:38px;height:38px;border-radius:50%;background:${c};color:#fff;display:grid;place-items:center;margin:0 auto 6px">${i(n,'width:18px;height:18px')}</div>${t}</div>`).join('')}</div>
  </div>${navbar}`},

 stats:()=>{const d=S.tab==='sales'?SALES:PURCH,max=Math.max(...d),sum=d.reduce((a,b)=>a+b,0);return `${header('Statistics')}
  <div class="body" style="display:flex;flex-direction:column;gap:10px">
   <div style="background:var(--forest);color:#fff;border-radius:20px;padding:16px 20px">
    <div class="cap" style="color:#a9c2b7">SALES SO FAR · NOV 2026</div>
    <div style="display:flex;align-items:center;gap:10px"><span class="serif rs" style="font-size:30px">₹35,302.00</span><span class="pill" style="background:#e4efe7;color:var(--leaf)">↗ 19%</span></div></div>
   <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${[['GROSS PROFIT','₹7,495.12','↗ 36%','#e4efe7','var(--leaf)'],['PURCHASE','₹35,122.63','↗ 46%','#efebe0','var(--soft)'],['EXPENSE','₹10,840.00','↗ 77%','#f7e4df','var(--rust)'],['NET CASH','−₹10,660.63','','','']].map(([a,b,c,bg,fg])=>`<div class="card" style="padding:12px 14px"><div class="cap">${a}</div><b class="rs" style="font-size:18px;${a=='NET CASH'?'color:var(--rust)':''}">${b}</b><div style="margin-top:6px">${c?`<span class="pill" style="background:${bg};color:${fg}">${c}</span>`:'<span style="font-size:12px;color:var(--soft)">sales − purchase − expense</span>'}</div></div>`).join('')}</div>
   <div class="card" style="padding:14px 16px"><b>Day by day</b>
    <div style="display:flex;background:#ebe5d6;border-radius:12px;padding:3px;margin:10px 0;font-weight:600;font-size:14px;text-align:center">${['sales','purchase'].map(t=>`<button data-act="tab" data-t="${t}" style="flex:1;padding:7px;border-radius:9px;${S.tab===t?'background:var(--paper);color:var(--forest)':'color:var(--soft)'}">${t==='sales'?'Sales':'Purchase'}</button>`).join('')}</div>
    <b class="rs">${S.tab==='sales'?'Sales':'Purchase'} ${rs(sum)}</b>
    <div style="display:flex;align-items:flex-end;gap:6px;height:110px;margin-top:10px;border-bottom:1px solid var(--line)">${d.map(h=>`<i style="flex:1;height:${Math.max(2,h/max*100)}%;background:${S.tab==='sales'?'var(--leaf)':'#2f6fd6'};border-radius:3px 3px 0 0;transition:height .3s"></i>`).join('')}</div></div>
  </div>`},

 expiry:()=>{const lim=S.days||21,lots=LOTS.filter(l=>l.d<=lim),ex=lots.filter(l=>l.d<0),near=lots.filter(l=>l.d>=0),sum=a=>a.reduce((s,l)=>s+l.v,0);return `${header('Expiring Stock')}
  <div style="flex:none;background:var(--paper);border-bottom:1px solid var(--line);padding:12px 16px;display:flex;align-items:center;gap:8px;overflow-x:auto;scrollbar-width:none">${[[0,'Expired + near'],[30,'30 days'],[60,'60 days'],[90,'90 days']].map(([v,t])=>`<button class="chip${S.days===v?' on':''}" data-act="days" data-v="${v}">${t}</button>`).join('')}</div>
  <div class="body" style="display:flex;flex-direction:column;gap:10px">
   <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${[['xc','EXPIRED',sum(ex),ex.length,'var(--rust)','#f7e4df'],['clock','EXPIRING',sum(near),near.length,'#8a5d06','#f5ead3']].map(([n,a,b,c,col,bg])=>`<div class="card" style="padding:14px"><div class="cap" style="display:flex;align-items:center;gap:6px"><span style="background:${bg};color:${col};border-radius:6px;padding:3px;display:grid">${i(n,'width:13px;height:13px')}</span>${a}</div><div class="rs" style="font-size:22px;font-weight:700;color:${col};margin-top:6px">${rs(b)}</div><div style="font-size:13px;color:var(--soft)">${c} lots</div></div>`).join('')}</div>
   ${lots.map(l=>{const x=l.d<0;return `<div class="card" style="padding:12px 16px;display:flex;gap:10px"><div style="flex:1"><b>${l.n}</b><div style="font-size:13px;color:var(--soft);margin:3px 0 8px">Batch ${l.b}</div><span class="pill" style="background:${x?'#f7e4df':'#f5ead3'};color:${x?'var(--rust)':'#8a5d06'};display:inline-flex;gap:5px;align-items:center">${i(x?'xc':'clock','width:12px;height:12px')}${x?`Expired ${-l.d} days ago`:`Expiring in ${l.d} days`}</span></div><div style="text-align:right"><b>${l.q}</b><div style="font-size:13px;color:var(--soft)">${rs(l.v)}</div></div></div>`}).join('')}
  </div>`},

 online:()=>{const fresh=S.orders.filter(o=>o.st==='New');return `${header('Online orders')}
  <div class="body" style="display:flex;flex-direction:column;gap:12px">
   <div style="display:flex;gap:6px;overflow:hidden"><span class="chip on">New (${fresh.length})</span><span class="chip">Accepted (${S.orders.filter(o=>o.st==='Accepted').length})</span><span class="chip">Packed</span></div>
   ${S.orders.map((o,k)=>`<div class="card" style="padding:14px 16px">
     <div style="display:flex;align-items:center;gap:12px"><span style="width:38px;height:38px;border-radius:12px;background:#e3e8e2;color:var(--forest);display:grid;place-items:center">${i('globe')}</span><div style="flex:1"><div style="display:flex;justify-content:space-between"><b>${o.id} · ${o.n}</b><span class="pill" style="background:${o.st==='New'?'#f5ead3;color:#8a5d06':o.st==='Accepted'?'#e4efe7;color:var(--leaf)':'#efe9e6;color:var(--soft)'}">${o.st}</span></div><div class="rs">${rs(o.a)}</div><div style="font-size:13px;color:var(--soft)">${o.w} · 8:08 pm</div></div></div>
     ${o.st==='New'?`<div style="margin-top:12px;display:flex;gap:8px"><button data-act="accept" data-k="${k}" style="flex:1;text-align:center;padding:10px;border-radius:14px;background:var(--forest);color:#fff;font-weight:700">Accept</button><button data-act="reject" data-k="${k}" style="flex:1;text-align:center;padding:10px;border-radius:14px;border:1px solid var(--line);font-weight:700">Reject</button></div>`:''}</div>`).join('')}
   ${fresh.length?'':`<div style="text-align:center;color:var(--soft);font-size:14px;margin-top:8px">No new orders. <button data-act="reset" style="color:var(--forest);font-weight:700;text-decoration:underline">Show them again</button></div>`}
  </div>`},
};

/* A phone: the devices.css Pixel 6 Pro markup, with one or more screens inside. */
const phone=(el,keys)=>{el.innerHTML=`<div class="device device-google-pixel-6-pro"><div class="device-frame"><div class="device-screen"><div class="views">${keys.map(k=>`<div class="view" data-k="${k}"><div class="app">${SCREENS[k]()}</div></div>`).join('')}</div></div></div><div class="device-stripe"></div><div class="device-header"></div><div class="device-sensors"></div><div class="device-btns"></div><div class="device-power"></div></div>`;el.querySelector('.view').classList.add('on')};
const redraw=(root,k)=>{const v=root.querySelector(`.view[data-k="${k}"] .app`);if(v)v.innerHTML=SCREENS[k]()};

/* The voice order: the words appear as they are heard, then the line is added, as Kadai's Voice order does. */
function voice(root){
 if(S.listening)return;
 const said='rendu kilo sakkarai',calm=matchMedia('(prefers-reduced-motion: reduce)').matches;let n=calm?said.length:0;
 const step=()=>{S.listening=said.slice(0,n)||'…';redraw(root,'cart');
  if(n<said.length){n+=2;setTimeout(step,70);return}
  setTimeout(()=>{S.listening=null;const l=S.cart.find(x=>x.n==='Sugar (Kg)');
   if(l)l.q+=2;else S.cart.push({n:'Sugar (Kg)',c:'1007',p:48,q:2,u:'Kg',fresh:true});
   redraw(root,'cart');S.cart.forEach(x=>delete x.fresh)},calm?300:650)};
 step();
}
function act(root,b){
 const a=b.dataset.act,k=+b.dataset.k;
 if(a==='mic')return voice(root);
 if(a==='qty'){const l=S.cart[k];l.q=Math.max(1,Math.min(20,l.q+ +b.dataset.d));return redraw(root,'cart')}
 if(a==='del'){S.cart.splice(k,1);return redraw(root,'cart')}
 if(a==='add'){const [c,p]=OFTEN[b.dataset.n];S.cart.push({n:b.dataset.n,c,p,q:1,fresh:true});redraw(root,'cart');S.cart.forEach(x=>delete x.fresh);return}
 if(a==='day'){S.day=k;return redraw(root,'home')}
 if(a==='tab'){S.tab=b.dataset.t;return redraw(root,'stats')}
 if(a==='days'){S.days=+b.dataset.v;return redraw(root,'expiry')}
 if(a==='accept'||a==='reject'){S.orders[k].st=a==='accept'?'Accepted':'Rejected';return redraw(root,'online')}
 if(a==='reset'){S.orders.forEach(o=>o.st='New');return redraw(root,'online')}
}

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
 if(window.gsap&&!calm){
  gsap.to(old.map(e=>e.firstChild),{opacity:0,scale:.85,filter:'blur(8px)',duration:.3,ease:'power2.in',onComplete:()=>old.forEach(e=>e.remove())});
  gsap.fromTo(slots.map(e=>e.firstChild),{opacity:0,scale:.7,y:30,filter:'blur(10px)'},{opacity:1,scale:1,y:0,filter:'blur(0px)',duration:.6,ease:'power3.out',stagger:.08,delay:.1});
  gsap.fromTo('.say',{opacity:0,y:18},{opacity:1,y:0,duration:.45,ease:'power2.out'});
 }else old.forEach(e=>e.remove());
}
addEventListener('resize',fit);fit();go(0);

/* Every screen answers a tap (the bill, the voice order, the chart, the tabs, the chips, the orders). */
[demo,heroPhone].forEach(root=>root.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b)act(root,b)}));

/* Scroll: Lenis smooths it, GSAP ScrollTrigger pins the story and moves through the five steps. */
let story=null,lenis=null;
if(window.gsap&&window.ScrollTrigger){
 gsap.registerPlugin(ScrollTrigger);
 if(window.Lenis&&!calm){lenis=new Lenis();lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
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
}
