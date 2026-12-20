(()=>{
 const nav=document.querySelector('#sidebar'),main=document.querySelector('#main'),toggle=document.querySelector('#clio-menu'),close=document.querySelector('#clio-close');
 const mobile={get matches(){return document.body.clientWidth<=1049}};
 window.addEventListener('message',event=>{
   if(event.source!==parent||event.data?.type!=='clio-size')return;
   const {width,height}=event.data;
   if(width>0&&height>0){
     document.body.style.setProperty('--frame-w',width+'px');
     document.body.style.setProperty('--frame-h',height+'px');
   }
 });
 function menu(open){
   nav.classList.toggle('mobile-open',open);
   main.inert=open;
   toggle.setAttribute('aria-expanded',open);
   if(mobile.matches)(open?close:toggle).focus();
 }
 toggle.onclick=()=>menu(true);
 close.onclick=()=>menu(false);
 nav.addEventListener('click',e=>{if(mobile.matches&&e.target.closest('.nav-i'))menu(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&main.inert)menu(false)});
 new ResizeObserver(()=>{if(!mobile.matches&&main.inert)menu(false)}).observe(document.body);
 document.querySelectorAll('#content table').forEach(table=>{
   const titles=Array.from(table.tHead.rows[table.tHead.rows.length-1].cells,c=>c.textContent.trim());
   if(table.id==='map-table'){
     let i=0;
     for(const group of table.tHead.rows[0].querySelectorAll('.grp')){
       for(let j=0;j<group.colSpan;j++,i++)titles[i]=group.textContent.split(' ')[0]+' '+titles[i];
     }
     titles.unshift('Course');
   }
   function label(){
     for(const row of table.tBodies[0].rows){
       Array.from(row.cells).forEach((cell,i)=>{
         if(!i||!titles[i])return;
         cell.dataset.label=titles[i];
         if(cell.classList.contains('gap')&&cell.hasAttribute('onclick')){
           cell.tabIndex=0;cell.setAttribute('role','button');cell.setAttribute('aria-label',titles[i]+' gap');
           cell.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();cell.click()}};
         }
       });
     }
   }
   label();
   new MutationObserver(label).observe(table.tBodies[0],{childList:true});
 });
})();
