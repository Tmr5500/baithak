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
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeNav()});
document.getElementById('year').textContent=new Date().getFullYear();
