'use strict';
window.printlabPotCollection = function () {
 const q=s=>document.querySelector(s);
 const designs={
  pure:{name:'Pure',colour:'Warm wit',form:'Gladde, afgeronde buitenvorm',text:'Pure heeft een gladde buitenvorm met een zachte schouder. De rustige lijnen laten de plant en de vorm van de pot naar voren komen.'},
  flow:{name:'Flow',colour:'Saliegroen',form:'Golvende ribben',text:'Bij Flow lopen golvende ribben rondom de pot. Het reliëf geeft de ronde vorm beweging en zorgt voor afwisseling tussen licht en schaduw.'},
  facet:{name:'Facet',colour:'Blauw',form:'Geometrisch reliëf',text:'Facet bestaat uit een herhalend geometrisch patroon. De hoekige vlakken geven de pot een duidelijke structuur, met een bijpassende onderschaal als rustige basis.'}
 };
 const parameters=new URLSearchParams(location.search);
 let design=Object.hasOwn(designs,parameters.get('collectie'))?parameters.get('collectie'):'pure';
 let size=['S','M','L'].includes(parameters.get('maat'))?parameters.get('maat'):'M';
 let photoIndex=0,photos=[];
 const dimensions={pure:{S:[113.4,113.4,94],M:[148.3,148.3,124],L:[183.1,183.1,154]},flow:{S:[114.5,114.5,94],M:[149.9,149.9,124],L:[185.3,185.3,154]},facet:{S:[110,106.6,94],M:[142.9,138.9,124],L:[175.8,171.1,154]}};
 const inside={S:[94,90],M:[124,120],L:[154,150]};
 const mm=n=>n.toLocaleString('nl-NL',{minimumFractionDigits:1,maximumFractionDigits:1});
 q('#product-content').classList.add('pot-collection');
 q('#product-name').textContent='Pure, Flow en Facet';
 q('#product-crumb-name').textContent='Pottencollecties';
 q('#product-category').textContent='Pottencollecties';
 q('.product-sections a[href="#product-specificaties"]').textContent='Ontwerpgegevens';
 document.title='Pottencollecties Pure, Flow en Facet | 3D-PrintLab';
 const description='Drie eigen potontwerpen, elk in S, M en L: de gladde Pure, de golvende Flow en de geometrische Facet.';
 q('meta[name="description"]').content=description;
 q('meta[property="og:title"]').content=document.title;
 q('meta[property="og:description"]').content=description;
 q('meta[property="og:image"]').content='https://3d-printlab.nl/assets/potten-samen.webp';
 q('meta[property="og:image:alt"]').content='Pure, Flow en Facet met planten en bijpassende onderschalen';
 const canonical='https://3d-printlab.nl/product.html?ontwerp=pot';
 q('link[rel="canonical"]').href=canonical;q('meta[property="og:url"]').content=canonical;
 const summary=q('.product-summary');summary.replaceChildren();
 const intro=document.createElement('p');intro.textContent='Drie verschillende vormen, één samenhangende collectie. Bekijk de ontwerpen, kies een maat en ontdek hoe de potten eruitzien in gebruik.';summary.append(intro);
 function choice(label,id,options,value){
  const field=document.createElement('div');field.className='pot-choice';
  const name=document.createElement('label');name.htmlFor=id;name.textContent=label;
  const select=document.createElement('select');select.id=id;
  for(const [key,text]of options){const option=document.createElement('option');option.value=key;option.textContent=text;select.append(option);}
  select.value=value;field.append(name,select);summary.append(field);return select;
 }
 const designSelect=choice('Ontwerp','pot-design',Object.entries(designs).map(([k,v])=>[k,v.name]),design);
 const sizeSelect=choice('Maat','pot-size',[['S','S — klein'],['M','M — middelgroot'],['L','L — groot']],size);
 const selected=document.createElement('p');selected.className='pot-selected';selected.setAttribute('aria-live','polite');summary.append(selected);
 const explanation=document.createElement('p');explanation.className='pot-size-note';explanation.textContent='De productbeelden tonen de drie maten samen. Je maatkeuze staat hieronder bij de ontwerpgegevens.';summary.append(explanation);
 const contact=document.createElement('a');contact.href='contact.html';contact.className='button outline';contact.textContent='Vraag over een ontwerp';summary.append(contact);
 const specs=document.createElement('div');specs.id='product-specs';q('#product-specs').replaceWith(specs);const table=document.createElement('dl');table.className='pot-design-data';specs.append(table);const note=document.createElement('p');note.className='pot-measurement-note';note.textContent='Dit zijn nominale modelmaten, exclusief onderschaal. De binnenwand loopt taps en de bodemovergang is afgerond. De opening is geen gegarandeerde kweekpotmaat; passing en productietoleranties moeten nog met proefprints worden vastgesteld.';specs.append(note);
 const track=q('#product-photo-track'),thumbs=q('#product-thumbnails'),prev=q('#gallery-prev'),next=q('#gallery-next'),position=q('#gallery-position');
 track.tabIndex=0;track.setAttribute('aria-label','Afbeeldingen van de pottencollectie');
 function show(index){
  photoIndex=Math.max(0,Math.min(photos.length-1,index));track.style.transform='translateX('+(-photoIndex*100)+'%)';
  [...track.children].forEach((el,i)=>el.setAttribute('aria-hidden',String(i!==photoIndex)));
  [...thumbs.children].forEach((el,i)=>el.setAttribute('aria-pressed',String(i===photoIndex)));
  q('#product-caption').textContent=photos[photoIndex].label;position.textContent=(photoIndex+1)+' / '+photos.length;
  prev.disabled=photoIndex===0;next.disabled=photoIndex===photos.length-1;
 }
 function render(){
  const d=designs[design];selected.textContent=d.name+' · maat '+size;
  q('#product-description').textContent=d.text+' Het ontwerp is uitgewerkt in drie maten, met een bijpassende onderschaal. Samen vormen Pure, Flow en Facet een collectie met herkenbare, verschillende structuren.';
  table.replaceChildren();for(const [term,value]of [['Collectie',d.name],['Maat',size+' · '+({S:'klein',M:'middelgroot',L:'groot'})[size]],['Maatreeks','S, M en L'],['Vorm',d.form],['Buitenmaat',dimensions[design][size].map(mm).join(' × ')+' mm (breedte × diepte × hoogte)'],['Binnenopening','Ø '+mm(inside[size][0])+' mm'],['Binnenhoogte',mm(inside[size][1])+' mm'],['Ontworpen uitvoeringen','Sierpot met gesloten bodem en drainagepot met vier afvoergaten'],['Onderschalen','Losse, bijpassende onderschaal met een eigen ontwerp per collectie'],['Beoogd materiaal','PLA, met PETG als mogelijke aanvullende uitvoering; definitieve materiaalkeuze volgt'],['Kleur op de beelden',d.colour+' (illustratief); definitieve kleuren zijn nog niet vastgesteld']]){
   const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=term;dd.textContent=value;table.append(dt,dd);
  }
  photos=[{file:design+'-product',label:d.name+' — de drie maten'},{file:design+'-in-gebruik',label:d.name+' in gebruik'},{file:'potten-samen',label:'Pure, Flow en Facet samen'}];
  track.replaceChildren();thumbs.replaceChildren();
  photos.forEach((photo,i)=>{
   const img=document.createElement('img');img.src='assets/'+photo.file+'.webp';img.alt=photo.label;img.draggable=false;if(i===0)img.id='product-photo';track.append(img);
   const button=document.createElement('button');button.type='button';button.setAttribute('aria-label',photo.label);
   const thumb=document.createElement('img');thumb.src=img.src;thumb.alt='';button.append(thumb);button.addEventListener('click',()=>show(i));thumbs.append(button);
  });
  for(const el of [thumbs,prev,next,position])el.hidden=false;
  show(0);
 }
 designSelect.addEventListener('change',()=>{design=designSelect.value;render();});
 sizeSelect.addEventListener('change',()=>{size=sizeSelect.value;render();});
 prev.addEventListener('click',()=>show(photoIndex-1));next.addEventListener('click',()=>show(photoIndex+1));
 track.addEventListener('keydown',event=>{if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();show(photoIndex+(event.key==='ArrowRight'?1:-1));}});
 let gesture;track.addEventListener('pointerdown',event=>{if(event.isPrimary&&event.button===0){gesture={id:event.pointerId,x:event.clientX,y:event.clientY};track.setPointerCapture(event.pointerId);}});
 track.addEventListener('pointerup',event=>{if(gesture?.id!==event.pointerId)return;const dx=event.clientX-gesture.x,dy=event.clientY-gesture.y;gesture=undefined;if(Math.abs(dx)>=35&&Math.abs(dx)>Math.abs(dy))show(photoIndex+(dx<0?1:-1));});
 track.addEventListener('pointercancel',()=>{gesture=undefined;});render();
};
