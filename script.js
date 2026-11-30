"use strict";
const photos = [
 ["exterior","Front exterior","exterior"],
 ["open-living","Open-concept living and kitchen","living"],
 ["kitchen-island","Kitchen island","living"],
 ["dining","Dining area with patio access","living"],
 ["living-room","Living room","living"],
 ["primary-suite","Vaulted primary suite","suite"],
 ["primary-vanity","Primary double vanity","suite"],
 ["living-storage","Living room with built-in storage","living"],
 ["kitchen-appliances","Kitchen and refrigerator","living"],
 ["dining-living","Dining and living space","living"],
 ["gas-range","Gas range and cabinets","living"],
 ["refrigerator","Stainless steel refrigerator","living"],
 ["powder-room","Main-level half bathroom","living"],
 ["primary-suite-alt","Primary bedroom, another angle","suite"],
 ["primary-shower","Primary suite shower","suite"],
 ["walk-in-closet","Primary walk-in closet","suite"],
 ["street-view","Harvest Park streetscape","exterior"],
 ["front-entry","Covered front entry","exterior"],
 ["laundry","Upstairs laundry room","upstairs"],
 ["second-bedroom","Second bedroom","upstairs"],
 ["upstairs-bath","Upstairs full bathroom","upstairs"],
 ["third-bedroom","Third bedroom with mountain views","upstairs"],
 ["basement-office","Finished basement office","basement"],
 ["basement-flex","Unfinished basement expansion area","basement"],
 ["basement-storage","Basement storage shelving","basement"],
 ["backyard","Private fenced backyard and patio","exterior"],
 ["garage","Two-car garage with overhead storage","living"]
];
const plans = {
 all:["All three levels","2,296 total sq ft","Approximately 1,837 finished sq ft, including a basement that is reported as 30% finished."],
 main:["Main level floor plan","656 sq ft","Open living room, island kitchen, dining area, pantry, foyer, half bath and two-car garage."],
 upper:["Upper level floor plan","984 sq ft","Three bedrooms, primary ensuite and walk-in closet, shared bathroom and laundry."],
 basement:["Basement floor plan","656 sq ft · 30% finished","Dedicated office or craft room, storage and unfinished expansion space. Bathroom plumbing is roughed in."]
};
const grid = document.querySelector('#photo-grid');
const box = document.querySelector('#lightbox');
const lightImg = document.querySelector('#lightbox-image');
const caption = document.querySelector('#lightbox-caption');
const count = document.querySelector('#lightbox-count');
const main = box.querySelector('.lightbox-main');
let current = 0, selectedPlan = 'all', lastFocus = null, visiblePhotos = photos.map((_,i)=>i);
function track(event,params={}){if(typeof window.gtag === 'function') window.gtag('event',event,{...params,send_to:'G-KFNE65QBR8'});}
function renderGallery(filter='all'){
 visiblePhotos = photos.map((_, i)=>i).filter(i=>filter==='all'||photos[i][2]===filter||(filter==='upstairs'&&photos[i][2]==='suite'));
 grid.replaceChildren();
 for(const i of visiblePhotos){
  const [file,label] = photos[i]; const button = document.createElement('button');
  button.className='gallery-tile';button.dataset.photo=i;button.setAttribute('aria-label','Enlarge '+label);
  const img=document.createElement('img');img.src='assets/'+file+'.webp';img.alt=label;img.loading='lazy';const text=document.createElement('span');text.textContent=label;
  button.append(img,text);grid.append(button);
 }
}
renderGallery();
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{
 document.querySelectorAll('.filter').forEach(b=>{b.classList.toggle('selected',b===button); b.setAttribute('aria-pressed',String(b===button));});
 renderGallery(button.dataset.filter);
}));
let activeSequence = photos.map((_,i)=>i);
function showPhoto(i, sequence=activeSequence){activeSequence=sequence;current=i;const [file,label]=photos[i];
 main.classList.remove('plan-mode');lightImg.src='assets/'+file+'.webp';lightImg.alt=label;caption.textContent=label;count.textContent=(sequence.indexOf(i)+1)+' / '+sequence.length;
 if(!box.open){lastFocus=document.activeElement;box.showModal();document.body.style.overflow='hidden';}
}
function step(delta){const position=activeSequence.indexOf(current);showPhoto(activeSequence[(position+delta+activeSequence.length)%activeSequence.length]);}
document.addEventListener('click', e=>{
 const t=e.target.closest('[data-photo]');if(t){showPhoto(Number(t.dataset.photo), t.closest('#photo-grid')?visiblePhotos:photos.map((_,i)=>i));track('gallery_view');}
 const link=e.target.closest('[data-event]');if(link)track(link.dataset.event);
});
document.querySelector('#prev-photo').addEventListener('click',()=>step(-1));
document.querySelector('#next-photo').addEventListener('click',()=>step(1));
document.querySelector('#close-lightbox').addEventListener('click',()=>box.close());
box.addEventListener('click',e=>{if(e.target===box)box.close()});
box.addEventListener('close',()=>{document.body.style.overflow='';if(lastFocus)lastFocus.focus()});
box.addEventListener('keydown',e=>{if(main.classList.contains('plan-mode'))return;if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}if(e.key==='ArrowRight'){e.preventDefault();step(1)}});
const planButtons = [...document.querySelectorAll('[data-plan]')];
function setPlan(key){selectedPlan=key;const [label,heading,detail]=plans[key];
 planButtons.forEach(b=>b.setAttribute('aria-selected',String(b.dataset.plan===key)));
 const img=document.querySelector('#plan-image');img.src='assets/floor-'+key+'.webp';img.alt=label;document.querySelector('#plan-content').setAttribute('aria-labelledby','tab-'+key);
 const strong=document.createElement('strong');strong.textContent=heading;const p=document.createElement('p');p.textContent=detail;document.querySelector('#plan-detail').replaceChildren(strong,p);track('floor_plan_view',{floor:key});
}
planButtons.forEach((b,i)=>{b.addEventListener('click',()=>setPlan(b.dataset.plan));b.addEventListener('keydown',e=>{const delta=e.key==='ArrowRight'||e.key==='ArrowDown'?1:e.key==='ArrowLeft'||e.key==='ArrowUp'?-1:0;if(delta){e.preventDefault();const next=planButtons[(i+delta+planButtons.length)%planButtons.length];next.focus();setPlan(next.dataset.plan)}})});
document.querySelector('#plan-zoom').addEventListener('click',()=>{lastFocus=document.activeElement;main.classList.add('plan-mode');lightImg.src='assets/floor-'+selectedPlan+'.webp';lightImg.alt=plans[selectedPlan][0];count.textContent='Floor plan';caption.textContent=plans[selectedPlan][0];box.showModal();document.body.style.overflow='hidden'});
document.querySelector('#share').addEventListener('click',async()=>{
 const status=document.querySelector('#share-status');
 const url=location.origin+location.pathname;
 try{if(navigator.share){await navigator.share({title:document.title,url});status.textContent='Property shared.';}else if(navigator.clipboard){await navigator.clipboard.writeText(url);status.textContent='Link copied.';}else{status.textContent=url;}track('share_property');}catch(err){if(err.name!=='AbortError')status.textContent=url;}
});
document.querySelectorAll('a[href="#showing"]').forEach(a=>a.addEventListener('click',()=>track('showing_cta_click')));


