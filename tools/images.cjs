// Makes the icons and the share card from the site itself: node tools/images.cjs (Playwright's Chromium).
const {chromium}=require('playwright');const path=require('path');const root=path.join(__dirname,'..');
(async()=>{const b=await chromium.launch();
 for(const [name,size] of [['favicon-32.png',32],['apple-touch-icon.png',180]]){
  const p=await b.newPage({viewport:{width:size,height:size}});
  // The touch icon has no rounded corners of its own: the phone rounds it.
  const svg=name.startsWith('apple')?'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#141412"/><circle cx="32" cy="32" r="13" fill="#e09b00"/></svg>':require('fs').readFileSync(path.join(root,'favicon.svg'),'utf8');
  await p.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block;width:${size}px;height:${size}px}</style>${svg}`);
  await p.screenshot({path:path.join(root,name),omitBackground:true});await p.close()}
 // The share card: the site's first screen at 1200 x 630.
 const p=await b.newPage({viewport:{width:1200,height:630}});
 await p.goto('file://'+path.join(root,'index.html'));await p.waitForTimeout(1500);
 await p.addStyleTag({content:'nav .l,nav .btn,.ticker,.skip,.acts{display:none!important}'});await p.waitForTimeout(300);
 await p.screenshot({path:path.join(root,'og.png')});await b.close()})();
