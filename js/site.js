(function(){
var T=window.TRANSLATIONS;
var els=[].slice.call(document.querySelectorAll('[data-i]'));
els.forEach(function(e){e.setAttribute('data-nl',e.textContent)});
var nlTitle=document.title;
function set(l){
  els.forEach(function(e){var k=e.getAttribute('data-i');var t=l==='nl'?e.getAttribute('data-nl'):T[k][l];e.textContent=t;var p=e.closest('p');if(p&&e.hasAttribute('data-opt'))p.style.display=t?'':'none'});
  document.documentElement.lang=l;
  document.title=l==='nl'?nlTitle:T._title[l];
  [].forEach.call(document.querySelectorAll('.lang button'),function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-l')===l))});
}
var saved=null;try{saved=localStorage.getItem('lang')}catch(e){}
var nav=(navigator.language||'nl').slice(0,2).toLowerCase();
var ok={nl:1,en:1,fr:1,es:1};
var start=(saved&&ok[saved])?saved:(nav==='nl'?'nl':nav==='fr'?'fr':nav==='es'?'es':'en');
if(start!=='nl')set(start);
[].forEach.call(document.querySelectorAll('.lang button'),function(b){
  b.addEventListener('click',function(){var l=b.getAttribute('data-l');set(l);try{localStorage.setItem('lang',l)}catch(e){}});
});
})();

(function(){
var v=document.querySelector('video.loop');if(!v)return;
if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){v.remove();return}
v.muted=true;var p=v.play();if(p&&p.catch)p.catch(function(){});
})();
