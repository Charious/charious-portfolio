(()=>{
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const {sin,cos,PI}=Math, unit=x=>Math.max(0,Math.min(1,x)),ease=t=>t*t*(3-2*t);
 const shots=[];
 let frame=0;
 function schedule(){if(!frame)frame=requestAnimationFrame(update)}
 function line(c,x,y,X,Y,color,width){
  c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()
 }
 function light(c,x,y,r,color){
  const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent');
  c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
 }
 function studio(c,p){
  c.globalCompositeOperation='screen';
  light(c,95,186,85,'rgba(255,68,12,'+(.29+.19*sin(p*6))+')');
  light(c,22,41,84,'#ffab5080');
  light(c,445-90*p,52,180,'rgba(255,206,140,'+(.04+.13*p)+')');
  light(c,200+220*p,347,125,'#ffae521c');
  for(let i=0;i<32;i++){
   let x=385+(i*59%230)-p*24,y=(i*83%300)-p*32;
   if(x>420||y<36)light(c,x,y,1.5,'rgba(255,236,200,'+(.24+.22*sin(i+p*9))+')')
  }
 }
 function office(c,p){
  c.save();c.beginPath();c.rect(426,0,99,181);c.rect(549,0,81,176);c.clip();
  for(let i=0;i<19;i++){
   const f=(i*.383+p*.81)%1,x=620-190*f+28*sin(i*93+f*8),y=f*205-15+21*cos(i*41+f*9);
   c.fillStyle=['#837530bd','#618144bf','#b5872ab0'][i%3];c.beginPath();c.ellipse(x,y,3.2,1.4,x*.09,0,2*PI);c.fill()
  }
  c.restore();
  c.save();c.globalCompositeOperation='screen';
  const x=270*p-60;
  const shaft=c.createLinearGradient(x,0,x+310,210);
  [['0','#ffdb7000'],['.44','#ffda8436'],['.46','#ffe1a64d'],['.68','#ffd8800a'],['.72','#ffcf7429'],['1','#ffdc7400']].forEach(([k,v])=>shaft.addColorStop(+k,v));
  c.fillStyle=shaft;c.fillRect(0,0,630,470);
  light(c,540-86*p,48,200,'#ffe29a64');
  for(let i=0;i<33;i++)light(c,319+(i*97%280)-p*70,82+(i*137%220)-p*44,1.7,'#fffacdca');
  c.restore();
  for(let i=0;i<3;i++){
   c.beginPath();for(let j=0;j<=40;j++){
    let y=(j/40),x=617+5*i+sin(y*8+p*12+i)*y*9;
    c.lineTo(x,249-y*54)
   }
   const g=c.createLinearGradient(0,248,0,198);g.addColorStop(0,'#ffffff00');g.addColorStop(.32,'#ffffff8c');g.addColorStop(1,'#ffffff00');c.strokeStyle=g;c.lineWidth=1.6;c.stroke()
  }
 }
 function board(c,p){
  const t=unit((p-.13)/.68);
  const boxes=[[354,146,44,29],[433,126,54,66],[432,56,54,48],[520,69,54,47]];
  boxes.forEach(([x,y,w,h],i)=>{
   let value=unit(t*4-i);
   c.fillStyle='rgba(255,187,64,'+value*.33+')';c.fillRect(x,y,w,h);
   if(value>0&&value<1){c.strokeStyle='#a45a22';c.lineWidth=2;c.strokeRect(x-2,y-2,w+4,h+4)}
  });
  [[398,162,433,162],[458,126,458,104],[486,96,521,96]].forEach(([x,y,X,Y],i)=>{
   const v=unit(t*4-i-.55);if(v)line(c,x,y,x+(X-x)*v,y+(Y-y)*v,'#923e28',2.5)
  });
  light(c,414,141,13,'#ffba56bd')
 }
 const road=[[213,200],[259,210],[283,224],[295,251],[319,270],[367,289],[447,306],[540,331],[635,363]];
 const car=u=>{
  const i=Math.floor(u*8),a=road[i],b=road[i+1];return a.map((v,k)=>v+(b[k]-v)*(u*8-i))
 };
 function city(c,p){
  c.globalCompositeOperation='screen';
  for(let i=0;i<46;i++){
   const d=i%2,u=(i*.618+2+(d?1:-1)*p*.86)%1,[x,y]=car(u),[X,Y]=car(Math.max(0,u-.008)),dy=d?4:-3;
   light(c,x,y+dy,4+6*u,d?'#ff4521d0':'#ffd899ce');
   line(c,x,y+dy,X,Y+dy,d?'#ff4c27':'#fff2bf',.65+u)
  }
  for(let i=0;i<220;i++){
   const col=i%7,y=192+(i*83%160),x=[14,47,86,112,146,188,232][col]+5*sin(p*20+i*73);
   if(x>180&&y<325||x>145&&y<215)continue;
   const w=(1+sin(p*31+i*93))*4;
   line(c,x-w,y,x+w,y,'rgba(255,195,112,'+(.19+.16*cos(p*22+i))+')',.9)
  }
  for(let i=0;i<86;i++){
   const x=211+(i*113%400),y=146+(i*61%37);
   light(c,x,y,3,'rgba(255,205,118,'+unit(sin(i*67+p*13))*.75+')')
  }
  for(const [x,y] of [[349,15],[362,21],[541,81]])light(c,x,y,6,'rgba(255,54,32,'+unit(sin(p*19)) +')');
  const x=12+p*142,y=241+12*p;
  line(c,x-31,y+1,x,y,'#e3f5ff42',1);line(c,x-21,y-1,x,y,'#e3f5ff55',.8);light(c,x,y,5,'#fceabb');line(c,x-6,y,x+1,y,'#fff3d9',1.4)
 }
 function update(){
  frame=0;
  for(const shot of shots){
   const {host,plane,img,ctx,kind,blur}=shot,rect=host.getBoundingClientRect(),vh=innerHeight;
   if(!motion.matches&&(rect.bottom<0||rect.top>vh))continue;
   const w=host.clientWidth,h=host.clientHeight,r=img.naturalWidth/img.naturalHeight;
   const portrait=kind==='studio',last=host.parentElement.id==='connect',narrow=innerWidth<=950;
   const width=portrait&&!narrow?w*(innerWidth<=1260?.90:.78):Math.max(w,h*r),height=width/r;
   const left=portrait?(narrow?(innerWidth<=670?.65:.6):innerWidth<=1260?1.3:1):kind==='office'&&host.closest('#reflection')?.60:.5;
   const top=portrait&&innerWidth<=670?.12:portrait||last?.5:kind==='office'?0:.12;
   const layout=[w,h,width,height].join();
   if(shot.layout!==layout){
    Object.assign(plane.style,{width:width+'px',height:height+'px',left:(w-width)*left+'px',top:(h-height)*top+'px'});
    shot.layout=layout;shot.p=-1
   }
   const p=motion.matches?0:unit(portrait?-rect.top/h:last?1-rect.top/vh:(vh-rect.top)/(vh+h));
   if(shot.p===p)continue;
   shot.p=p;
   const f=ease(p);
   if(kind==='bank'||kind==='classroom'){
    const progress = ease(unit((vh * 0.88 - rect.top) / (vh * 0.68)));
    plane.style.transformOrigin = '63% 37%';
    plane.style.transform = motion.matches
      ? 'none'
      : `translate3d(${(0.5 - progress) * 3.4}%, ${(0.5 - progress) * 2.2}%, 0) scale(${1.045 + 0.11 * progress})`;
    continue;
   }
   plane.style.transformOrigin=portrait?'55% 28%':kind==='board'?'62% 32%':kind==='office'?'49% 14%':'55% 45%';
   plane.style.transform=motion.matches?'none':portrait?'translateY('+(.12*h*p)+'px) scale('+(1+.14*p)+')':last?'scale('+(1.18-.18*f)+')':'translateX('+((f-.5)*5)+'%) scale('+(kind==='office'?1.07+.12*f:1.19-.12*f)+')';
   if(blur)blur.style.opacity=.16+.82*unit(p*2);
   ctx.save();ctx.scale(ctx.canvas.width/630,ctx.canvas.height/(kind==='office'||kind==='board'?470:420));ctx.clearRect(0,0,630,470);
   if(!motion.matches)({studio,office,city,board})[kind]?.(ctx,p);
   ctx.restore()
  }
 }
 function setup(host,kind,file){
  const img=host.querySelector('img')||new Image();
  if(file){img.alt='';img.src='assets/'+file}
  function mount(){
   const plane=document.createElement('div'),canvas=document.createElement('canvas');plane.className='take';
   canvas.width=945;canvas.height=Math.round(945*img.naturalHeight/img.naturalWidth);
   canvas.setAttribute('aria-hidden','true');plane.append(img);
   let blur;
   if(kind==='studio'){blur=img.cloneNode();blur.className='focus';plane.append(blur)}
   plane.append(canvas);host.append(plane);host.classList.add('live');
   shots.push({host,plane,img,kind,blur,ctx:canvas.getContext('2d')});schedule()
  }
  if(img.complete&&img.naturalWidth)mount();else img.addEventListener('load',mount,{once:true})
 }
 setup(document.querySelector('#opening .photo'),'studio','charious-bio.jpeg');
 document.querySelectorAll('figure').forEach((a,i)=>setup(a,['bank','office','board','classroom'][i]));
 setup(document.querySelector('#connect .photo'),'city','chicago-night.jpg');
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);motion.addEventListener('change',schedule);
 new ResizeObserver(schedule).observe(document.body);
})();
