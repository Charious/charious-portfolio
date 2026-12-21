(()=>{
const projects={
 honeywell:true,
 statefarm:['State Farm','Insurance account and policy workflows','assets/ux-state-farm.jpg','State Farm agent-change request wireframes shown on mobile and desktop','insurance','How can customers move through insurance tasks with less friction?','The source case describes interviews, information architecture work, and wireframes to simplify login and registration while improving accessibility and consistency. The image shows a related agent-change request across mobile and desktop.','11% increase in task completion efficiency','Compare layouts','The same request details are arranged for a narrow mobile screen and a wider desktop screen.','28% 42%','Check request details','The wireframes group status, customer information, and policy details for review.','67% 62%'],

 gallagher:['Arthur J. Gallagher','Insurance self-service UX','assets/ux-gallagher.png','Gallagher search interface concept showing results, filters, and image previews','insurance','How can small-business clients update policies faster?','The source case describes usability testing, reorganized navigation, a role-based dashboard, and a simpler policy editing flow. It reports 40% faster policy updates and a 24% higher satisfaction score. The image shows a separate Gallagher search concept.','50% increase in self-service usage','Scan results','The search concept separates top results and related information so users can scan before opening a result.','50% 45%','Review filters','Category tabs and preview cards offer ways to narrow and inspect the content.','67% 22%'],

 schwab:['Charles Schwab','Financial onboarding and account experience','assets/ux-schwab.jpg','Annotated Charles Schwab equity-award details table design','financial','How can account setup feel simpler on mobile?','I mapped account-opening journeys, removed unnecessary steps, improved form logic, and added guided help for mobile users. The source case also reports a 22-point improvement in new-user NPS and 33% fewer onboarding inquiries. The image documents a separate equity-award table design.','37% increase in mobile account completions','Review the table','The design notes show how account values, awards, and detail links are organized for scanning.','58% 56%','Inspect the details','Annotations explain the table columns, calculator access, and overflow behavior.','72% 67%'],

 bosch:['Bosch Software Innovations','IoT security','assets/ux-bosch.jpg','FivePoint video archive with an incident list, video and incident details','technology','What happened when the alert came in?','Security teams needed to connect devices and make sense of incident footage. I redesigned setup as a guided sequence and added contextual help to the live data views.','44% fewer support requests during setup','Find an incident','The archive pairs each alert time with a video thumbnail. Reviewers can scan incidents while keeping the selected footage in view.','9% 27%','Check context','Below the recording, the time, location and incident summary give reviewers a way to check the details against the footage.','75% 82%'],
 aon:['Aon Hewitt','Benefits enrollment','assets/ux-aon.jpg','Tablet showing benefit choices and costs side by side','insurance','Which plan fits my budget?','Employees had to compare benefits and costs in a desktop-only enrollment flow. I redesigned the steps for smaller screens and brought plan comparisons into the decision.','23% increase in enrollment completion','Compare plans','A common layout for each plan makes it easier to compare the same costs across options.','64% 42%','Review options','Separating the list of benefits from plan details keeps the current decision in context.','38% 31%'],
 treasury:['GTreasury','Treasury operations','assets/ux-treasury.png','GTreasury bank account selection screen with column filters','financial','How do I find the right account?','New users struggled to navigate cross-border transactions and reporting. I led a UX audit, mapped simpler workflows and organized navigation around treasury tasks.','11% gain in task completion efficiency','Find an account','The account screen puts filters directly below column labels so finance teams can narrow a long list by ID or name.','35% 42%','Choose a task','The navigation groups work by activity, including payments, accounting and reporting.','31% 4%'],
 ibm:['IBM','Enterprise modernization','assets/ux-ibm.jpg','Grayscale IBM dashboard wireframe showing progress and task groups','technology','Where do I pick up my work?','Inconsistent tools pushed teams toward workarounds. I led a cross-functional redesign to consolidate features, standardize patterns and improve data entry with validation and defaults.','47% reduction in task errors','See progress','The wireframe puts completed and remaining work above the task list so a returning user can get oriented first.','64% 19%','Inspect tasks','The grouped task list separates completed items from everything else. The placeholder text keeps this review focused on structure.','49% 57%']
};
const q=s=>document.querySelector('#ux '+s);
const links=[...document.querySelectorAll('#ux .ux-choices a[href^="#ux-"]')];
const controls=[...document.querySelectorAll('#ux .ux-tools button')];
let current;
function focusView(n){
 controls.forEach((b,i)=>b.setAttribute('aria-pressed',i===n));
 const img=q('.ux-art img');
 img.style.transformOrigin=n?current[n===1?10:13]:'center';
 img.style.transform=n?'scale(1.85)':'scale(1)';
 q('.ux-note').textContent=n?current[n===1?9:12]:current[3]+'.';
}
function show(id){
 current=projects[id]||projects.aon;
 links.forEach(a=>a.setAttribute('aria-current',a.hash==='#ux-'+id));
 q('.ux-grid').hidden=id==='honeywell';
 q('#hw').hidden=id!=='honeywell';
 if(id==='honeywell')return;
 q('.ux-field').textContent=current[0]+' / '+current[1];
 q('h3').textContent=current[5];q('.ux-copy').textContent=current[6];
 q('.ux-result').textContent=current[7];q('.ux-source').href='https://www.charious.design/'+current[4];
 const img=q('.ux-art img');img.src=current[2];img.alt=current[3];
 controls[1].textContent=current[8];controls[2].textContent=current[11];
 focusView(0);
}
controls.forEach((b,i)=>b.onclick=()=>focusView(i));
function route(){
 const id=location.hash.slice(4);
 if(Object.hasOwn(projects,id)){show(id);document.querySelector('#ux').scrollIntoView()}
 else if(!current)show('aon')
}
links.forEach(a=>{a.onclick=e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();history.replaceState(null,'',a.hash);show(a.hash.slice(4))}});
addEventListener('hashchange',route);route();
})();
(()=>{
const lab=document.querySelector('#hw');
const people=[...lab.querySelectorAll('.hw-people button')];
const phases=['Kickoff','Concept','Testing','Design','Production'];
const profiles=[
 {name:'Kim',file:'jr',goal:'Kim joins projects already in motion. She needs a roadmap that shows what changed and where to start.',steps:[
 ['High','Communicate technical needs','Kim joins meetings without a current roadmap. She needs to see how far each part of the project has progressed.'],
 ['Medium','Analyze gaps and develop the concept','The team changes the design, but there’s no consistent way to tell Kim what changed.'],
 ['Low','Discuss test results','Kim needs the results sooner so she can factor them into production decisions.'],
 ['Medium','Review production design','Kim needs one place to find production files instead of tracking them down across teams.'],
 ['Medium','Discuss manufacturing issues','Kim has to contact Honeywell directly to find out how close the project is to completion and what’s blocking it.']]},
 {name:'Shane',file:'sr',goal:'Shane wants input earlier. He needs to spot production risks before they disrupt the team’s timeline and budget.',steps:[
 ['High','Set expectations in meetings','Shane needs more realistic timelines when the team agrees on technical requirements.'],
 ['Medium','Review the concept','Shane needs advance notice when specifications change so he can adjust the work.'],
 ['High','Coordinate testing','Shane needs a reliable way to communicate both the test schedule and the results.'],
 ['High','Confirm the design freeze','Shane needs clarity on which design decisions are final before production moves forward.'],
 ['Medium','Resolve manufacturing issues','Shane learns about critical changes late in prototyping, leaving the team less time to respond.']]}
];
let person=0,phase=0;
const buttons=phases.map((title,i)=>{
 const b=document.createElement('button');
 b.innerHTML='<span>0'+(i+1)+'</span>'+title;
 b.onclick=()=>{phase=i;render()};
 lab.querySelector('.hw-phases').append(b);return b
});
function render(){
 const profile=profiles[person], [level,action,issue]=profile.steps[phase];
 people.forEach((b,i)=>b.setAttribute('aria-pressed',person===i));
 buttons.forEach((b,i)=>{b.setAttribute('aria-pressed',phase===i);b.setAttribute('aria-label','Phase '+(i+1)+', '+phases[i]+', '+profile.steps[i][0]+' friction')});
 lab.querySelector('#hw-goal').textContent=profile.goal;
 lab.querySelector('.hw-detail').innerHTML='<small>'+profile.name+' · Phase '+(phase+1)+' / 5 · '+level+' friction</small><strong>'+action+'</strong><p>'+issue+'</p>';
 const a=lab.querySelector('#hw-map');
 a.href='assets/hw-'+profile.file+'.jpg';a.textContent='Open '+profile.name+'’s original journey map ↗';
}
people.forEach((b,i)=>b.onclick=()=>{person=i;render()});render()
})();

