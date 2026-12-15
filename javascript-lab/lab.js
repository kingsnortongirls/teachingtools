'use strict';
const { $, esc, shuffle, download } = KNGSLab;
const main=$('main');
const KEY='kngs-js-h446-v1';
const stages=['Learn','Predict','Worked example','Guided practice','Your challenge','Exam practice'];
const pad=n=>String(n).padStart(2,'0');
const day=()=>new Date().toLocaleDateString('en-GB');
const empty=()=>({version:1,records:{},last:1});
const icons={
 course:'M3 5h7l2 2 2-2h7v14h-7l-2 2-2-2H3z M12 7v14',
 playground:'M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',
 reference:'M5 4h14v17l-7-5-7 5z',
 trace:'M3 4h18v16H3z M3 10h18M10 4v16M3 15h18',
 exam:'M12 6a8 8 0 1 0 .01 0M10 2h4M12 10v4l3 2M18 7l2-2',
 progress:'M4 20v-6M11 20V4m7 16V9',
 print:'M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zM17 11h1',
 link:'M10 13a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2M14 11a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2',
 next:'M5 12h14M13 6l6 6-6 6', run:'M6 4l13 8-13 8z', ok:'M4 13l5 5L20 6'
};
function icon(id){return `<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[id]}"/></svg>`}
const tabs={course:'Course',playground:'Playground',reference:'Syntax',trace:'Trace tables',exam:'Exam mode',progress:'My progress'};
let db=empty(), current=null, stage=0, toastTimer, epoch=0;
try {const saved=JSON.parse(localStorage.getItem(KEY));if(saved?.version===1)db=saved;}catch{}
function save(){
  try {localStorage.setItem(KEY,JSON.stringify(db));$('storage').textContent='';}
  catch { $('storage').textContent='This browser cannot save progress. Export your work before leaving.'; }
}
function toast(text){
  $('toast').textContent=text; $('toast').hidden=false; clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>$('toast').hidden=true,3000);
}
function record(l){return db.records[l.id]||{}}
function passed(r){return !!r.report && r.report.score===r.report.max}
function quizOK(r){return r.predict===true && r.exam?.every(x=>x===true)}
function state(l){
  const r=record(l);
  if(!r.visited)return 0;
  if(passed(r)&&quizOK(r)&&r.guided)return 3;
  return (r.report&&!passed(r))||r.predict===false||r.exam?.includes(false)||r.guided===false ? 2 : 1;
}
const labels=['Not started','In progress','Needs improvement','Mastered'];
function status(l){const s=state(l);return `<span class="status s${s}">${labels[s]}</span>`}
function stats(){
  const done=lessons.filter(l=>state(l)===3).length;
  const completed=lessons.filter(l=>passed(record(l)));
  const answers=lessons.flatMap(l=>{const r=record(l);return [r.predict,...(r.exam||[])]}).filter(x=>typeof x==='boolean');
  const accuracy=answers.length?Math.round(100*answers.filter(Boolean).length/answers.length)+'%':'–';
  return [[done+'/20','Lessons mastered'],[completed.length+'/20','Challenges passed'],[accuracy,'Knowledge checks'],[completed.filter(l=>!record(l).support).length,'Passed unaided'],[lessons.filter(l=>state(l)===2).length,'To revisit']];
}
function summary(){return '<div class="stats">'+stats().map(([v,t])=>`<div><strong>${v}</strong><span>${t}</span></div>`).join('')+'</div>'}
function lessonURL(l,n=0){return '#lesson/'+l.id+'/'+(n+1)}
function home(){
  const last=lessons[db.last-1]||lessons[0];
  const target=state(last)===3?lessons.find(l=>state(l)!==3)||last:last;
  const r=record(target);
  main.innerHTML=`<section class="hero">
   <div><div class="eyebrow">OCR H446 &nbsp; / &nbsp; A LEVEL COMPUTER SCIENCE</div>
   <h1>JavaScript <em>Lab</em></h1>
   <p>Read the code, predict what happens and put your own solution to the test.</p>
   <a class="btn gold" href="${lessonURL(target,r.stage||0)}">${r.visited?'Continue':'Start'} lesson ${pad(target.id)} ${icon('next')}</a></div>
   <div class="art" aria-hidden="true"><div class="artCode"><div><i></i><i></i><i></i> &nbsp; booking.js</div>
   <pre>${highlight('const tickets = 10;\nlet total = tickets * 5;\nif (tickets >= 10) {\n  total -= 4;\n}')}</pre></div>
   <div class="ticket"><small>CINEMA &nbsp; · &nbsp; 10 SEATS</small><strong>£46</strong><div></div></div></div>
  </section>
  ${summary()}
  <div class="row between heading"><div><h2>Your course</h2><p>20 lessons · Choose any lesson or work through them in order.</p></div><a class="btn secondary" href="#progress">${icon('progress')} Progress report</a></div>
  <div class="units">${units.map(([title,subtitle],i)=>`<section class="unit"><div class="unitHead"><div class="eyebrow">BLOCK 0${i+1} &nbsp; / &nbsp; ${lessons.slice(i*5,i*5+5).filter(l=>state(l)===3).length} OF 5 MASTERED</div><h3>${title}</h3><p>${subtitle}</p></div>
    ${lessons.slice(i*5,i*5+5).map(l=>`<a class="lessonRow" href="${lessonURL(l,record(l).stage||0)}"><b>${pad(l.id)}</b><div><strong>${l.title}</strong><small>${l.task}</small></div>${status(l)}${icon('next')}</a>`).join('')}</section>`).join('')}</div>
  <p class="muted">Master a lesson by completing its prediction, guided practice, code tests and two exam checks correctly. Repeat any step as often as you need. Progress stays in this browser.</p>`;
}
function highlight(text) {
  const token=/(\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b(?:const|let|var|function|if|else|for|of|while|do|switch|case|break|default|return|true|false|new|typeof|in|class)\b|\b(?:Number|String|Math|document|alert|console|[a-zA-Z_$]\w*(?=\())\b|\b\d+(?:\.\d+)?\b)/g;
  return text.split(token).map((v,i)=>{
    if(i%2===0)return esc(v);
    const kind = v.startsWith('//')?'comment':/^["'`]/.test(v)?'string':/^\d/.test(v)?'value':/^(?:const|let|var|function|if|else|for|of|while|do|switch|case|break|default|return|true|false|new|typeof|in|class)$/.test(v)?'key':'method';
    return '<span class="'+kind+'">'+esc(v)+'</span>';
  }).join('');
}
function listing(code){return `<pre class="listing"><code>${highlight(code)}</code></pre>`}
function editor(id,code,label='JavaScript',rows=10) {
  return `<div class="edit"><div class="editorHead"><label for="${id}">${label}</label><small>${id==='js'?'Ctrl + Enter to run':'Editable'}</small></div><div class="source" style="--lines:${rows}"><div class="nums" aria-hidden="true"></div><div class="layer"><pre aria-hidden="true"></pre><textarea id="${id}" spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off" maxlength="16000">${esc(code)}</textarea></div></div></div>`;
}
function wireEditor(id,onEdit,run) {
  const input=$(id), pre=input.previousElementSibling, nums=input.closest('.source').querySelector('.nums');
  function sync(){pre.scrollTop=input.scrollTop;pre.scrollLeft=input.scrollLeft;nums.scrollTop=input.scrollTop;}
  function paint(){
    pre.innerHTML=highlight(input.value)+'\n';
    nums.textContent=input.value.split('\n').map((_,i)=>i+1).join('\n')+'\n';
    sync();
  }
  function change(){paint();onEdit(input.value)}
  input.oninput=change;input.onscroll=sync;
  input.onkeydown=e=>{
    if((e.ctrlKey||e.metaKey)&&e.key==='Enter'&&run){e.preventDefault();run();return;}
    if(e.key==='Enter'){
      const line=input.value.slice(0,input.selectionStart).split('\n').pop();
      const indent=line.match(/^\s*/)[0]+(line.trimEnd().endsWith('{')?'  ':'');
      if(indent){e.preventDefault();input.setRangeText('\n'+indent,input.selectionStart,input.selectionEnd,'end');change();}
    }
  };paint();
}
function bridge(l) {
  return `<div class="compare">${l.bridge.map((s,i)=>`<div><strong>${['Python','OCR pseudocode','JavaScript'][i]}</strong><code>${esc(s)}</code></div>`).join('')}</div>`;
}
function learn(l){
  return `<div class="grid">
  <section class="panel"><div class="eyebrow">LEARNING OBJECTIVE</div><h2>${l.goal}</h2>
  ${l.theory.map(s=>`<p>${esc(s)}</p>`).join('')}<details class="terms"><summary>Key terms</summary><dl>${l.terms.map(([term,meaning])=>'<dt>'+esc(term)+'</dt><dd>'+esc(meaning)+'</dd>').join('')}</dl></details><div class="tip"><strong>Watch out</strong>${esc(l.pitfall)}</div></section>
  <section class="panel"><h2>Compare the syntax</h2>${bridge(l)}<p class="muted">${l.id<=3?'The Python and pseudocode snippets show the equivalent idea. The browser uses a page element or dialogue for output.':'Read across the three languages. What changes and what stays the same?'}</p>
  <a href="#reference">Browse the syntax reference →</a></section></div>`;
}
function question(q,id,saved) {
  return `<fieldset id="${id}" class="question"><legend>${esc(q[0])}</legend>${q[1].split(/(?<![|])[|](?![|])/).map((x,i)=>`<label><input type="radio" name="${id}" value="${i}" ${saved===i?'checked':''}><span>${esc(x)}</span></label>`).join('')}<div class="reply" role="status"></div></fieldset>`;
}
function feedback(ok,msg){return `<div class="notice ${ok?'good':'bad'}"><strong>${ok?'Correct.':'Try again.'}</strong> ${esc(msg)}</div>`}
function showAnswer(q,id,index){
  const box=$(id).querySelector('.reply');
  box.innerHTML=index==null?'<p>Select an answer first.</p>':feedback(q[2]===index,q[3]);
}
function quiz(l,r,exam){
  const qs=exam?l.exam:[l.predict], old=exam?r.examChoices:[r.predChoice];
  $('content').innerHTML=`<div class="grid"><section class="panel"><div class="eyebrow">${exam?'ORIGINAL EXAM PRACTICE · 2 MARKS':'PREDICT BEFORE YOU RUN'}</div><h2>${exam?'Check your understanding':'Read the example'}</h2>
  ${l.sample.length?'<p>Example input <code>'+esc(l.sample.map(x=>JSON.stringify(x)).join(', '))+'</code></p>':''}
  ${listing(l.code)}<p class="muted">${exam?'One mark for each correct choice. Your latest answers are saved.':'Trace each statement in order. You can run and edit the code in the next step.'}</p></section>
  <section class="panel">${qs.map((q,i)=>question(q,'q'+i,old?.[i])).join('')}<button id="check">${exam?'Mark my answers':'Check prediction'}</button> <strong id="quizScore" role="status"></strong></section></div>`;
  const mark=()=>{
    const choices=qs.map((q,i)=>{
      const checked=$('q'+i).querySelector(':checked');
      const idx=checked?Number(checked.value):null;
      showAnswer(q,'q'+i,idx);return idx;
    });
    const scores=qs.map((q,i)=>choices[i]===null?null:choices[i]===q[2]);
    if(exam){r.exam=scores;r.examChoices=choices;$('quizScore').textContent=scores.filter(Boolean).length+' / 2';}
    else{r.predict=scores[0];r.predChoice=choices[0];}
    refresh(l);
  };
  $('check').onclick=mark;
  if(old?.some(v=>v!=null))mark();
  $('content').querySelectorAll('input').forEach(el=>el.onchange=()=>{el.closest('fieldset').querySelector('.reply').innerHTML='';$('quizScore').textContent='';});
}
function guided(l,r){
  const [prompt,source,why]=l.guided;
  const answers=[];
  const gaps=source.split(/«([^»]+)»/g).map((s,i)=>{
    if(i%2===0) return esc(s);
    const n=answers.push(s);
    return `<input aria-label="Gap ${n}" id="gap${n}" placeholder="${n}" style="width:${Math.max(5,s.length+3)}ch" value="${esc(r.gaps?.[n-1]||'')}" autocapitalize="off" spellcheck="false">`;
  }).join('');
  $('content').innerHTML=`<div class="grid"><section class="panel"><div class="eyebrow">COMPLETE THE GAPS</div><h2>${esc(prompt)}</h2><pre class="gaps">${gaps}</pre><button id="check">Check my code</button><div id="reply" role="status"></div></section><section class="panel"><h2>Useful syntax</h2>${bridge(l)}<details><summary>Hint for this task</summary><p>${esc(why)}</p></details></section></div>`;
  const values=()=>answers.map((_,i)=>$('gap'+(i+1)).value.trim());
  const check=()=>{
    const v=values();
    const matches=answers.map((x,i)=>x===v[i]);
    matches.forEach((ok,i)=>$('gap'+(i+1)).setAttribute('aria-invalid',String(!ok)));
    r.gaps=v;r.guided=matches.every(Boolean);
    $('reply').innerHTML=feedback(r.guided,(r.guided?'':'Check gap '+(matches.indexOf(false)+1)+'. ')+why);
    if(!r.guided)$('reply').innerHTML+=`<details><summary>Compare with the completed example</summary>${listing(source.replace(/[«»]/g,''))}</details>`;
    refresh(l);
  };
  $('check').onclick=check;
  answers.forEach((_,i)=>$('gap'+(i+1)).oninput=()=>{
    r.gaps=values();delete r.guided;$('reply').innerHTML='';$('gap'+(i+1)).removeAttribute('aria-invalid');refresh(l);
  });
  if(r.guided!==undefined)check();
}
function fields(io,args){
  return `<div class="inputs">${io.fields.map((name,i)=>`<label>${esc(name)}<input id="arg${i}" value="${esc(io.name?JSON.stringify(args[i]):args[i])}" autocomplete="off" spellcheck="false"></label>`).join('')}</div>`;
}
function fieldHelp(io){
  if(io.name)return `<p>The lab calls <code>${io.name}(${io.fields.join(', ')})</code>. Enter numbers or arrays in the test fields. Return a number.</p>`;
  const html=io.fields.map(id=>`<input type="text" id="${id}">`).join('\n')+'\n<p id="result"></p>';
  return `<details><summary>Supplied HTML and CSS</summary>${listing(html+'\n\n/* CSS */\n#result { color: navy; }')}<p>Run code acts as the button. Use document.getElementById with these IDs. The lab models text and values, and records alerts and document writes separately.</p></details>`;
}
function outputs(out,io){
  if(out.error)return errorBox(out.error);
  const data=io.name?[['Return value',out.actual]]:[['Page · #result',out.page],['Alert',out.notices],['Document write',out.written]];
  data.push(['Console',out.log]);
  return data.filter(([key,v],i)=>i===0||v||key==='Alert'&&io.channel==='alert').map(([key,v])=>
    `<div class="output"><small>${key}</small><samp>${esc(v===''?'(empty)':String(v))}</samp></div>`).join('');
}
function errorBox(msg) {
  let help='';
  if(/SyntaxError/.test(msg))help=' Check matching brackets, braces and quotation marks.';
  if(/ReferenceError/.test(msg))help=' Check names, letter case and where the variable or function is declared.';
  if(/TypeError/.test(msg))help=' Check the type of the value before using this method or operator.';
  return `<div class="notice bad">${esc(msg+help)}</div>`;
}
function wireRun(io) {
  const button=$('run'), box=$('output'), input=$('js');
  async function run(){
    if(button.disabled)return;
    button.disabled=true;
    box.textContent='Running…';
    try{
      const args=io.fields.map((_,i)=>{
        const raw=$('arg'+i).value;
        if(!io.name)return raw;
        try{return JSON.parse(raw)}catch{throw Error('Enter a number or an array such as [3, 5, 7] for '+io.fields[i]+'.')}
      });
      const [out]=await runCode(input.value,io,[args]);
      box.innerHTML=outputs(out,io);
    }catch(e){box.innerHTML=errorBox(e.message)}
    finally{button.disabled=false}
  }
  button.onclick=run;
  return run;
}
function runnerUI(io,args,code,demo=false,timed=false){
  return `<section class="panel work">
  <div class="row between"><h2>${demo?'Try the example':'Your code'}</h2><button class="link" id="reset">Reset ${demo?'example':'starter'}</button></div>
  ${editor('js',code,'JavaScript',Math.max(8,Math.min(16,code.split('\n').length+1)))}
  <div class="row between actions"><button id="run" class="${demo||timed?'':'secondary'}">${icon('run')} Run code</button>${demo||timed?'':'<button id="mark">Mark my code '+icon('ok')+'</button>'}</div>
  <h3>Test inputs</h3>${io.fields.length?fields(io,args):'<p>The example supplies its own values.</p>'}
  <div id="output" role="status" class="outputs"><p>Run the code to see the output here.</p></div></section>`;
}
function table(headers,rows){
  return `<div class="scroll"><table><thead><tr>${headers.map(x=>'<th>'+esc(x)+'</th>').join('')}</tr></thead><tbody>${rows.map(row=>'<tr>'+row.map(x=>'<td>'+esc(String(x))+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`;
}
function example(l,r){
  $('content').innerHTML=`<div class="grid workspace"><section class="panel">
    <div class="eyebrow">ORIGINAL EXAMPLE</div><h2>Follow the code</h2>
    <div class="lines">${l.demo.map(([s],i)=>`<button data-line="${i}"><b>${i+1}</b><code>${highlight(s)}</code></button>`).join('')}</div>
    <div class="row between"><button id="prevLine" class="secondary">Previous</button><span id="stepNum"></span><button id="nextLine" class="secondary">Next line</button></div>
    <div id="stepNote" class="notice info" role="status"></div>
    ${l.trace?'<h3>Trace with the original values</h3>'+table(l.trace[0],l.trace.slice(1))+'<div class="row between"><button id="traceBack" class="secondary">Previous row</button><small id="traceCount" role="status"></small><button id="traceNext" class="secondary">Next row</button></div>':''}
    ${fieldHelp(l.demoIO)}<p class="muted">Change the editable copy or the inputs and run it again. The walkthrough follows the original code.</p>
  </section>${runnerUI(l.demoIO,l.sample,r.example??l.code,true)}</div>`;
  let n=0;
  const line=i=>{
    n=i;
    document.querySelectorAll('[data-line]').forEach((b,j)=>{b.classList.toggle('active',i===j);b.onclick=()=>line(j);});
    $('stepNum').textContent='Line '+(i+1)+' of '+l.demo.length;
    $('prevLine').disabled=!i;$('nextLine').disabled=i===l.demo.length-1;
    $('stepNote').textContent=l.demo[i][1];
  };
  $('prevLine').onclick=()=>line(n-1);$('nextLine').onclick=()=>line(n+1);line(0);
  if(l.trace){
    const rows=[...$('content').querySelectorAll('tbody tr')];
    let step=0;
    function traceStep(i){
      step=i;
      rows.forEach((row,j)=>{row.hidden=j>step;row.classList.toggle('traceNow',j===step)});
      $('traceBack').disabled=step===0;
      $('traceNext').disabled=step===rows.length-1;
      $('traceCount').textContent='Row '+(i+1)+' of '+rows.length;
    }
    $('traceBack').onclick=()=>traceStep(step-1);
    $('traceNext').onclick=()=>traceStep(step+1);
    traceStep(0);
  }
  const run=wireRun(l.demoIO);
  wireEditor('js',val=>{r.example=val;save()},run);
  $('reset').onclick=()=>{delete r.example;save();example(l,r);};
}
function advice(l,rep) {
  if(!rep)return ['No submission yet.','Run your solution, then select Mark my code.'];
  const bad=rep.tests.find(t=>!t.pass), count=rep.tests.filter(t=>t.pass).length;
  const www=count===rep.tests.length?'All '+count+' test cases passed.':count?count+' of '+rep.tests.length+' test cases passed.':'No tests passed yet.';
  if(!bad)return [www,'Stretch yourself. '+l.stretch];
  if(bad.error)return [www,bad.error.slice(0,155)+' Check the editor and try again.'];
  if(!l.io.name && bad.actual==='')return [www,l.io.channel==='alert'?'No alert was captured. Pass the complete message to alert(...).':'The result paragraph is empty. Assign a value to its textContent property.'];
  if(l.io.name&&bad.actual==='undefined')return [www,'Return the answer from '+l.io.name+' so the caller receives a value.'];
  if(l.io.name&&typeof bad.actual==='string'&&String(bad.expected)===bad.actual)return [www,'The value looks right, but it is text. Return a number.'];
  if(l.id===20)return [www,rep.criteria.find(c=>!c.pass).hint];
  if(l.id===8 && [50,80].includes(bad.args[0]))return [www,'Your code gave '+bad.actual+' at exactly '+bad.args[0]+'. Check whether the comparison includes the boundary.'];
  if(l.id===5 && bad.args.join('')===bad.actual)return [www,'The values have joined as text. Convert each input to a number before using +.'];
  return [www,l.hint];
}
function displayVal(x){return x===''?'(empty)':typeof x==='string'?x:String(x)}
function results(l,r) {
  const rep=r.report;if(!rep)return '';
  const [www,hti]=advice(l,rep);
  const rows=rep.tests.map((t,i)=>[t.pass?'✓ Pass':'× Retry',t.args.map(x=>JSON.stringify(x)).join(', ')+(i===rep.tests.length-1?' · extra':''),displayVal(t.expected),t.error|| (l.io.name&&typeof t.actual==='string'?JSON.stringify(t.actual):displayVal(t.actual))]);
  return `<section class="panel"><div class="row between"><h2>Test results</h2><strong class="score ${passed(r)?'success':''}">${rep.score} / ${rep.max} ${rep.criteria?'criteria':'tests'}</strong></div>
  <div class="notice good"><b>WWW</b> · ${esc(www)}</div><div class="notice info"><b>HTI</b> · ${esc(hti)}</div>
  ${rep.criteria?table(['Practical mark','Outcome'],rep.criteria.map(c=>[c.label,c.pass?'1 / 1':'0 / 1'])):'Inputs follow the order shown in the test fields.'}
  ${table(['Result','Input','Expected','Your output'],rows)}
  <p class="muted">The extra input is generated when you submit. Tests check the behaviour of your program. A teacher can review your choice of algorithm.</p></section>`;
}
function challenge(l,r){
  const hints=['Hint 1 · Think it through','Hint 2 · Pseudocode','Hint 3 · Starter structure','Worked solution'];
  $('content').innerHTML=`<div class="grid workspace"><div>
  <section class="panel"><div class="eyebrow">INDEPENDENT CHALLENGE</div><h2>${l.task}</h2>
  <p>${esc(l.brief)}</p>${fieldHelp(l.io)}
  ${l.id===20?'<p>One mark per group of tests. The six groups cover input, processing, selection, iteration, validation and output.</p>':''}
  <div class="tip">${l.io.name?'Keep the function name and parameters.':'The form supplies text. '+(l.io.channel==='alert'?'Use alert for your answer.':'Write your answer to the element with id="result".')} Run code uses your inputs. Mark my code tests a range of cases.</div>
  <details id="help"><summary>Stuck? Get some help here…</summary><p>Opening a hint records that you used support.</p>
  ${hints.map((h,i)=>`<details class="support"><summary>${h}</summary>${i===0?'<p>'+esc(l.hint)+'</p>':listing([null,l.pseudo,l.scaffold,l.solution][i])}</details>`).join('')}</details>
  <details><summary>Stretch challenge</summary><p>${esc(l.stretch)} Try it separately in the Playground.</p></details>
  <label class="reflection">Reflection<textarea id="reflection" rows="3" maxlength="360" placeholder="Which test helped you improve your code?">${esc(r.reflection||'')}</textarea></label>
  </section></div>${runnerUI(l.io,l.id===20?['2,10,5']:l.cases[0],r.code??l.start)}</div><div id="results" tabindex="-1" role="status">${results(l,r)}</div>`;
  document.querySelectorAll('.support').forEach((d,i)=>d.ontoggle=()=>{if(d.open){r.support=Math.max(i+1,r.support||0);save()}});
  $('reflection').oninput=e=>{r.reflection=e.target.value;save()};
  const run=wireRun(l.io), button=$('mark'), box=$('results'), input=$('js');
  wireEditor('js',value=>{
    r.code=value;delete r.report;box.innerHTML='';refresh(l);
  },run);
  $('reset').onclick=()=>{if(confirm('Replace your current code with the lesson starter?')){r.code=l.start;delete r.report;refresh(l);challenge(l,r)}};
  button.onclick=async()=>{
    const code=input.value;
    button.disabled=true;button.textContent='Testing…';
    const currentView=epoch;
    try{
      const rep=await evaluateLesson(l,code);
      if(currentView!==epoch||!button.isConnected||input.value!==code)return;
      r.code=code;r.report=rep;r.date=day();refresh(l);
      box.innerHTML=results(l,r);
    }catch(e){if(button.isConnected){box.innerHTML=errorBox(e.message);}}
    finally{button.disabled=false;button.innerHTML='Mark my code '+icon('ok');}
    if(box.isConnected&&box.innerHTML){box.focus({preventScroll:true});box.scrollIntoView({block:'nearest'})}
  };
}
function refresh(l) {
  save();
  if(!$('lessonStatus'))return;
  $('lessonStatus').innerHTML=status(l);
  const r=record(l);
  const checks=[true,r.predict,!!r.example,r.guided,passed(r),r.exam?.every(x=>x===true)];
  document.querySelectorAll('.steps a').forEach((a,i)=>a.classList.toggle('done',!!checks[i]&&i!==0&&i!==2));
  if(stage===5&&$('checklist')){
    const outstanding=[1,3,4,5].filter(i=>!checks[i]);
    $('checklist').innerHTML=outstanding.length?'<div class="notice info">To master this lesson, complete '+outstanding.map(i=>'<a href="'+lessonURL(l,i)+'">'+stages[i]+'</a>').join(' · ')+'</div>':'<div class="notice good"><strong>Lesson mastered.</strong> All four checks passed. You can print your evidence or move on.</div>';
  }
}
function lesson(l,n){
  current=l;stage=n;db.last=l.id;
  const r=db.records[l.id]??={};
  r.visited=true;r.stage=n;
  const prev=n?lessonURL(l,n-1):'#course', next=n<5?lessonURL(l,n+1):l.id<20?lessonURL(lessons[l.id]):'#progress';
  main.innerHTML=`<div class="row between crumbs"><a href="#course">← Course</a>
  <select id="jump" aria-label="Choose a lesson">${lessons.map(x=>`<option value="${x.id}" ${x===l?'selected':''}>${pad(x.id)} · ${x.title}</option>`).join('')}</select>
  <div class="row"><button id="copy" class="link">${icon('link')} Copy link</button><button id="print" class="link">${icon('print')} Print evidence</button></div></div>
  <div class="eyebrow">LESSON ${pad(l.id)} / 20 &nbsp; · &nbsp; H446 ${l.spec}</div><div class="row between"><h1>${l.title}</h1><div id="lessonStatus"></div></div>
  <nav class="steps" aria-label="Lesson stages">${stages.map((s,i)=>`<a href="${lessonURL(l,i)}" ${i===n?'aria-current="step"':''}><b>${i+1}</b> ${s}</a>`).join('')}</nav>
  <div id="content"></div>
  <div id="checklist"></div><div class="row between footnav"><a href="${prev}" class="btn secondary">← ${n?stages[n-1]:'Course'}</a><a class="btn" href="${next}">${n<5?stages[n+1]:l.id<20?'Next lesson':'Progress report'} ${icon('next')}</a></div>`;
  $('jump').onchange=e=>location.hash=lessonURL(lessons[Number(e.target.value)-1]);
  $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);toast('Link copied for this lesson step.')}catch{prompt('Copy this lesson link',location.href)}};
  $('print').onclick=()=>printDialog(l);
  if(n===0)$('content').innerHTML=learn(l);
  if(n===1||n===5)quiz(l,r,n===5);
  if(n===2)example(l,r);
  if(n===3)guided(l,r);
  if(n===4)challenge(l,r);
  refresh(l);
}
function route(){
  epoch++;current=null;
  const [page,num,which]=location.hash.slice(1).split('/');
  const tab=Object.hasOwn(tabs,page)?page:'course';
  $('tools').innerHTML=Object.entries(tabs).map(([id,label])=>`<a href="#${id}" ${id===tab?'aria-current="page"':''}>${icon(id)}${label}</a>`).join('');
  if(page==='lesson'&&lessons[Number(num)-1]) lesson(lessons[Number(num)-1],Number.isInteger(+which)&&+which>=1&&+which<=6?+which-1:0);
  else ({course:home,playground,reference,trace:tracing,exam:examMode,progress})[tab]();
  document.title=(current?current.title:tabs[tab])+' | JavaScript Lab · KNGS';
  main.focus({preventScroll:true});window.scrollTo(0,0);
}
addEventListener('hashchange',route);
addEventListener('DOMContentLoaded',()=>{save();route()});
