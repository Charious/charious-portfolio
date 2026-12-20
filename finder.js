(()=>{
 const studies=[
 ['atlas','Atlas','Explore a staffing conflict six weeks ahead','Prototype'],
 ['el-portal','EL Portal','How four roles coordinate a clinical placement','Deployed'],
 ['it-intelligence','IT Intelligence','How 40 proposed agent roles share work and approvals','Proposal'],
 ['clio','Clio','How a course change affects curriculum coverage','Prototype'],
 ['intake-agent','Intake Agent','How AI flags gaps before a person routes a request','Design'],
 ['ai-video','AI Video Grader','When learners mistook practice feedback for a grade','Research'],
 ['aon','Aon Hewitt','Comparing benefit plans on a tablet','UX Work'],
 ['treasury','GTreasury','Finding accounts in a complex treasury system','UX Work'],
 ['bosch','Bosch','Connecting security alerts with incident footage','UX Work'],
 ['honeywell','Honeywell','Comparing junior and senior engineers’ journeys','UX Work'],
 ['ibm','IBM','Turning a legacy tool into a consistent workflow','UX Work']
 ];
 const paths=[
 ['All work','I’d start with Atlas for a quick demo, or EL Portal to see what I shipped.',[0,1,6,7,10,8,9,2,3,4,5]],
 ['UX Work','Try Bosch for incident review or Honeywell for onboarding research. Aon Hewitt, GTreasury and IBM show how I simplify complex decisions.',[6,7,10,8,9]],
 ['Product leadership','Start with EL Portal. I owned the roadmap for a live product. Clio shows how I prepared a different project for engineering.',[1,3,0]],
 ['AI architecture','I’d start with IT Intelligence for the system design, then follow one request in Intake Agent to see where a person takes over.',[2,4,0]],
 ['UX research','Start with Honeywell to compare two engineers at the same project phase. Then see how learner feedback shaped AI Video Grader.',[9,5,1]]
 ];
 const d=document.createElement('dialog');
 d.id='work-finder';d.setAttribute('aria-labelledby','wf-title');
 d.innerHTML='<div class="wf-head"><div><div class="wf-eyebrow">Charious McLaurin　 /　 Work guide</div><h2 id="wf-title">What would you like to see?</h2></div><button class="wf-close" autofocus aria-label="Close case study guide">×</button></div><div class="wf-options" role="group" aria-label="Choose an interest"></div><div aria-live="polite" class="wf-advice"></div><div class="wf-list"></div>';
 document.body.append(d);
 const q=s=>d.querySelector(s);
 function choose(n){
  const [,text,order]=paths[n];
  [...q('.wf-options').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===n));
  q('.wf-advice').textContent=text;
  q('.wf-list').innerHTML=order.map(i=>{
   const [id,title,desc,status]=studies[i];
   const href=i>=6?'./#ux-'+id:id+'.html';
   const here=location.pathname.endsWith('/'+id+'.html');
   return '<a href="'+href+'"'+(here?' aria-current="page"':'')+'><div><strong>'+title+'</strong><span>'+(here?'Viewing now':status)+'</span><div>'+desc+'</div></div><b aria-hidden="true">→</b></a>';
  }).join('');
 }
 paths.forEach(([title],i)=>{const b=document.createElement('button');b.textContent=title;b.onclick=()=>choose(i);q('.wf-options').append(b)});
 document.querySelectorAll('.find-work').forEach(b=>b.onclick=()=>{choose(0);d.showModal();d.scrollTop=0});
 q('.wf-close').onclick=()=>d.close();
 d.onclick=e=>{if(e.target.closest('a'))d.close();else if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}};
})();
