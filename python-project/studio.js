'use strict';
function sourceParts(){
  const parts=work.map(l=>draft(l));
  // Do not replace a student's parser with a model during assembly.
  if(rec(byId(19)).code==null)parts[18]=null;
  return parts;
}
function game(){
  const ready=work.filter(l=>passed(rec(l))).length;
  const version=sourceParts();
  const full=!!rec(byId(20)).code?.trim();
  const entry=full?'session()':'main()';
  const source=projectSource(version,'');
  const runnable=projectSource(version,entry);
  const available=work.slice(0,18).filter(l=>!rec(l).code);
  content.innerHTML=title('My game','Play a demonstration, run your own Python and download the program for a desktop IDE.')+
  `<div class="grid"><section class="panel">
    <div class="eyebrow">YOUR PROGRAM · ${ready} / 20 CHECKS PASSED</div>
    <h2>Five Rounds</h2>
    <p>${available.length?'Your file includes unfinished starters. Complete hours 1 to 18 for a single game.':'Your first 18 functions have saved drafts. Test how they work together.'} Hour 19 replaces the parser. Hour 20 adds replay.</p>
    <div class="row"><button id="play">Play my game</button><button id="integrate" class="secondary">Test together</button></div>
    <div class="row actions"><button id="download" class="secondary">Download my .py</button><button id="demo" class="link">Try a demonstration</button></div>
    <details><summary>Check each function</summary>${work.map(l=>`<p class="row between"><a href="${link(l,2)}">${pad(l.id)} · ${l.signature}</a>${badge(l)}</p>`).join('')}</details>
    <details><summary>View my assembled Python</summary>${codeHTML(runnable)}</details>
    <div class="tip"><strong>How the game runs</strong>Use the fictional accounts. Press Enter when asked to roll. The lab replays the same random sequence up to each prompt. A finished session saves scores in this browser. Demonstrations and automatic tests leave your file unchanged.</div>
    ${accounts}
  </section><div><section class="panel" id="terminal"><div class="eyebrow">PYTHON CONSOLE</div>
    <div id="screen"><h2>Ready to play</h2><p>To see how the finished game should work, choose Try a demonstration. It uses a separate program and a temporary file.</p></div></section>
    <section class="panel"><div class="row between"><h3>My scores.txt</h3><button class="link" id="saveFile">Download scores</button></div>
    <div id="scores"></div><small>The downloaded Python program uses a file on your computer. Keep it in the same working folder as the program.</small></section></div></div>
    <div id="integration">${data.integrated?report(data.integrated,byId(data.integrationHour)) : ''}</div>`;
  const scores=()=>{$('scores').innerHTML=data.history?codeHTML(data.history):'<p>No completed games saved yet.</p>'};
  scores();
  $('download').onclick=()=>download(runnable,'five_rounds.py','text/x-python;charset=utf-8');
  $('saveFile').onclick=()=>download(data.history,'scores.txt');
  const screen=$('screen');
  const integrate=$('integrate'),area=$('integration');
  integrate.onclick=async()=>{
    const l=byId(full?20:18);
    integrate.disabled=true;area.innerHTML=note('info','Playing scripted matches with your code…');
    try{
      const results=await markCode(l,source,true);
      if(!area.isConnected)return;
      data.integrated=results;data.integrationHour=l.id;save();
      area.innerHTML=report(results,l);
    }catch(e){area.innerHTML=note('bad',e.message)}
    finally{integrate.disabled=false;area.scrollIntoView({block:'start'})}
  };
  let sessionId=0;
  function start(demo){
    const token=++sessionId;
    const inputs=[],seed=1+Math.floor(Math.random()*10000000);
    const startFile=demo?'':data.history;
    const prog=demo?projectSource(work.map(l=>l.model),''):source;
    const label=demo?'Demonstration':'My game';
    const controls=`<div class="row between"><h2>${label}</h2><button class="link" id="stop">Stop game</button></div>`;
    $('terminal').scrollIntoView({block:'nearest'});
    async function advance(){
      screen.innerHTML=controls+'<p>Running Python…</p>';
      function stop(){sessionId++;screen.innerHTML='<p>Game stopped. The scores file has not changed.</p>'}
      $('stop').onclick=stop;
      try{
        const [res]=await runPython(prog,[{call:demo?'session()':entry,seed,inputs,file:startFile}]);
        if(!screen.isConnected||token!==sessionId)return;
        const log=`<pre class="console">${esc(res.log||'Five Rounds · '+label)}</pre>`;
        if(res.prompt!==null){
          screen.innerHTML=controls+log+`<form id="answer"><label>${esc(res.prompt)}<input id="entry" autocomplete="off" spellcheck="false" maxlength="90" type="${/pin/i.test(res.prompt)?'password':'text'}"></label><button type="submit">${/roll/i.test(res.prompt)?'Roll dice':'Enter'} →</button></form><small>Fictional codes · NOVA 0421 · PIP 2085 · JET 3150</small>`;
          $('stop').onclick=stop;
          $('answer').onsubmit=e=>{e.preventDefault();inputs.push($('entry').value);advance()};
          $('entry').focus({preventScroll:true});
        }else{
          if(!res.error&&!demo&&typeof res.file==='string'){data.history=res.file;save();scores()}
          screen.innerHTML=`<h2>${label}</h2>`+log+(res.error?note('bad',res.error):note('good',demo?'Demonstration finished. Your scores file is unchanged.':'Program finished. Check the output and scores file against the brief.'));
        }
        const terminal=screen.querySelector('.console');terminal.scrollTop=terminal.scrollHeight;
        screen.scrollIntoView({block:'nearest'});
      }catch(e){if(token===sessionId)screen.innerHTML=note('bad',e.message)}
    }
    advance();
  }
  $('demo').onclick=()=>start(true);
  $('play').onclick=()=>{
    if(!rec(byId(18)).code?.trim()){
      screen.innerHTML=note('info','Your main function has not been written yet. Start it in hour 18, or choose Try a demonstration to play the example now.')+'<a href="#hour/18/2">Open hour 18 →</a>';
      screen.scrollIntoView({block:'nearest'});
      return;
    }
    start(false);
  };
}
const categories=['Normal','Boundary','Invalid','Erroneous','Integration','Final'];
const noteFields=['Input or scenario','Expected result','Actual result','Change and re-test'];
function testDialog(id,position=-1){
  const modal=$('dialog'),item=data.journal[position];
  modal.innerHTML=`<form><h2>${item?'Edit':'Add'} a test record</h2>
  <label>Hour<select id="sessionNo">${work.map(l=>`<option ${l.id===id?'selected':''} value="${l.id}">${pad(l.id)} · ${l.title}</option>`).join('')}</select></label>
  <label>Test type<select id="kind">${categories.map(c=>`<option ${c===item?.kind?'selected':''}>${c}</option>`).join('')}</select></label>
  ${noteFields.map((f,i)=>`<label>${f}<textarea rows="2" maxlength="500" id="e${i}" ${i<2?'required':''}>${esc(item?.notes[i]||'')}</textarea></label>`).join('')}
  <div class="row"><button type="submit">Save record</button><button type="button" class="secondary" id="cancel">Cancel</button></div></form>`;
  modal.showModal();$('cancel').onclick=()=>modal.close();
  modal.querySelector('form').onsubmit=e=>{
    e.preventDefault();const row={id:+$('sessionNo').value,kind:$('kind').value,date:day(),notes:noteFields.map((_,i)=>$('e'+i).value)};
    if(item)data.journal[position]=row;else data.journal.push(row);save();modal.close();
    if(!active)portfolio();
    say('Test saved in your portfolio.');
  };
}
function recordTable(){
  return table(['Hour','Type',...noteFields],data.journal.map(j=>[pad(j.id)+' · '+j.date,j.kind,...j.notes]));
}
function support(r){return r.hint===3?'Solution viewed':r.hint?'Hint '+r.hint:'No hints'}
function portfolio(){
  content.innerHTML=title('My portfolio','Your project stays in this browser. Take a backup after each session, especially on a shared PC.')+overview()+
  `<section class="panel"><h2>Keep or move your work</h2><div class="row"><button id="backup">Export backup</button><button class="secondary" id="restore">Import backup</button>
  <button class="secondary" id="printAll">Print progress report</button><input type="file" accept=".json,application/json" hidden id="file"><button class="link" id="clear">Clear my lab data</button></div>
  <p class="muted">The JSON backup contains code, notes, test history and your fictional leaderboard. Import replaces this browser’s project. A Python download contains code only.</p><div id="restoreStatus" role="status"></div></section>
  <section class="panel"><div class="row between"><h2>Test plan and results</h2><div class="row"><button id="add">Add a test</button><button class="secondary" id="printLog">Print test log</button></div></div>
  <p>Plan the input and expected result first. Edit the row after your run to record what happened and how you improved the program.</p>
  ${data.journal.length?data.journal.map((j,i)=>`<details><summary>${pad(j.id)} · ${esc(j.kind)} · ${esc(j.notes[0].slice(0,78))}</summary>${noteFields.map((n,k)=>`<p><b>${n}</b> · ${esc(j.notes[k])||'Pending'}</p>`).join('')}<button class="secondary" data-edit="${i}">Edit test</button></details>`).join(''):'<p class="muted">No test records yet.</p>'}</section>
  <section class="panel"><h2>All 20 hours</h2><p class="muted">An hour is complete when the Do Now, prediction and code checks pass and all three written responses are recorded. This tracks activities, not elapsed time.</p>
  <div class="scroll"><table><thead><tr><th>Session</th><th>Status</th><th>Tests</th><th>Checks run</th><th>Support</th><th>Print</th></tr></thead><tbody>${work.map(l=>`<tr><td><a href="${link(l)}">${pad(l.id)} · ${l.title}</a></td><td>${badge(l)}</td><td>${summary(rec(l).tests)}</td><td>${rec(l).attempts||0}</td><td>${support(rec(l))}</td><td><button class="link" data-print="${l.id}">Evidence</button></td></tr>`).join('')}</tbody></table></div></section>`;
  $('add').onclick=()=>testDialog(data.last);
  document.querySelectorAll('[data-edit]').forEach(el=>el.onclick=()=>testDialog(data.journal[+el.dataset.edit].id,+el.dataset.edit));
  document.querySelectorAll('[data-print]').forEach(el=>el.onclick=()=>printDialog(byId(+el.dataset.print)));
  $('printAll').onclick=()=>printDialog();
  $('printLog').onclick=()=>printDialog(null,true);
  $('backup').onclick=()=>download(JSON.stringify({...data,app:'KNGS-Five-Rounds'}),'Python-Project-'+day().replaceAll('/','-')+'.json','application/json');
  $('restore').onclick=()=>$('file').click();
  $('file').onchange=async e=>{
    const file=e.target.files[0];e.target.value='';if(!file)return;
    try{
      if(file.size>5000000)throw Error();
      const restored=validate(JSON.parse(await file.text()));
      if(!confirm('Replace this browser’s Python project with the selected backup?'))return;
      localStorage.setItem(KEY,JSON.stringify(restored));data=restored;portfolio();say('Project restored.');
    }catch{$('restoreStatus').innerHTML=note('bad','Could not restore that backup. Check the file and available storage. Your project is unchanged.')}
  };
  $('clear').onclick=()=>{
    if(confirm('Clear the code, test log and scores from this browser? Save a backup first if you need them.')){
      data=empty();save();portfolio();
    }
  };
}
function validate(src){
  function check(v){if(!v)throw Error('Invalid project')}
  const length=(s,max=16000)=>typeof s==='string'&&s.length<=max;
  const num=(v,min,max)=>Number.isInteger(v)&&v>=min&&v<=max;
  check(src.app==='KNGS-Five-Rounds'&&src.version===1&&num(src.last,1,20)&&length(src.history,60000)&&src.records&&Array.isArray(src.journal));
  const d=empty();d.history=src.history;d.last=src.last;
  function validateTests(t,l){
    check(Array.isArray(t)&&t.length===l.tests.length);
    return t.map((row,i)=>{
      check(typeof row.pass==='boolean'&&['actual','problem','expected'].every(key=>length(row[key])));
      const {call,label,rolls,inputs}=l.tests[i];
      return {call,label,rolls,inputs,actual:row.actual,expected:row.expected,problem:row.problem,pass:row.pass};
    });
  }
  for(const l of work){
    const old=src.records[l.id];if(!old)continue;
    const r={visited:true};
    for(const key of ['date','code','plan','review','result','guess','firstFault']){
      if(old[key]!==undefined){check(length(old[key]));r[key]=old[key]}
    }
    check(num(old.step,1,3));r.step=old.step;
    if(num(old.choice,0,2))r.choice=old.choice;
    if(old.predicted!==undefined)r.predicted=(r.guess||'').trim()===l.prediction;
    if(num(old.hint,1,3))r.hint=old.hint;
    if(num(old.attempts,0,100000))r.attempts=old.attempts;
    if(old.tests){check(length(old.code));r.tests=validateTests(old.tests,l)}
    d.records[l.id]=r;
  }
  for(const j of src.journal){
    check(num(j.id,1,20)&&length(j.date,24)&&categories.includes(j.kind)&&Array.isArray(j.notes)&&j.notes.length===4&&j.notes.every(x=>length(x,500)));
    d.journal.push({id:j.id,date:j.date,kind:j.kind,notes:j.notes});
  }
  if(src.integrated){
    check([18,20].includes(src.integrationHour));d.integrationHour=src.integrationHour;
    d.integrated=validateTests(src.integrated,byId(d.integrationHour));
  }
  return d;
}

