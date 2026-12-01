const q=(s)=>document.querySelector(s), qa=(s)=>[...document.querySelectorAll(s)];
const theme=q('#theme');
function setTheme(dark){
 const mode=dark?'dark':'light';
 document.documentElement.dataset.theme=mode;
 theme.textContent=dark?'☀':'☾';
 theme.setAttribute('aria-label',dark?'Licht thema inschakelen':'Donker thema inschakelen');
 theme.setAttribute('aria-pressed',String(dark));
}

let savedTheme;
try{savedTheme=localStorage.getItem('printlab-theme');}catch{}
setTheme(savedTheme==='dark');
function applyThemeChoice(dark){
 const mode=dark?'dark':'light';
 setTheme(dark);
 try{localStorage.setItem('printlab-theme',mode);}catch{}

}
let requestedDark=document.documentElement.dataset.theme==='dark';
let themeTransition;
theme.addEventListener('click',()=>{
 requestedDark=!requestedDark;
 if(themeTransition){
  themeTransition.skipTransition();
  applyThemeChoice(requestedDark);
  return;
 }
 if(typeof document.startViewTransition!=='function'||matchMedia('(prefers-reduced-motion: reduce)').matches){
  applyThemeChoice(requestedDark);
  return;
 }
 themeTransition=document.startViewTransition(()=>applyThemeChoice(requestedDark));
 const clearTransition=()=>{themeTransition=undefined;};
 themeTransition.finished.then(clearTransition,clearTransition);
});
const menu=q('.menu'),nav=q('#nav');
function setMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Menu sluiten':'Menu openen');menu.textContent=open?'×':'☰';}
menu.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
qa('#nav a').forEach(a=>a.addEventListener('click',()=>{setMenu(false);qa('#nav a').forEach(x=>x.removeAttribute('aria-current'));a.setAttribute('aria-current','location');}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);menu.focus();}});
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
 const observer = new IntersectionObserver(entries => {
  const visible=entries.filter(entry=>entry.isIntersecting).map(entry=>entry.target);
  const cards=visible.filter(element=>element.hasAttribute('data-product-reveal'));
  cards.sort((a,b)=>a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1);
  cards.forEach((card,index)=>card.style.setProperty('--product-reveal-delay',index*55+'ms'));
  for (const element of visible) {
   element.classList.add('visible');
   observer.unobserve(element);
  }
 }, { threshold: .12 });

 for (const element of qa('[data-reveal]')) {
  element.classList.add('reveal');
  element.addEventListener('focusin', () => element.classList.add('visible'), { once: true });
  observer.observe(element);
 }
}

const results=q('#shop-results');
if(results){
 const search=q('#shop-search'),category=q('#shop-category'),sort=q('#shop-sort');
 const cards=qa('[data-shop-category]'),collator=new Intl.Collator('nl',{sensitivity:'base',numeric:true});
 const norm=s=>s.toLocaleLowerCase('nl').normalize('NFD').replace(/\p{Diacritic}/gu,'');
 function filter(){let visible=0;const words=norm(search.value).trim().split(/\s+/);for(const card of cards){card.hidden=!(words.every(word=>norm(card.textContent).includes(word))&&(category.value==='all'||category.value===card.dataset.shopCategory));if(!card.hidden)visible++;}q('#catalog-count').textContent=visible+' ontwerpvoorbeelden';q('#shop-empty').hidden=visible!==0;}
 search.addEventListener('input',filter);category.addEventListener('change',filter);sort.addEventListener('change',()=>{for(const card of [...cards].sort((a,b)=>(sort.value==='za'?-1:1)*collator.compare(a.querySelector('strong').textContent,b.querySelector('strong').textContent)))results.append(card);});filter();
}

