const root=document.documentElement;
const toggle=document.querySelector('.nav-toggle'), nav=document.getElementById('navigation');
const labels={
 ur:{open:'مینو کھولیں',close:'مینو بند کریں',title:'بیٹھک | ریسٹورنٹ اینڈ لاؤنج، کوٹلی',description:'بائی پاس روڈ، کوٹلی آزاد کشمیر میں بیٹھک ریسٹورنٹ اینڈ لاؤنج آئیں، جہاں اہلِ خانہ اور دوستوں کے ساتھ خوشگوار لمحات گزاریں۔'},
 en:{open:'Open navigation',close:'Close navigation',title:'Baithak | Restaurant & Lounge, Kotli',description:'Gather around the table at Baithak Restaurant & Lounge on Bypass Road, Kotli, Azad Kashmir. Discover a place for family dining and memorable evenings.'}
};
let language='ur';
function closeNav(){
 toggle.setAttribute('aria-expanded','false');
 toggle.setAttribute('aria-label',labels[language].open);
 nav.classList.remove('open');
}
function setLanguage(next,{remember=true}={}){
 language=next==='en'?'en':'ur';
 root.lang=language;
 root.dir=language==='ur'?'rtl':'ltr';
 document.querySelectorAll('.translation').forEach(el=>{el.textContent=el.dataset[language]});
 document.querySelectorAll('[data-label-en]').forEach(el=>el.setAttribute('aria-label',el.getAttribute('data-label-'+language)));
 document.querySelectorAll('[data-alt-en]').forEach(el=>el.setAttribute('alt',el.getAttribute('data-alt-'+language)));
 document.querySelectorAll('[data-language]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.language===language)));
 document.title=labels[language].title;
 document.querySelector('meta[name="description"]').content=labels[language].description;
 closeNav();
 if(remember){try{localStorage.setItem('baithak-language',language)}catch{}}
}
let savedLanguage;try{savedLanguage=localStorage.getItem('baithak-language')}catch{}
setLanguage(savedLanguage==='en'?'en':'ur',{remember:false});
document.querySelectorAll('[data-language]').forEach(btn=>btn.addEventListener('click',()=>setLanguage(btn.dataset.language)));
toggle.addEventListener('click',()=>{if(toggle.getAttribute('aria-expanded')==='true')closeNav();else{toggle.setAttribute('aria-expanded','true');toggle.setAttribute('aria-label',labels[language].close);nav.classList.add('open')}});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeNav));
document.addEventListener('keydown',e=>{
 if(e.key==='Escape' && nav.classList.contains('open')){closeNav();toggle.focus()}
});
document.addEventListener('click',e=>{
 if(nav.classList.contains('open')&&!nav.contains(e.target)&&!toggle.contains(e.target))closeNav()
});
document.addEventListener('focusin',e=>{
 if(!e.target.closest('.header'))closeNav()
});
matchMedia('(max-width:1120px)').addEventListener('change',closeNav);
document.getElementById('year').textContent=new Date().getFullYear();


// Keep the full story and all photos visible without scripting.
const compact = matchMedia('(max-width:700px)');
const more = document.getElementById('story-more');
const storyToggle = document.querySelector('.story-toggle');
const track = document.getElementById('gallery-track');
const selector = document.querySelector('.gallery-selector');
const photos = Array.from(track.children);
const selectors = Array.from(selector.children);
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let expanded = false;

function sizeContent(){
 storyToggle.hidden = selector.hidden = !compact.matches;
 more.hidden = compact.matches && !expanded;
 storyToggle.setAttribute('aria-expanded', String(!more.hidden));
}
storyToggle.addEventListener('click',()=>{
 expanded = !expanded;
 sizeContent();
 if(!expanded && storyToggle.getBoundingClientRect().top < document.querySelector('.header').offsetHeight){
   storyToggle.scrollIntoView({block:'center',behavior:'instant'});
 }
});
compact.addEventListener('change',sizeContent);
sizeContent();

// Physical offsets work in both scroll directions, including RTL Safari.
function offsetOf(photo){
 const bounds=track.getBoundingClientRect(), rect=photo.getBoundingClientRect();
 return root.dir==='rtl' ? rect.right-bounds.right : rect.left-bounds.left;
}
function showSelection(){
 if(!compact.matches)return;
 const middle=track.getBoundingClientRect().left+track.clientWidth/2;
 const distances=photos.map(p=>Math.abs(p.getBoundingClientRect().left+p.offsetWidth/2-middle));
 const current=distances.indexOf(Math.min(...distances));
 selectors.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===current)));
}
selectors.forEach((button,index)=>button.addEventListener('click',()=>{
 track.scrollBy({left:offsetOf(photos[index]),behavior:reducedMotion.matches?'instant':'smooth'});
}));
let scheduled=false;
function refreshPhoto(){
 if(scheduled)return;
 scheduled=true;
 requestAnimationFrame(()=>{scheduled=false;showSelection()});
}
track.addEventListener('scroll',refreshPhoto,{passive:true});
window.addEventListener('resize',refreshPhoto);
document.querySelectorAll('[data-language]').forEach(button=>button.addEventListener('click',refreshPhoto));
refreshPhoto();
