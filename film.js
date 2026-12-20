const all=s=>[...document.querySelectorAll(s)], scenes=all('main section'), reduced=matchMedia('(prefers-reduced-motion: reduce)'), header=document.querySelector('header');
const clamp=x=>Math.min(1,Math.max(0,x));
const dots=scenes.map(s=>{
 const a=document.createElement('a');a.href='#'+s.id;a.title=s.dataset.name;a.setAttribute('aria-label',s.dataset.name);document.querySelector('aside').append(a);return a
});
const steps=all('#judgment li');
const intro=all('#opening .copy>*');
if(!reduced.matches)intro.forEach((a,i)=>a.animate([{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'none'}],{duration:820,delay:i*130,easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'}));
let ticking=false;
function paint(){
 ticking=false;
 const h=innerHeight,bounds=scenes.map(s=>s.getBoundingClientRect()),still=reduced.matches;
 const current=Math.max(0,bounds.findLastIndex(b=>b.top<=h*.46));
 const light=scenes[Math.max(0,bounds.findLastIndex(b=>b.top<=header.offsetHeight*.5))].classList.contains('paper');
 const progress=scrollY/Math.max(1,document.documentElement.scrollHeight-h);
 const j=bounds[5], pinned=getComputedStyle(scenes[5].firstElementChild).position==='sticky';
 const stage=still?3:pinned?Math.min(3,Math.floor(4*clamp((h*.09-j.top)/(j.height-h+h*.12)))):Math.max(0,steps.filter(a=>a.getBoundingClientRect().top<h*.71).length-1);
 header.classList.toggle('light',light);
 header.querySelector('.meter').style.transform='scaleX('+progress+')';
 dots.forEach((a,i)=>{if(i===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
 steps.forEach((a,i)=>{a.classList.toggle('pending',i>stage);a.classList.toggle('current',i===stage)});
}
function request(){if(!ticking){ticking=true;requestAnimationFrame(paint)}}
addEventListener('scroll',request,{passive:true});addEventListener('resize',request);reduced.addEventListener('change',request);
all('iframe').forEach(frame=>{
 function sync(){
 const el=frame.contentDocument?.querySelector('#atlas-review,.role-explorer');if(!el)return;
 const size=()=>{const height=Math.ceil(el.getBoundingClientRect().height);if(height&&height!==frame.offsetHeight)frame.style.height=height+'px';request()};
 new ResizeObserver(size).observe(el);size()
 }
 frame.addEventListener('load',sync);sync()
});
document.fonts.ready.then(request);paint();