const infoContent=q('#product-content');if(infoContent){const catalog={"pot": {"name": "Ribbelpot", "category": "Plantenpotten", "image": "planter.jpg", "description": "Ontwerpvoorbeeld met ribbels rondom de pot."}, "pure": {"name": "Pure-plantenpot", "category": "Plantenpotten", "image": "pure-combinatie.png", "description": "Ontwerpvoorbeeld van een licht taps toelopende plantenpot met bijpassende onderschaal."}, "desk": {"name": "Bureau-organizer", "category": "Bureauaccessoires", "image": "desk.jpg", "description": "Ontwerpvoorbeeld voor het ordenen van bureauspullen."}, "phone": {"name": "Telefoonhouder", "category": "Bureauaccessoires", "image": "telefoonhouder.jpg", "description": "Ontwerpvoorbeeld van een houder voor op het bureau."}, "cable": {"name": "Kabelhouder met schuifkap", "category": "Bureauaccessoires", "image": "kabelhouder.jpg", "description": "Ontwerpvoorbeeld van een houder voor losse kabels."}, "lamp": {"name": "Plooilamp", "category": "Verlichting", "image": "lamp.jpg", "description": "Conceptvisualisatie van een lampontwerp; geen vrijgegeven elektrisch product."}};
 const params=new URLSearchParams(location.search),key=params.get('ontwerp')??'pure';
 if(params.has('winkelwagen')||params.has('afrekenen')||!Object.hasOwn(catalog,key)){
  infoContent.hidden=true;q('#product-missing').hidden=false;
  q('#product-missing h1').textContent=params.has('winkelwagen')||params.has('afrekenen')?'Over dit project':'Ontwerp niet gevonden';
 }else{
  infoContent.hidden=false;const product=catalog[key];
  document.title=product.name+' — ontwerpvoorbeeld | 3D-PrintLab';q('#product-name').textContent=product.name;q('#product-crumb-name').textContent=product.name;q('#product-category').textContent=product.category;q('#product-description').textContent=product.description;
  const images=key==='pure'?[[product.image,'Pure-plantenpot — ontwerpvoorbeeld','CAD-impressie'],['pure-model.png','CAD-model van de drie maten','CAD-model']]:[[product.image,product.name+' — ontwerpvoorbeeld','Conceptvisualisatie']];
  const track=q('#product-photo-track');
  const slides=images.map(([file,label],index)=>{
   const photo=index===0?q('#product-photo'):document.createElement('img');
   photo.src='assets/'+file;
   photo.alt=label;
   photo.draggable=false;
   if(index>0) track.append(photo);
   return photo;
  });
  const thumbnails=q('#product-thumbnails');
  const previous=q('#gallery-prev');
  const next=q('#gallery-next');
  const position=q('#gallery-position');
  let imageIndex=0;
  function showImage(index){
   imageIndex=Math.max(0,Math.min(images.length-1,index));
   track.style.transform='translateX('+(-imageIndex*100)+'%)';
   q('#product-caption').textContent=images[imageIndex][2];
   slides.forEach((photo,i)=>photo.setAttribute('aria-hidden',String(i!==imageIndex)));
   Array.from(thumbnails.children).forEach((button,i)=>button.setAttribute('aria-pressed',String(i===imageIndex)));
   previous.disabled=imageIndex===0;
   next.disabled=imageIndex===images.length-1;
   position.textContent=(imageIndex+1)+' / '+images.length;
  }
  if(images.length>1){
   thumbnails.hidden=false;
   previous.hidden=false;
   next.hidden=false;
   position.hidden=false;
   previous.addEventListener('click',()=>showImage(imageIndex-1));
   next.addEventListener('click',()=>showImage(imageIndex+1));
   for(const [index,image] of images.entries()){
    const button=document.createElement('button');
    const thumb=document.createElement('img');
    button.type='button';
    button.setAttribute('aria-label',image[1]);
    button.setAttribute('aria-pressed',String(index===0));
    thumb.src='assets/'+image[0];
    thumb.alt='';
    button.append(thumb);
    thumbnails.append(button);
    button.addEventListener('click',()=>showImage(index));
   }
   let gesture;
   track.addEventListener('pointerdown',event=>{
    if(!event.isPrimary||event.button!==0) return;
    gesture={id:event.pointerId,x:event.clientX,y:event.clientY};
    track.setPointerCapture(event.pointerId);
   });
   track.addEventListener('pointerup',event=>{
    if(gesture?.id!==event.pointerId) return;
    const dx=event.clientX-gesture.x;
    const dy=event.clientY-gesture.y;
    gesture=undefined;
    if(Math.abs(dx)>=35&&Math.abs(dx)>Math.abs(dy)) showImage(imageIndex+(dx<0?1:-1));
   });
   track.addEventListener('pointercancel',()=>{gesture=undefined;});
  }
  showImage(0);
}}
