const toggle=document.querySelector('.nav-toggle'), nav=document.getElementById('navigation');
function closeNav(){toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open navigation');nav.classList.remove('open')}
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true';if(open)closeNav();else{toggle.setAttribute('aria-expanded','true');toggle.setAttribute('aria-label','Close navigation');nav.classList.add('open')}});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeNav));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeNav()});
document.getElementById('year').textContent=new Date().getFullYear();