(() => {
  const notice = document.getElementById('ux-departure');
  const description = document.getElementById('ux-departure-note');
  const continueLink = document.getElementById('ux-departure-link');
  const title = notice.querySelector('h2');
  const stay = notice.querySelector('button');
  const uxTitle = title.textContent;
  let activeLink;

  continueLink.addEventListener('click', () => {
    if (continueLink.target === '_blank') notice.close();
  });

  document.querySelectorAll('.ux-source, .ux-all, [data-booking]').forEach(source => {
    source.addEventListener('click', event => {
      if (!source.href || typeof notice.showModal !== 'function') return;
      event.preventDefault();
      const isCaseStudy = source.classList.contains('ux-source');
      const booking = source.hasAttribute('data-booking');
      title.textContent = booking ? 'Continue to Calendly?' : uxTitle;
      stay.textContent = booking ? 'Back to portfolio' : 'Stay here';
      continueLink.target = source.target;
      continueLink.rel = source.rel;
      description.textContent = booking
        ? 'Calendly will open in a new tab so you can choose a time for a 15-minute Google Meet. After you book, that tab will return to cmclaurinarchitect.com automatically.'
        : isCaseStudy
        ? 'The original case study is on my separate UX portfolio. Continuing will take you away from this site.'
        : 'Continuing will take you to my separate UX portfolio on charious.design.';
      continueLink.textContent = booking ? 'Continue to Calendly ↗' : isCaseStudy ? 'Continue to case study ↗' : 'Continue to charious.design ↗';
      continueLink.href = source.href;
      activeLink = source;
      notice.showModal();
    });
  });

  notice.addEventListener('close', () => activeLink?.focus({preventScroll: true}));
})();