function teacher(){
  content.innerHTML=title('Teacher guide','20 × 60 minutes · GCSE Computer Science · Practical programming')+
  `<div class="grid"><section class="panel"><h2>Before the first lesson</h2><ol class="rules">
  <li>Open <a href="#brief">the brief</a> and ask students to predict the score for a double four followed by a five. The answer is 23.</li>
  <li>Use <a href="#game">My game → Try a demonstration</a> to show a full match. Use fictional codes only.</li>
  <li>Set the current hour using its Copy link button. The four blocks cover planning and sign-in, scoring, match logic and persistent results.</li>
  <li>Run the first example on a school device. The browser must support WebAssembly and workers. The interpreter is served from this site. Use a Python 3 IDE for downloaded work.</li>
  <li>Have students export a backup to their school storage every lesson. Work stays in the current browser profile. No teacher account or central collection is included.</li></ol>
  ${accounts}</section>
  <section class="panel"><h2>One hour at a time</h2>
  ${table(['Minutes','Student activity'],[['0 to 5','Do Now and retrieval'],['5 to 15','Predict, run and discuss the worked example'],['15 to 25','Design a solution and select inputs'],['25 to 50','Write, test and improve the function'],['50 to 55','Record evidence and a re-test'],['55 to 60','Exit ticket and backup']])}
  <h3>Support and challenge</h3><p>Model the input and return value first. Pair a driver with a navigator and swap after the first test. The hints move from a prompt to pseudocode and then a worked solution. The portfolio records support used.</p>
  <p>For early finishers, use the stretch task or ask them to explain an alternative implementation and invent a test the supplied checks could miss.</p></section></div>
  <section class="panel"><h2>Review points</h2>
  ${table(['After','Ask to see','Look for'],[
    ['Hour 5','Structure chart, data dictionary and player register tests','Two distinct aliases and matching PINs. Explain why a PIN is text.'],
    ['Hour 10','Trace of a double and a loss near zero','Bonus used once. Reports use the previous score.'],
    ['Hour 15','Five-round trace and the file after a tied match','No tie-break points added. The file retains earlier records.'],
    ['Hour 18','First combined test in My game','An ordinary win, a repeated draw and a rejected login.'],
    ['Hour 19','A failed test before refining the parser and a successful re-test','Valid records survive. Damaged lines are ignored.'],
    ['Hour 20','Python file, test log, progress report and evaluation','Run in a desktop IDE, verify replay, restart and check the file.']
  ])}
  <p>Each check runs Python with test data. During an individual hour the lab supplies earlier functions and can replace roll() with a fixed sequence. Test together uses the student’s assembled code with scripted dice. Play my game exercises their own random number generator. The marker checks outcomes and agreed formats. Read the code to assess algorithm choice, readability and independence.</p>
  <p>Written notes count towards completion once entered. Check their quality separately. This is formative practice with visible solutions. Browser records can be edited and are unsuitable as a secure assessment or attendance log.</p></section>
  <section class="panel"><div class="row between"><h2>Scheme of work</h2><button id="scheme" class="secondary">Print teaching plan</button></div>
  <div class="scroll"><table><thead><tr><th>Hour</th><th>J277 links</th><th>Outcome and discussion</th></tr></thead><tbody>${work.map(l=>`<tr><td><a href="${link(l,1)}">${pad(l.id)} · ${l.title}</a></td><td>${l.spec}</td><td><code>${esc(l.signature)}</code><br>${esc(l.exit)}</td></tr>`).join('')}</tbody></table></div></section>
  <section class="panel"><h2>OCR context</h2><p>This scheme adapts the former two-player dice task for J277. The 20-hour timetable is a teaching choice. J277 requires the opportunity to design, write, test and refine programs. The skills are assessed in the written examinations, particularly Component 02 Section B. The centre is responsible for its Practical Programming Statement.</p>
  <p>The project practises selected topics from 2.1, 2.2, 2.3, 2.4 and 2.5. It is one part of the GCSE course. Follow up with separate work on other specification topics such as SQL and the remaining standard algorithms.</p>
  <div class="row"><a href="https://www.ocr.org.uk/Images/558027-specification-gcse-computer-science-j277.pdf" target="_blank" rel="noopener">J277 specification</a><a href="https://www.ocr.org.uk/administration/general-qualifications/assessment/computer-science-programming-skills/" target="_blank" rel="noopener">Practical programming guidance</a><a href="https://www.ocr.org.uk/Images/503195-programming-project-tasks-june-2019-and-june-2020.pdf#page=4" target="_blank" rel="noopener">Original J276 task 2</a></div></section>`;
  $('scheme').onclick=()=>{paper(null,'teacher');window.print()};
}
function printDialog(l,log=false){
  const d=$('dialog');
  d.innerHTML=`<form><h2>Print ${l?'session evidence':log?'test log':'progress report'}</h2><p>These optional details only appear on the printout.</p><label>Name<input id="student" autocomplete="off" maxlength="48"></label>
    <label>Class<input id="group" autocomplete="off" maxlength="15"></label>
    <div class="row"><button type="submit">Print / Save PDF</button><button type="button" id="cancel" class="secondary">Cancel</button></div></form>`;
  d.showModal();$('cancel').onclick=()=>d.close();
  d.querySelector('form').onsubmit=e=>{e.preventDefault();paper(l,log?'log':'summary',$('student').value,$('group').value);d.close();d.innerHTML='';window.print()};
}
function paper(l,mode='summary',student='',group=''){
  const stamp=`<div class="stampRow"><div><h2>Next steps</h2></div><aside>Teacher Seen</aside></div>`;
  const head=`<div class="eyebrow">KNGS COMPUTER SCIENCE · PYTHON PROJECT LAB · OCR J277</div>`;
  if(mode==='teacher'){
    $('paper').innerHTML=blocks.map(([title,description],i)=>`<section class="planPage">${head}<h1>${pad(i+1)} · ${title}</h1><p>${description}</p>
      <p class="identity">60 minutes · Recall 5 · Example 10 · Design 10 · Code 25 · Test 5 · Review 5</p>
      ${work.slice(i*5,i*5+5).map(x=>`<article><h2>Hour ${x.id} · ${x.title} · ${x.spec}</h2><p><strong>Build</strong> · ${esc(x.goal)}</p><p><strong>Test</strong> · ${esc(x.trial)}</p><p><strong>Discuss</strong> · ${esc(x.exit)}</p></article>`).join('')}</section>`).join('');return;
  }
  const r=l?rec(l):null;
  let body=`${head}<h1>${l?'Hour '+pad(l.id)+' · '+l.title:mode==='log'?'Test plan and results':'Five Rounds · Progress report'}</h1>
    <p class="identity">Name &nbsp; ${esc(student)||'_________________________'} &nbsp; Class &nbsp; ${esc(group)||'__________'} &nbsp; Printed ${day()}</p>`;
  if(l){
    const failures=r.tests?.filter(t=>!t.pass)||[];
    const notes=(t,v)=>`<h2>${t}</h2><p class="writing">${esc(v||'')}</p>`;
    body+=`<p>J277 ${l.spec} &nbsp; · &nbsp; ${names[status(l)]} &nbsp; · &nbsp; ${support(r)} &nbsp; · &nbsp; Checks run ${r.attempts||0}</p>
      <p>Do Now · ${r.choice===undefined?'Pending':r.choice===l.quiz[2]?'Correct':'Retry'} &nbsp; | &nbsp; Prediction · ${r.predicted===undefined?'Pending':r.predicted?'Correct':'Retry'}</p>
      <p>${esc(l.goal)}</p>${notes('Design',r.plan)}<h2>Python code</h2><pre>${esc(draft(l))}</pre>
      <h2>Tests · ${summary(r.tests)}</h2><p>${r.tests?r.tests.map(t=>(t.pass?'✓ ':'× ')+esc(t.label)).join(' · '):'No results for the current version.'}</p>
      <p><strong>WWW</strong> · ${r.tests?.some(t=>t.pass)?'Passed '+esc(r.tests.filter(t=>t.pass).slice(0,3).map(t=>t.label).join(', ')):'Record a passing test.'}</p>
      <p><strong>HTI</strong> · ${esc(failures.length?failures[0].label+'. '+l.hint:passed(r)?l.stretch:l.hint)}</p>
      ${notes('Testing and refinement',r.result)}${notes('Exit ticket',r.review)}`;
  }else if(mode==='log'){
    body+=data.journal.length?recordTable():'<p>No test records added.</p>';
  }else{
    body+=`<p>${work.filter(complete).length} of 20 sessions complete · ${work.filter(x=>passed(rec(x))).length} practical tasks passed · ${data.journal.length} test records</p>`+
    table(['Session','Status','Tests','Support','Recorded'],work.map(x=>[pad(x.id)+' · '+x.title,names[status(x)],summary(rec(x).tests),support(rec(x)),rec(x).date||'']))+
    '<h2>Combined tests</h2><p>'+summary(data.integrated)+(data.integrated?' · '+(data.integrationHour===20?'Session with replay':'Single game'):'')+'</p><p>Completion records activities. Written responses and the final program need teacher review.</p>';
  }
  $('paper').innerHTML=body+stamp;
}
addEventListener('beforeprint',()=>{if(!$('paper').innerHTML)paper(active,location.hash==='#teacher'?'teacher':'summary')});
addEventListener('afterprint',()=>{$('paper').innerHTML=''});

