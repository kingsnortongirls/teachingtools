'use strict';
function title(heading,description) {
  return `<div class="heading"><div class="eyebrow">JAVASCRIPT LAB &nbsp; / &nbsp; H446</div><h1>${heading}</h1><p>${description}</p></div>`;
}
function reference(){
  main.innerHTML=title('Syntax reference','Compare Python, OCR pseudocode and JavaScript. Search for a topic, operator or method.')+`<div class="row between heading"><input type="search" id="refSearch" placeholder="Try MOD, substring, arrays or return" aria-label="Find syntax"><a href="${lessonURL(lessons[db.last-1],record(lessons[db.last-1]).stage||0)}">Back to lesson ${pad(db.last)} →</a></div><div id="refs" class="grid"></div>`;
  const show=()=>{
    const q=$('refSearch').value.toLowerCase().trim();
    $('refs').innerHTML=lessons.filter(l=>[l.title,...l.terms.flat(),l.theory.join(' '),l.code,...l.bridge].join(' ').toLowerCase().includes(q)).map(l=>
      `<section class="panel"><h2><a href="${lessonURL(l)}">${pad(l.id)} · ${l.title}</a></h2>${bridge(l)}<p class="muted">${esc(l.pitfall)}</p><details><summary>See the JavaScript example</summary>${listing(l.code)}</details></section>`).join('')||'<p>No matches. Try a shorter term.</p>';
  };
  $('refSearch').oninput=show;show();
}
function tracing(){
  main.innerHTML=title('Trace table trainer','Complete one row after each pass through the loop. Use the current values after the body has run and before the next counter update.')+
  `<div class="row heading"><label for="kind">Algorithm</label><select id="kind"><option>Running total</option><option>Condition-controlled loop</option><option>Counting matches</option><option>Maximum search</option></select><button id="newTrace" class="secondary">New example</button></div><div id="exercise" class="grid"></div>`;
  function generate(){
    const k=$('kind').selectedIndex, start=randomInt(1,5),step=randomInt(2,6);
    const a=Array.from({length:5},()=>randomInt(0,15));
    let code,cols,rows=[],explain;
    if(k===0){
      code=`let total = ${start};\nfor (let i = 1; i <= 5; i++) {\n  total += i * ${step};\n}`;
      cols=['i','total'];let t=start;
      for(let i=1;i<=5;i++)rows.push([i,t+=i*step]);
      explain='Multiply the current counter by '+step+' and add the product to the previous total.';
    }else if(k===1){
      const end=start+step*4+randomInt(0,step-1);
      code=`let n = ${start};\nlet passes = 0;\nwhile (n < ${end}) {\n  n += ${step};\n  passes++;\n}`;
      cols=['n','passes'];let n=start,passes=0;
      while(n<end)rows.push([n+=step,++passes]);
      explain='Add '+step+' to n before recording the row. Stop once n reaches or exceeds '+end+'.';
    }else{
      const threshold=step+3;
      const update=k===2?`if (a[i] >= ${threshold}) count++;`:'if (a[i] > best) best = a[i];';
      code=`const a = [${a.join(', ')}];\nlet ${k===2?'count = 0':'best = a[0]'};\nfor (let i = ${k===2?0:1}; i < a.length; i++) {\n  ${update}\n}`;
      cols=['i','a[i]',k===2?'count':'best'];
      let count=0,best=a[0];
      for(let i=k===2?0:1;i<a.length;i++){
        if(a[i]>=threshold)count++;
        best=Math.max(best,a[i]);rows.push([i,a[i],k===2?count:best]);
      }
      explain=k===2?'Only increase count when the current item reaches '+threshold+'.':'The first value is already stored. Begin comparisons at index 1.';
    }
    $('exercise').innerHTML=`<section class="panel"><h2>Trace this program</h2>${listing(code)}<details><summary>Hint</summary>${esc(explain)}</details></section>
    <section class="panel"><h2>Your trace</h2><div class="scroll"><table><tr><th>Pass</th>${cols.map(c=>'<th>'+c+'</th>').join('')}</tr>${rows.map((row,i)=>'<tr><td>'+(i+1)+'</td>'+row.map((_,j)=>`<td><input aria-label="Pass ${i+1} ${cols[j]}" inputmode="numeric"></td>`).join('')+'</tr>').join('')}</table></div>
    <button id="checkTrace">Mark my trace</button><div id="traceResult" role="status"></div></section>`;
    $('checkTrace').onclick=()=>{
      const values=rows.flat();let score=0;
      $('exercise').querySelectorAll('input').forEach((el,i)=>{
        const ok=el.value.trim()!==''&&Number(el.value)===values[i];if(ok)score++;
        el.setAttribute('aria-invalid',String(!ok));
      });
      $('traceResult').innerHTML=feedback(score===values.length,score+' / '+values.length+' cells correct. '+explain)+`<details><summary>Show completed trace</summary>${table(cols,rows)}</details>`;
    };
  }
  $('newTrace').onclick=$('kind').onchange=generate;generate();
}

