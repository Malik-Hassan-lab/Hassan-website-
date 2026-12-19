(function(){
var root=document.documentElement,rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
try{var t=localStorage.getItem('theme');if(t)root.dataset.theme=t;}catch(e){}
var tb=document.getElementById('theme');
if(tb)tb.addEventListener('click',function(){var d=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=d;try{localStorage.setItem('theme',d)}catch(e){}});
var l=document.getElementById('loader');
if(l){var n=0,c=document.getElementById('count');
 if(rm){l.classList.add('done')}else{var iv=setInterval(function(){n+=Math.ceil(Math.random()*9);if(n>=100){n=100;clearInterval(iv);setTimeout(function(){l.classList.add('done')},250)}c.textContent=n+'%'},40)}}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
var top=document.getElementById('top');
function sc(){var h=document.documentElement.scrollHeight-innerHeight,p=h>0?scrollY/h*100:0;top.style.setProperty('--p',p+'%');top.classList.toggle('show',scrollY>400)}
if(top){addEventListener('scroll',sc,{passive:true});sc();top.addEventListener('click',function(){scrollTo({top:0})})}
var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
})();
