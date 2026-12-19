(() => {
  // These are local illustrations. The original prototype runs separately in its sandbox.
  const guides = {
    atlas: ['Atlas', 'Capacity planning', [
      ['Find the bottleneck', 'Demand exceeds the engineering team’s capacity in week six.', 'Week 6', '128%', 'Engineering demand', 'Test a delay'],
      ['Move one project', 'Defer Agentic Workflows while keeping Atlas Redesign on schedule.', 'Start date', '+4 weeks', 'Revised delivery · Q4', 'Compare peaks'],
      ['Review the trade-off', 'The team stays within capacity, but AI delivery moves into Q4. The source plan stays unchanged.', 'Peak demand', '96%', 'Previously 128% · Capacity 100%']
    ]],
    el: ['EL Portal', 'Clinical placements', [
      ['Review Maya’s rotation', 'Willow Creek Clinic can no longer host Maya on Tuesday. The learner checks her schedule and site tasks.', 'Learner · Maya Chen', 'May 11', 'Canceled · May 13 proposed', 'Review roster'],
      ['Check the group plan', 'Jordan sees the affected learner on the assigned roster and flags the missed clinical skills practice.', 'Faculty · Jordan Lee', '1 learner', 'Tuesday’s clinical skills practice', 'Check capacity'],
      ['Find an opening', 'The administrator reviews the report. The Specialist checks the clinic and rotation limits for Thursday.', 'Thursday · May 13', '7 of 8', 'One place available', 'Show the handoff'],
      ['Confirm the placement', 'In this example Maya meets the site requirements. The coordinator assigns the open place and Maya sees her new date.', 'Updated schedule', 'May 13', 'Assigned · 8 of 8 places filled']
    ]],
    clio: ['Clio', 'Curriculum mapping', [
      ['Trace a coverage gap', 'A course revision removes a learning activity. Which competency loses supporting evidence?', 'Curriculum map', '1 gap', 'Medication safety · Evidence missing', 'Inspect the mapping'],
      ['Review a suggested match', 'AI suggests a related simulation. The course designer checks whether it actually assesses the competency.', 'Suggested activity', 'Simulation', 'Medication checks · Review required', 'Prepare a revision'],
      ['Keep approval independent', 'A reviewer compares the proposed mapping with the assessment criteria. The approved curriculum stays unchanged during review.', 'Revision status', 'In review', 'Pending independent review']
    ]],
    video: ['AI Video Grader', 'Practice feedback', [
      ['Review a practice attempt', 'A learner rehearses a clinical explanation. Practice feedback must be easy to distinguish from a faculty grade.', 'Practice session', 'Attempt 1', 'Illustration only · No recording', 'See sample feedback'],
      ['Give a useful next step', 'The sample feedback prompts the learner to explain the next step more clearly and check for understanding.', 'Practice feedback', 'Try again', 'Coaching only · No grade', 'Review the boundary'],
      ['Keep assessment with faculty', 'The learner can use the guidance to practice. Faculty retain responsibility for formal assessment.', 'Faculty assessment', 'Ungraded', 'Full demo opens the related tutoring prototype']
    ]]
  };
  const [name,topic,steps] = guides[document.body.dataset.guide];
  const mobile = matchMedia('(max-width: 1099px)');
  const guide = document.getElementById('guide');
  const mode = document.getElementById('mode');
  const full = document.querySelector('main');
  const header = document.querySelector('header');
  const preview = new URLSearchParams(location.search).get('guide') === '1';
  let index = 0;
  guide.innerHTML = '<div class="guide-label">Guided preview · Sample data</div><h1></h1><div class="progress" aria-hidden="true"></div><div aria-live="polite" aria-atomic="true"><div class="step"></div><h2></h2><p class="context"></p><div class="sample"><span></span><strong></strong><small></small></div></div><div class="controls"><button class="previous">Back</button><button class="next"></button></div><button class="open-full">Open full prototype</button><p class="note">The original desktop demo opens here. Swipe sideways to explore it.</p>';
  const visuals = {
    atlas: [[84,89,96,106,118,128,92,76],[84,89,96,106,118,128,92,76],[84,89,96,90,94,96,92,76]],
    el: [[1,0],[1,0],[1,1,1,1,1,1,1,0],[1,1,1,1,1,1,1,1]],
    clio: [['Course','Gap','Review'],['Course','Match','Review'],['Course','Match','Review']],
    video: [['Practice','Feedback','Faculty'],['Practice','Feedback','Faculty'],['Practice','Feedback','Faculty']]
  };
  const graphic=document.createElement('div');
  graphic.setAttribute('aria-hidden','true');
  graphic.className='visual '+document.body.dataset.guide;
  guide.querySelector('.sample').append(graphic);
  const find = selector => guide.querySelector(selector);
  find('h1').textContent = name;
  function render() {
    const [title,description,label,value,note,next] = steps[index];
    find('.progress').innerHTML = steps.map((_,i)=>'<i class="'+(i<=index?'on':'')+'"></i>').join('');
    find('.step').textContent = topic+' · '+(index+1)+' of '+steps.length;
    find('h2').textContent = title;
    find('.context').textContent = description;
    find('.sample span').textContent = label;
    find('.sample strong').textContent = value;
    find('.sample small').textContent = note;
    const key=document.body.dataset.guide;
    graphic.replaceChildren(...visuals[key][index].map((v,i)=>{
      const item=document.createElement('span');
      if(key==='atlas'){
        item.style.height=(v/1.4)+'%';
        item.className=v>100?'over':'filled';
      }else if(key==='el'){
        item.className=v?'filled':'';
        if(index<2)item.textContent=i?'May 13':'May 11';
      }else{
        item.textContent=v;
        item.className=i===index?'selected':'';
      }
      return item;
    }));
    find('.previous').disabled = index===0;
    find('.next').textContent = next || 'Start over';
  }
  function display(showGuide,focus=false) {
    guide.hidden = !showGuide;
    full.hidden = showGuide;
    mode.hidden = showGuide || !(mobile.matches || preview);
    header.classList.toggle('compact',mobile.matches);
    if (focus) {
      window.scrollTo(0,0);
      (showGuide ? find('.next') : mode).focus({preventScroll:true});
    }
  }
  find('.previous').onclick = () => {index--;render()};
  find('.next').onclick = () => {index=(index+1)%steps.length;render()};
  find('.open-full').onclick = () => display(false,true);
  mode.onclick = () => display(true,true);
  mobile.addEventListener('change',()=>display(mobile.matches || preview));
  render();
  display(mobile.matches || preview);
})();