// A restricted HTML preview. The editable code runs in the same disposable
// worker as the lessons. Only the fixed bridge below executes in the frame.
const starterPlay={
  html:'<h1>Ticket desk</h1>\n<label>Tickets <input id="qty" value="3"></label>\n<button id="buy">Calculate</button>\n<p id="result">Choose a quantity</p>',
  css:'body { font: 18px Arial; color: #132d52; padding: 16px; }\ninput { width: 48px; padding: 8px; }\nbutton { padding: 9px; background: navy; color: white; }\n#result { font-size: 24px; color: teal; }',
  js:'function calculate() {\n  const n = Number(document.getElementById("qty").value);\n  document.getElementById("result").textContent = "£" + n * 5;\n}\ndocument.getElementById("buy").addEventListener("click", calculate);'
};
function previewBridge(){
  const page=document.querySelector('main');
  const nodes=[...page.querySelectorAll('[id]')];
  function fire(click){
    parent.postMessage({play:true,click,nodes:nodes.map(el=>({id:el.id,value:el.value??'',text:el.textContent}))},'*');
  }
  page.addEventListener('click',e=>{
    const button=e.target.closest('button');
    if(button){e.preventDefault();fire(button.id)}
  });
  addEventListener('message',e=>{
    if(e.source!==parent||!e.data.elements)return;
    for(const state of e.data.elements){
      const el=nodes.find(n=>n.id===state.id);
      if(!el)continue;
      if(el.textContent!==state.text)el.textContent=state.text;
      if('value' in el)el.value=state.value;
      Object.assign(el.style,JSON.parse(state.style||'{}'));
    }
  });
  fire('');
}
function safePreview(data) {
  const t=document.createElement('template');
  t.innerHTML=data.html;
  for(const el of t.content.querySelectorAll('*')){
    if(!/^(H[1-6]|DIV|SPAN|P|EM|STRONG|OL|UL|LI|BR|HR|BUTTON|INPUT|LABEL|SECTION|FORM|TABLE|TR|TH|TD|TBODY|B|I|PRE|CODE|SMALL|OUTPUT)$/.test(el.tagName)){el.remove();continue;}
    for(const attr of [...el.attributes])if(!['id','class','style','value','placeholder','for','name','type'].includes(attr.name))el.removeAttribute(attr.name);
    if(el.tagName==='INPUT'&&!['number','text'].includes(el.type))el.type='text';
    if(el.tagName==='BUTTON')el.type='button';
  }
  const nonce=crypto.getRandomValues(new Uint32Array(4)).join('');
  return `<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'nonce-${nonce}'; base-uri 'none'; form-action 'none'"><style>${data.css.replace(/</g,'')}</style><main>${t.innerHTML}</main><script nonce="${nonce}">(${previewBridge})();<\/script>`;
}
function playground(){
  const draft=db.play??={...starterPlay};
  main.innerHTML=title('JavaScript playground','Edit all three files, update the preview and try the controls inside it. Only use fictional data.')+
    `<div class="grid"><section class="panel">${editor('html',draft.html,'HTML',6)}${editor('css',draft.css,'CSS',6)}${editor('js',draft.js,'JavaScript',9)}</section>
    <section class="panel"><div class="row between heading"><button id="update">${icon('run')} Update preview</button><button class="secondary" id="playReset">Reset</button></div>
    <div id="frame"></div><div id="playLog" role="status"></div>
    <details open><summary>What can I try?</summary><p>Use headings, labels, inputs, buttons and paragraphs. Give each interactive element a unique ID. Try changing the ticket price, button colour or calculation.</p>
    <p>The preview models getElementById, querySelector for IDs, value, textContent, innerHTML as plain text, style properties, click handlers, alert, document.write and console.log. Each click reruns the script against current fields. External files and inline HTML scripts are disabled.</p></details></section></div>`;
  const update=()=>{
    const frame=document.createElement('iframe');frame.className='preview';frame.title='Your webpage';frame.sandbox='allow-scripts';
    const source=draft.js;
    $('frame').replaceChildren(frame);
    $('playLog').textContent='';
    window.onmessage=async e=>{
      if(!frame.isConnected||e.source!==frame.contentWindow||e.data?.play!==true)return;
      const io={play:true,fields:[],nodes:e.data.nodes,click:e.data.click};
      try{
        const [out]=await runCode(source,io,[[]]);
        if(!frame.isConnected)return;
        if(out.error){$('playLog').innerHTML=errorBox(out.error);return;}
        frame.contentWindow.postMessage({elements:out.elements},'*');
        $('playLog').innerHTML=[out.notices,out.written,out.log].map((x,i)=>x?`<div class="output"><small>${['Alert','Document write','Console'][i]}</small><samp>${esc(x)}</samp></div>`:'').join('');
      }catch(e){if(frame.isConnected)$('playLog').innerHTML=errorBox(e.message)}
    };
    frame.srcdoc=safePreview(draft);
  };
  for(const id of ['html','css','js'])wireEditor(id,v=>{draft[id]=v;save()},update);
  $('update').onclick=update;
  $('playReset').onclick=()=>{if(confirm('Replace your playground work with the original ticket example?')){db.play={...starterPlay};save();playground();}};
  update();
}

let examTimer,submitting=false;
function examMode(){
  clearInterval(examTimer);
  const run=db.exam;
  if(!run){
    main.innerHTML=title('Exam mode','Practise three mixed programming challenges under timed conditions.')+
      `<div class="grid"><section class="panel"><h2>Start a timed set</h2><p>You will get one task each on web programming, decisions and working with data. You can test your code and move between tasks. Hints and model answers are hidden here.</p>
      <p>Each challenge is worth two practice marks. Earn one for passing some tests and two for passing them all. This is a practice score, separate from course progress.</p>
      <div class="row"><label for="duration">Time</label><select id="duration"><option>10 minutes</option><option selected>15 minutes</option><option>20 minutes</option><option>30 minutes</option></select><button id="startExam">Start exam</button></div></section>
      <section class="panel"><h2>Before you start</h2><p>Read the expected output carefully. Test a normal value, a boundary and an unusual value where relevant.</p><p>The timer continues if you leave. Return to Exam mode in this browser to finish. At the deadline the last saved code is marked when this screen is open.</p>
      ${db.lastExam?'<div class="notice info">Previous score · '+esc(db.lastExam)+'</div>':''}</section></div>`;
    $('startExam').onclick=()=>{
      const ids=[randomInt(1,5),randomInt(6,10),randomInt(11,19)];
      db.exam={end:Date.now()+parseInt($('duration').value,10)*60000,ids,codes:ids.map(id=>lessons[id-1].start),at:0};
      save();examMode();
    };return;
  }
  if(run.reports){
    const score=run.reports.reduce((sum,r)=>sum+r.points,0);
    main.innerHTML=title('Exam results · '+score+' / 6','Review each attempt below. This set uses practice marks, independent of your lesson scores.')+
    '<div class="heading"><button id="another">Finish review</button></div>'+run.reports.map((r,i)=>{
      const l=lessons[run.ids[i]-1];
      return `<section class="panel"><h2>${i+1}. ${l.task} · ${r.points} / 2</h2><p>${esc(l.brief)}</p>${listing(run.codes[i])}${r.error?errorBox(r.error):results(l,{report:r})}<a href="${lessonURL(l)}">Revisit lesson ${pad(l.id)} →</a></section>`;
    }).join('');
    $('another').onclick=()=>{delete db.exam;save();examMode();window.scrollTo(0,0)};return;
  }
  if(submitting||Date.now()>=run.end){finishExam();return;}
  const l=lessons[run.ids[run.at]-1];
  main.innerHTML=`<div class="row between heading"><h1>Exam mode</h1><span class="clock" id="clock" role="timer"></span></div>
  <div class="row between heading"><div class="row">${run.ids.map((_,i)=>`<button data-jump="${i}" class="${i===run.at?'':'secondary'}">Task ${i+1}</button>`).join('')}</div><button class="secondary" id="submit">Finish and mark</button></div>
  <div class="grid workspace"><section class="panel"><div class="eyebrow">TASK ${run.at+1} OF 3 · 2 MARKS</div><h2>${l.task}</h2><p>${esc(l.brief)}</p>${fieldHelp(l.io)}
  <p class="muted">${l.io.name?'Return a number from the named function.':l.io.channel==='alert'?'Use one alert.':'Write your output to the paragraph with id="result".'} Your tests do not affect the score.</p></section>${runnerUI(l.io,l.cases[0],run.codes[run.at],false,true)}</div>`;
  const view=epoch;
  function tick(){
    if(view!==epoch){clearInterval(examTimer);return}
    const n=Math.ceil((run.end-Date.now())/1000);
    if(n<=0){finishExam();return;}
    $('clock').textContent=pad(Math.floor(n/60))+':'+pad(n%60);$('clock').classList.toggle('urgent',n<=60);
  }
  examTimer=setInterval(tick,500);tick();
  const execute=wireRun(l.io);
  wireEditor('js',v=>{if(Date.now()<run.end){run.codes[run.at]=v;save()}},execute);
  $('reset').onclick=()=>{if(confirm('Restore this task’s starter code?')&&Date.now()<run.end){run.codes[run.at]=l.start;save();examMode()}};
  document.querySelectorAll('[data-jump]').forEach(btn=>btn.onclick=()=>{run.at=Number(btn.dataset.jump);save();examMode()});
  $('submit').onclick=()=>{if(confirm('Submit all three answers for marking?'))finishExam()};
}
async function finishExam(){
  clearInterval(examTimer);
  main.innerHTML='<section class="panel" role="status">Marking your three programs…</section>';
  if(submitting)return;
  submitting=true;
  const run=db.exam;
  run.end=Date.now();save();
  const reports=await Promise.all(run.ids.map(async(id,i)=>{
    try{const r=await evaluateLesson(lessons[id-1],run.codes[i]);return {...r,points:r.score===r.max?2:r.score?1:0}}
    catch(e){return {error:e.message,points:0}}
  }));
  run.reports=reports;
  db.lastExam=day()+' · '+reports.reduce((sum,r)=>sum+r.points,0)+' / 6';
  save();submitting=false;
  if(location.hash==='#exam'){examMode();window.scrollTo(0,0)}
}
function knowledge(r){
  const checks=[r.predict,...(r.exam||[])].filter(v=>typeof v==='boolean');
  return checks.length?checks.filter(Boolean).length+' / '+checks.length+' correct':'No attempts';
}
const markText=r=>r.report?r.report.score+' / '+r.report.max:'Unmarked';
const usedHelp=r=>r.support===4?'Solution viewed':r.support?'Hint '+r.support:'No hints';
function progress(){
  const list=lessons.map(l=>{
    const r=record(l);
    return `<tr><td><a href="${lessonURL(l,r.stage||0)}">${pad(l.id)} · ${l.title}</a></td><td>${status(l)}</td><td>${knowledge(r)}</td><td>${esc(markText(r))}</td><td>${esc(usedHelp(r))}</td><td><button class="link" data-print="${l.id}">${icon('print')} Evidence</button></td></tr>`;
  }).join('');
  main.innerHTML=title('My progress','Your current work is saved in this browser. Export it before you change computer or clear browser data.')+
    summary()+`<section class="panel"><div class="row between"><h2>Course record</h2><button id="coursePrint">${icon('print')} Print progress report</button></div>
    <p class="muted">Knowledge checks include predictions and exam answers. The practical column shows tests passed, or the six assessment criteria for the final project.</p>
    <div class="scroll"><table><thead><tr><th>Lesson</th><th>Status</th><th>Knowledge</th><th>Practical</th><th>Support used</th><th>Print</th></tr></thead><tbody>${list}</tbody></table></div></section>
    <section class="panel"><h2>Move your work between computers</h2>
    <p>Export your course answers, saved code, reflections and playground as a JSON file. Import it in another browser to replace that browser’s course progress. Timed sets stay on the device where you started them.</p>
    <div class="row"><button id="backup">Export progress</button><button id="restore" class="secondary">Import progress</button>
    <input id="file" type="file" accept=".json,application/json" hidden><button class="link" id="clearData">Clear this browser’s lab data</button></div><div id="message" role="status"></div></section>`;
  $('coursePrint').onclick=()=>printDialog();
  document.querySelectorAll('[data-print]').forEach(btn=>btn.onclick=()=>printDialog(lessons[+btn.dataset.print-1]));
  $('backup').onclick=()=>{
    const {version,records,last,play}=db;
    download(JSON.stringify({app:'KNGS-JS',version,records,last,play}),'JavaScript-Lab-'+day().replaceAll('/','-')+'.json','application/json');
  };
  $('restore').onclick=()=>$('file').click();
  $('file').onchange=async e=>{
    const file=e.target.files[0];if(!file)return;
    e.target.value='';
    try{
      if(file.size>5000000)throw Error();
      const loaded=importCourse(JSON.parse(await file.text()));
      if(!confirm('Replace the course and playground saved in this browser with the selected backup?'))return;
      const next={...loaded,exam:db.exam,lastExam:db.lastExam};
      localStorage.setItem(KEY,JSON.stringify(next));
      db=next;progress();toast('Course restored.');
    }catch{$('message').innerHTML=errorBox('Could not restore that file. Choose a JavaScript Lab backup and check that your browser allows storage. Your saved work is unchanged.')}
  };
  $('clearData').onclick=()=>{
    if(confirm('Clear all JavaScript Lab work, including timed sets, from this browser? Export your work first if you need it.')){
      db=empty();save();progress();
    }
  };
}
// Import explicitly supported data only. Never run a restored submission automatically.
function importCourse(src){
  const check=condition=>{if(!condition)throw Error('Invalid backup')};
  const isText=x=>typeof x==='string'&&x.length<=16000;
  const isIndex=(x,n)=>Number.isInteger(x)&&x>=0&&x<n;
  check(src.app==='KNGS-JS'&&src.version===1&&isIndex(src.last-1,20)&&src.records&&typeof src.records==='object');
  const data=empty();data.last=Number(src.last);
  if(src.play){
    check(['js','css','html'].every(k=>isText(src.play[k])));
    data.play={html:src.play.html,css:src.play.css,js:src.play.js};
  }
  for(const l of lessons){
    const x=src.records[l.id];if(!x)continue;
    check(isIndex(x.stage,6));const r={visited:true,stage:x.stage};
    for(const k of ['date','code','example','reflection'])if(x[k]!=null){check(isText(x[k]));r[k]=x[k]}
    if(isIndex(x.support,5))r.support=x.support;
    if(isIndex(x.predChoice,3)){r.predChoice=x.predChoice;r.predict=r.predChoice===l.predict[2]}
    if(x.examChoices){
      check(Array.isArray(x.examChoices)&&x.examChoices.length===2&&x.examChoices.every(i=>i===null||isIndex(i,3)));
      r.examChoices=x.examChoices;r.exam=x.examChoices.map((v,i)=>v===null?null:v===l.exam[i][2]);
    }
    if(x.gaps){
      check(Array.isArray(x.gaps)&&x.gaps.length<=4&&x.gaps.every(isText));r.gaps=x.gaps;
      if(x.guided!=null)r.guided=[...l.guided[1].matchAll(/«([^»]+)»/g)].every((m,i)=>r.gaps[i]===m[1]);
    }
    if(x.report){
      const rep=x.report;
      check(isText(r.code)&&Array.isArray(rep.tests)&&rep.tests.length===l.cases.length+1);
      for(const t of rep.tests)check(Array.isArray(t.args)&&typeof t.pass==='boolean'&&[t.expected,t.actual,t.error].every(v=>v==null||isText(v)||typeof v==='number'));
      if(l.id===20)check(Array.isArray(rep.criteria)&&rep.criteria.length===6&&rep.criteria.every(c=>isText(c.label)&&isText(c.hint)&&typeof c.pass==='boolean'));
      else check(!rep.criteria);
      const groups=rep.criteria||rep.tests;
      r.report={tests:rep.tests,criteria:rep.criteria,score:groups.filter(t=>t.pass).length,max:groups.length};
    }
    data.records[l.id]=r;
  }
  return data;
}
function printDialog(l){
  const dialog=$('dialog');
  dialog.innerHTML=`<form><h2>Print ${l?'lesson evidence':'course report'}</h2>
    <p>These optional details appear on the printout only. Leave blank to write them by hand.</p>
    <label>Student name<input id="student" maxlength="55" autocomplete="off"></label>
    <label>Class<input id="className" maxlength="20" autocomplete="off"></label>
    <div class="row"><button type="submit">Print / Save PDF</button><button class="secondary" type="button" id="cancel">Cancel</button></div></form>`;
  dialog.showModal();
  $('cancel').onclick=()=>dialog.close();
  dialog.querySelector('form').onsubmit=e=>{
    e.preventDefault();
    buildPaper(l,$('student').value,$('className').value);
    dialog.close();dialog.innerHTML='';window.print();
  };
}
function buildPaper(l,student='',group=''){
  const heading=`<div class="eyebrow">KNGS COMPUTER SCIENCE &nbsp; / &nbsp; JAVASCRIPT LAB &nbsp; / &nbsp; OCR H446</div>
  <h1>${l?pad(l.id)+' · '+l.title:'Course progress report'}</h1>
  <p class="identity">Name &nbsp; ${esc(student)||'____________________________'} &nbsp;&nbsp; Class &nbsp; ${esc(group)||'___________'} &nbsp;&nbsp; ${day()}</p>`;
  let body='';
  if(l) {
    const r=record(l),rep=r.report;
    const [www,hti]=advice(l,rep);
    const testTable=rep?(rep.criteria?
      table(['Criterion','Mark','Evidence'],rep.criteria.map(c=>[c.label,c.pass?'1 / 1':'0 / 1',c.pass?'All cases passed':c.hint])):
      table(['Input','Expected','Actual','Result'],rep.tests.map(t=>[t.args.map(x=>JSON.stringify(x)).join(', '),displayVal(t.expected),t.error?.slice(0,75)||displayVal(t.actual),t.pass?'Pass':'Retry']))):'<p>No practical result saved for this version of the code.</p>';
    body=`<p>H446 ${l.spec} &nbsp; · &nbsp; ${labels[state(l)]} &nbsp; · &nbsp; ${esc(usedHelp(r))}</p>
      <h2>${l.task}</h2><p>${esc(l.brief)}</p>
      <p class="identity">Knowledge &nbsp; ${knowledge(r)} &nbsp; · &nbsp; Practical &nbsp; ${esc(markText(r))} ${r.date&&rep?' · Marked '+esc(r.date):''}</p>
      <h2>${rep?'Submitted code':'Current draft'}</h2><pre>${esc(r.code??l.start)}</pre>
      <h2>Automatic checks</h2>${testTable}
      <p><strong>WWW</strong> &nbsp; ${esc(www)}</p><p><strong>HTI</strong> &nbsp; ${esc(hti)}</p>`;
  }else{
    body=`<p>${stats().map(([v,label])=>'<strong>'+v+'</strong> '+label.toLowerCase()).join(' &nbsp; · &nbsp; ')}</p>`+
      table(['Lesson','Status','Knowledge','Practical','Support'],lessons.map(item=>{
        const r=record(item);return [pad(item.id)+' · '+item.title,labels[state(item)],knowledge(r),markText(r),usedHelp(r)];
      }))+`<h2>Topics to revisit</h2><p>${lessons.filter(item=>state(item)===2).map(item=>item.title).join(', ')||'No flagged attempts.'}</p>`;
  }
  $('paper').innerHTML=heading+body+`<div class="stampRow"><div><h2>${l?'Reflection':'Next steps'}</h2><p>${l?esc(record(l).reflection||''):''}</p></div><aside>Teacher Seen</aside></div>`;
}
addEventListener('beforeprint',()=>{if(!$('paper').innerHTML)buildPaper(current)});
addEventListener('afterprint',()=>{$('paper').innerHTML=''});
