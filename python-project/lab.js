'use strict';
const {$, esc, download}=KNGSLab;
const content=$('content'), KEY='kngs-python-dice-v1';
const pad=n=>String(n).padStart(2,'0'), day=()=>new Date().toLocaleDateString('en-GB');
const empty=()=>({version:1,last:1,records:{},history:'',journal:[]});
let data=empty(),view=0,active=null,notification;
try{const d=JSON.parse(localStorage.getItem(KEY));if(d?.version===1)data=d;}catch{}
function save(){
  try{localStorage.setItem(KEY,JSON.stringify(data));$('storage').textContent=''}
  catch{$('storage').textContent='Unable to save in this browser. Export a backup before you leave.'}
}
function say(msg){
  $('toast').textContent=msg;$('toast').hidden=false;clearTimeout(notification);
  notification=setTimeout(()=>$('toast').hidden=true,3200);
}
const rec=l=>data.records[l.id]||{};
const passed=r=>r.tests?.length>0 && r.tests.every(t=>t.pass);
const complete=l=>{
  const r=rec(l);
  return passed(r)&&r.choice===l.quiz[2]&&r.predicted===true&&['plan','result','review'].every(k=>r[k]?.trim());
};
const status=l=>complete(l)?3:rec(l).tests&&!passed(rec(l))?2:rec(l).visited?1:0;
const names=['Not started','In progress','Retry tests','Complete'];
const badge=l=>`<span class="status s${status(l)}">${names[status(l)]}</span>`;
const link=(l,step=rec(l).step||1)=>'#hour/'+l.id+'/'+step;
const byId=id=>work[id-1];
function draft(l){
  return rec(l).code??(l.id===19?rec(byId(14)).code:undefined)??l.starter;
}
function codeHTML(s){return `<pre class="listing">${colour(s)}</pre>`}
function colour(s){
  const tokens=/(#[^\n]*|f?"(?:\\.|[^"\\])*"|f?'(?:\\.|[^'\\])*'|\b(?:if|else|elif|for|in|while|try|except|with|as|and|not|or|def|import|from|True|False|None|return|break|pass|continue|is)\b|\b\d+\b|\b\w+(?=\())/g;
  return String(s).split(tokens).map((v,i)=>i%2?`<span class="${v[0]==='#'?'comment':/^f?["']/.test(v)?'string':/^\d/.test(v)?'value':/^(print|input|str|int|len|open|range|append|split|strip|randint)$/.test(v)?'method':'key'}">${esc(v)}</span>`:esc(v)).join('');
}
function table(headers,rows){
  return `<div class="scroll"><table><thead><tr>${headers.map(h=>'<th>'+esc(h)+'</th>').join('')}</tr></thead><tbody>${rows.map(row=>'<tr>'+row.map(v=>'<td>'+esc(String(v))+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`;
}
function title(t,s){
  return `<div class="heading"><div class="eyebrow">PYTHON PROJECT LAB &nbsp; / &nbsp; OCR J277</div><h1>${t}</h1><p>${s}</p></div>`;
}
function note(cls,s){return `<div class="notice ${cls}">${esc(s)}</div>`}
function dice(n,kind=''){
  const pos=[[],[5],[1,9],[1,5,9],[1,3,7,9],[1,3,5,7,9],[1,3,4,6,7,9]][n];
  return `<span class="die ${kind}" role="img" aria-label="Die showing ${n}">${Array.from({length:9},(_,i)=>'<i class="'+(pos.includes(i+1)?'pip':'')+'"></i>').join('')}</span>`;
}
function overview(){
  const stats=[[work.filter(complete).length+' / 20','Sessions complete'],[work.filter(l=>passed(rec(l))).length+' / 20','Code checks passed'],[work.filter(l=>rec(l).plan?.trim()).length,'Design notes'],[data.journal.length,'Test records'],[work.filter(l=>status(l)===2).length,'To revisit']];
  return `<div class="stats">${stats.map(([v,t])=>`<div><strong>${v}</strong><span>${t}</span></div>`).join('')}</div>`;
}
function home(){
  const last=byId(data.last);
  const l=complete(last)?work.find(x=>!complete(x))||last:last;
  content.innerHTML=`<section class="hero">
  <div><div class="eyebrow">GCSE COMPUTER SCIENCE &nbsp; / &nbsp; J277</div>
  <h1>Five <em>Rounds</em></h1>
  <p>Build a two-player dice game in Python. Start with a plan and finish with a game you can take away.</p>
  <div class="row"><a class="btn gold" href="${link(l)}">${rec(l).visited?'Continue':'Start'} hour ${pad(l.id)} →</a><a class="btn ghost" href="#brief">Explore the rules</a></div></div>
  <div class="illustration" aria-hidden="true"><div class="ring"></div>${dice(4,'ivory')+dice(4,'jade')+dice(5,'bonus')}<div class="calc"><b>4 + 4</b><span>+ 10 even</span><span>+ 5 bonus</span><strong>23 pts</strong></div></div></section>
  ${overview()}
  <div class="row between heading"><div><h2>Your project</h2><p>20 one-hour sessions · Design, write, test and refine one Python program.</p></div>
  <a class="btn secondary" href="#game">My game →</a></div>
  <div class="units">${blocks.map(([t,s],i)=>`<section class="unit"><div class="unitHead"><div class="eyebrow">BLOCK ${pad(i+1)} &nbsp; / &nbsp; HOURS ${pad(i*5+1)} TO ${pad(i*5+5)}</div><h3>${t}</h3><p>${s}</p></div>
  ${work.slice(i*5,i*5+5).map(x=>`<a class="lessonRow" href="${link(x)}"><b>${pad(x.id)}</b><div><strong>${x.title}</strong><small>${esc(x.signature)}</small></div>${badge(x)}</a>`).join('')}</section>`).join('')}</div>
  <div class="panel"><h3>Keep your work</h3><p>Use fictional aliases and club PINs only. This browser stores your code and notes. On a shared computer, <a href="#portfolio">export a backup</a> before clearing your lab data. Each hour has its own link for Teams.</p></div>`;
}
const accounts=`<div class="accounts"><strong>Fictional club register</strong><p>${['NOVA · 0421','PIP · 2085','JET · 3150'].map(x=>'<code>'+x+'</code>').join(' ')}</p><small>Use these practice values only. Never enter real login details.</small></div>`;
function brief(){
  content.innerHTML=title('The club challenge','Design a Python game that a school coding club can run at its next tournament.')+`<div class="grid">
  <section class="panel"><h2>What the game must do</h2>
  <ol class="rules"><li>Check each player’s alias and club PIN. Reject an unknown pair or a duplicate player. Let them try again.</li>
  <li>Start both scores at zero. Play five rounds with a turn for each player in each round.</li>
  <li>Roll two six-sided dice. Add both faces. Add 10 if their sum is even, or subtract 5 if it is odd.</li>
  <li>Matching faces earn one extra die. Add just its face value, once. Keep the total at zero or above.</li>
  <li>Show the dice, actual score change and running total for each player after their turn.</li>
  <li>The higher total wins. If level, compare one die each until a player rolls higher. Keep the original match score.</li>
  <li>Announce the winner. Append their name and score to <code>scores.txt</code>. Show the highest five wins, with earlier entries first on equal scores.</li>
  <li>For this lab, also handle damaged rows and let the players start another match.</li></ol>${accounts}</section>
  <section class="panel"><div class="eyebrow">RULE SIMULATOR</div><h2>Predict one turn</h2><p>Try a double, then try 1 and 2 with only 1 point in the bank.</p>
  <div class="inputs"><label>Starting score<input type="number" min="0" max="140" value="0" id="before"></label>
  ${['First die','Second die','Bonus die'].map((label,i)=>`<label>${label}<select id="face${i}">${[1,2,3,4,5,6].map(n=>`<option ${n===[4,4,5][i]?'selected':''}>${n}</option>`).join('')}</select></label>`).join('')}</div>
  <div id="visual" aria-live="polite"></div><div class="row"><button id="throw">Roll new dice</button><a class="btn secondary" href="#hour/1/1">Start designing →</a></div>
  <div class="tip"><strong>Your own program</strong>The simulator illustrates the scoring rule. You will write and test the Python that runs the complete match in My game.</div></section></div>`;
  const draw=()=>{
    const [a,b,c]=[0,1,2].map(i=>+$('face'+i).value),s=+$('before').value;
    const base=a+b,change=base%2?-5:10,bonus=a===b?c:0;
    const raw=s+base+change+bonus,final=Math.max(0,raw);
    $('face2').disabled=a!==b;
    $('visual').innerHTML=(!$('before').value||!Number.isInteger(s)||s<0||s>140)?note('bad','Enter a starting score from 0 to 140.'):
    `<div class="dicebar">${dice(a)+dice(b,'jade')+(bonus?dice(c,'bonus'):'')}</div>
    ${table(['Step','Points'],[['Starting total',s],['First two dice','+'+base],[base%2?'Odd sum':'Even sum',base%2?'−5':'+10'],['Double bonus','+'+bonus],['Before zero floor',raw],['New total',final],['Actual change',final-s]])}`;
  };
  document.querySelectorAll('.inputs input,.inputs select').forEach(el=>el.oninput=draw);
  $('throw').onclick=()=>{for(let i=0;i<3;i++)$('face'+i).value=1+Math.floor(Math.random()*6);draw()};draw();
}
function field(key,label,placeholder,rows=4){
  return `<label class="reflection">${esc(label)}<textarea id="${key}" rows="${rows}" maxlength="2400" placeholder="${esc(placeholder)}">${esc(rec(active)[key]||'')}</textarea></label>`;
}
function update(){
  save();if(!active||!$('sessionStatus'))return;
  $('sessionStatus').innerHTML=badge(active);
  if($('remaining')){
    const r=rec(active),targets=[['Do Now',r.choice===active.quiz[2],1],['Prediction',r.predicted,1],['Design notes',r.plan?.trim(),1],['Python tests',passed(r),2],['Test evidence',r.result?.trim(),3],['Exit ticket',r.review?.trim(),3]];
    $('remaining').innerHTML=targets.map(([text,ok,n])=>`<a href="${link(active,n)}" class="${ok?'success':''}">${ok?'✓':'○'} ${text}</a>`).join(' ');
  }
}
function bindField(key,r){
  $(key).oninput=e=>{r[key]=e.target.value;r.date=day();update()};
}
function learn(l,r){
  const [q,options,answer,feedback]=l.quiz;
  $('stage').innerHTML=`<div class="grid"><section class="panel"><div class="eyebrow">DO NOW · 5 MIN</div>
  <fieldset class="question"><legend>${esc(q)}</legend>${options.split('|').map((x,i)=>`<label><input type="radio" name="recall" value="${i}" ${r.choice===i?'checked':''}>${esc(x)}</label>`).join('')}<div id="reply" role="status"></div></fieldset>
  <h2>Today’s idea</h2><p>${esc(l.teach)}</p><div class="tip"><strong>What you’ll build</strong>${esc(l.goal)}</div>
  <a href="#brief">Review the game rules →</a></section>
  <section class="panel"><div class="eyebrow">WORKED EXAMPLE · 10 MIN</div><h2>Predict the output</h2>
  ${codeHTML(l.example)}<label>What will Python print?<input id="guess" autocomplete="off" maxlength="120" value="${esc(r.guess||'')}"></label>
  <div class="row actions"><button id="tryExample">Run example</button><button class="secondary" id="predict">Check prediction</button></div><div id="prediction" role="status"></div><div id="exampleLog" role="status"></div>
  <details><summary>Walk through the code</summary><p>${esc(l.explain)}</p></details></section></div>
  <section class="panel"><div class="eyebrow">DESIGN · 10 MIN</div><h2>Plan before coding</h2><p>${esc(l.plan)}</p>
  ${field('plan','Your design','Use pseudocode, a text trace or a written plan. If you sketch on paper, record your key decisions here.')}
  <small>Your teacher reviews written evidence. The lab checks that it has been recorded.</small></section>`;
  const showRecall=()=>{
    if(r.choice!==undefined)$('reply').innerHTML=note(r.choice===answer?'good':'bad',(r.choice===answer?'Correct. ':'Try again. ')+feedback);
  };
  document.querySelectorAll('[name=recall]').forEach(el=>el.onchange=()=>{r.choice=+el.value;showRecall();update()});
  showRecall();
  const showGuess=()=>{$('prediction').innerHTML=note(r.predicted?'good':'bad',r.predicted?'Correct. '+l.explain:'Check the example again. Include spaces and punctuation exactly as Python prints them.')};
  if(r.predicted!==undefined)showGuess();
  $('guess').oninput=e=>{r.guess=e.target.value;delete r.predicted;$('prediction').innerHTML='';update()};
  $('predict').onclick=()=>{r.predicted=$('guess').value.trim()===l.prediction;showGuess();update()};
  $('tryExample').onclick=async e=>{
    const btn=e.currentTarget,box=$('exampleLog');btn.disabled=true;box.textContent='Running Python…';
    try{const [out]=await runPython(l.example);box.innerHTML=out.error?note('bad',out.error):`<h3>Python output</h3>${codeHTML(out.log.trim())}<p>${esc(l.explain)}</p>`;}
    catch(error){box.innerHTML=note('bad',error.message)}finally{btn.disabled=false}
  };
  bindField('plan',r);
}


function editor(code){
  return `<div class="edit"><div class="editorHead"><label for="src">Python · current function</label><small>Ctrl + Enter to run</small></div>
  <div class="source" style="--lines:12"><div class="nums" aria-hidden="true"></div><div class="layer"><pre aria-hidden="true"></pre><textarea aria-label="Python code" id="src" wrap="off" maxlength="14000" spellcheck="false" autocorrect="off" autocapitalize="off">${esc(code)}</textarea></div></div></div>`;
}
function wireEditor(l,r){
  const el=$('src'),pre=el.previousElementSibling,nums=el.closest('.edit').querySelector('.nums');
  const sync=()=>{pre.scrollLeft=el.scrollLeft;pre.scrollTop=el.scrollTop;nums.scrollTop=el.scrollTop};
  const paint=()=>{pre.innerHTML=colour(el.value)+'\n';nums.textContent=el.value.split('\n').map((_,i)=>i+1).join('\n')+'\n';sync()};
  const change=()=>{
    r.code=el.value;r.date=day();delete r.tests;delete data.integrated;
    $('report').innerHTML='';$('runLog').innerHTML='';paint();update();
  };
  el.oninput=change;el.onscroll=sync;paint();
  function insert(text){el.setRangeText(text,el.selectionStart,el.selectionEnd,'end');change();el.focus()}
  el.onkeydown=e=>{
    if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();$('run').click();return;}
    if(e.key==='Tab'&&!e.shiftKey){e.preventDefault();insert('    ');return;}
    if(e.key==='Enter'){
      const line=el.value.slice(0,el.selectionStart).split('\n').pop();
      const spaces=line.match(/^ */)[0]+(line.trimEnd().endsWith(':')?'    ':'');
      if(spaces){e.preventDefault();insert('\n'+spaces);el.scrollTop=Math.max(el.scrollTop,(el.value.slice(0,el.selectionStart).split('\n').length+1)*24-el.clientHeight)}
    }
  };
  $('reset').onclick=()=>{if(confirm('Restore this function’s starter code? Your saved notes will stay.')){el.value=l.id===19?rec(byId(14)).code??l.starter:l.starter;change()}};
}
const summary=tests=>tests?tests.filter(t=>t.pass).length+' / '+tests.length:'Unchecked';
function details(t,open=false){
  return `<details class="check ${t.pass?'pass':'retry'}" ${open?'open':''}><summary>${t.pass?'✓ Pass':'× Retry'} · ${esc(t.label)}</summary>
    <code>${esc(t.call)}</code>
    ${t.rolls?'<p>Dice · '+esc(t.rolls.join(', ')||'none')+'</p>':''}
    ${t.inputs?'<p>Inputs · '+esc(t.inputs.map(x=>x||'↵').join(' · '))+'</p>':''}
    ${t.problem?note('bad',t.problem):''}
    <div class="grid compareOutput"><div><strong>Expected</strong><pre>${esc(t.expected)}</pre></div><div><strong>Actual</strong><pre>${esc(t.actual||'(no output)')}</pre></div></div></details>`;
}
function report(tests,l){
  if(!tests)return '';
  const first=tests.find(t=>!t.pass),ok=tests.filter(t=>t.pass);
  return `<section class="panel"><div class="row between"><h2>Test results</h2><strong class="score">${summary(tests)} passed</strong></div>
  ${note(ok.length?'good':'info','WWW · '+(ok.length?'Passed '+ok.slice(0,3).map(t=>t.label).join(', ')+(ok.length>3?' and '+(ok.length-3)+' more.':'.'):'Your first test run is recorded. No cases passed yet.'))}
  ${note(first?'bad':'info','HTI · '+(first?'Start with '+first.label+'. '+(first.problem.includes('SyntaxError')?'Check the colon, brackets and indentation.':l.hint):l.stretch))}
  ${tests.map(t=>details(t,t===first)).join('')}</section>`;
}
function testConfig(l){
  return `<details id="options"><summary>Choose a test or try your own inputs</summary>
  <label>Test scenario<select id="case">${l.tests.map((c,i)=>`<option value="${i}">${esc(c.label)}</option>`).join('')}</select></label>
  <label>Python expression<textarea id="call" rows="2" spellcheck="false"></textarea></label>
  <label id="rollBox">Dice in order · JSON list, or null for random<input id="rolls" spellcheck="false"></label>
  <label id="inputBox">Inputs · JSON list, use "" for Enter<textarea rows="2" id="keys" spellcheck="false"></textarea></label>
  <label id="fileBox">Starting scores.txt<textarea id="fileText" rows="3" spellcheck="false"></textarea></label>
  <label id="noneBox"><input type="checkbox" id="absent"> Start with a missing file</label>
  <small>Run code uses this setup. Mark my code uses all the original test cases. Individual runs leave your game history unchanged.</small></details>`;
}
function setupTest(l){
  function load(){
    const c=l.tests[+$('case').value];
    $('call').value=c.call;$('rolls').value=JSON.stringify(c.rolls??null);$('keys').value=JSON.stringify(c.inputs||[]);$('fileText').value=c.file||'';$('absent').checked=c.file===null;
    $('inputBox').hidden=!c.inputs;$('rollBox').hidden=!c.rolls;$('fileBox').hidden=$('noneBox').hidden=c.file===undefined;
    $('runLog').innerHTML='';
  }
  $('case').onchange=load;load();
}
function readCase(){
  const inputs=JSON.parse($('keys').value),rolls=JSON.parse($('rolls').value);
  if(!Array.isArray(inputs)||inputs.some(v=>typeof v!=='string'))throw Error('Inputs must be a list of strings, for example ["PIP", "2085"].');
  if(rolls!==null&&(!Array.isArray(rolls)||rolls.some(v=>!Number.isInteger(v)||v<1||v>6)))throw Error('Use a list such as [1, 3] or null to roll randomly.');
  return {call:$('call').value,inputs,rolls,file:$('absent').checked?null:$('fileText').value,seed:Math.floor(Math.random()*100000)};
}
function build(l,r){
  $('stage').innerHTML=`<div class="grid workspace"><section class="panel">
  <div class="eyebrow">INDEPENDENT TASK · 25 MIN</div><h2>${esc(l.signature)}</h2>
  <p>${esc(l.goal)}</p>${l.id===3||l.id===4||l.id===18||l.id===20?accounts:''}
  ${l.deps?note('info',l.deps):''}
  <p class="muted">Keep the supplied function name. Earlier functions are provided during these checks. My game combines your own code.</p>
  <details><summary>Stuck? Get some help here…</summary>
  <details class="hint"><summary>Hint 1 · A starting point</summary>${esc(l.hint)}</details>
  <details class="hint"><summary>Hint 2 · Pseudocode</summary>${codeHTML(l.pseudo)}</details>
  <details class="hint"><summary>Worked solution</summary><p>Compare this with your attempt. Explain any change in your own words.</p>${codeHTML(l.model)}</details>
  <small>Opening a hint records the support used.</small></details>
  <details><summary>Stretch task</summary>${esc(l.stretch)}</details>
  <details><summary>Editor help</summary><p>Four spaces indent a block. Tab inserts four spaces. Shift + Tab leaves the editor. Use Ctrl + Enter to run your current test. The browser runs MicroPython with standard Python syntax for this project.</p></details></section>
  <section class="panel work"><div class="row between"><h2>Your function</h2><button class="link" id="reset">Reset starter</button></div>
  ${editor(draft(l))}<div class="row between actions"><button class="secondary" id="run">▷ Run code</button><button id="mark">Mark my code ✓</button></div>
  ${testConfig(l)}<div id="runLog" role="status"></div></section></div><div id="report" role="status">${report(r.tests,l)}</div>`;
  document.querySelectorAll('.hint').forEach((d,i)=>d.ontoggle=()=>{if(d.open){r.hint=Math.max(r.hint||0,i+1);save()}});
  wireEditor(l,r);setupTest(l);
  const el=$('src'),box=$('runLog'),out=$('report'),mark=$('mark'),run=$('run');
  run.onclick=async()=>{
    run.disabled=true;box.textContent='Running Python…';
    const code=el.value;
    try{
      const c=readCase(),[result]=await runPython(isolated(l,code),[c]);
      if(code!==el.value)return;
      const problem=result.error||(result.prompt!==null?'More input needed for '+result.prompt+'. Add values under test settings.':'');
      box.innerHTML=`<h3>${esc(c.call)}</h3>${problem?note('bad',problem):''}${result.log?codeHTML(result.log.trim()):''}
      ${!problem?note('info','Returned '+pyValue(result.value)):''}${c.file!==result.file?'<b>scores.txt</b>'+codeHTML(result.file||''):''}`;
    }catch(e){box.innerHTML=note('bad',e.message)}finally{run.disabled=false}
  };
  mark.onclick=async()=>{
    mark.disabled=true;mark.textContent='Checking…';const code=el.value;
    try{
      const tests=await markCode(l,code);
      if(code!==el.value||!out.isConnected)return;
      r.tests=tests;r.code=code;r.date=day();r.attempts=(r.attempts||0)+1;
      const failed=tests.find(t=>!t.pass);
      if(failed&&!r.firstFault)r.firstFault=failed.label+' · '+failed.problem.slice(-250);
      delete data.integrated;
      out.innerHTML=report(tests,l);update();out.scrollIntoView({block:'start'});
    }catch(e){out.innerHTML=note('bad',e.message)}
    finally{mark.disabled=false;mark.textContent='Mark my code ✓'}
  };
}
function reflect(l,r){
  $('stage').innerHTML=`<div class="grid"><section class="panel"><div class="eyebrow">TEST AND REFINE · 5 MIN</div>
  <h2>Record your evidence</h2><p>${esc(l.trial)}</p>${note('info','Latest automatic result · '+summary(r.tests)+(r.firstFault?'\nFirst issue · '+r.firstFault:''))}
  ${field('result','What did you test and improve?','Give the input, expected and actual output. Describe your change and the result of a re-test.')}
  <button class="secondary" id="addCase">Add a test to my portfolio</button></section>
  <section class="panel"><div class="eyebrow">EXIT TICKET · 5 MIN</div><h2>${esc(l.exit)}</h2>
  ${field('review','Your explanation','Use a specific example from your program.')}
  <div class="tip"><strong>Stretch task</strong>${esc(l.stretch)}</div>
  <button id="evidence">Print this hour’s evidence</button></section></div>
  <section class="panel"><h3>Session checklist</h3><div id="remaining" class="row"></div><p class="muted">Notes are checked for completion. Your teacher reviews their quality.</p></section>`;
  bindField('result',r);bindField('review',r);
  $('addCase').onclick=()=>testDialog(l.id);
  $('evidence').onclick=()=>printDialog(l);
}
function session(l,step){
  active=l;data.last=l.id;
  const r=data.records[l.id]??={};r.visited=true;r.step=step;
  const tabs=['Learn and plan','Code and test','Review and improve'];
  content.innerHTML=`<div class="row between crumbs"><a href="#course">← Course</a>
  <select id="jump" aria-label="Choose a session">${work.map(s=>`<option value="${s.id}" ${s===l?'selected':''}>${pad(s.id)} · ${esc(s.title)}</option>`).join('')}</select>
  <div class="row"><button id="copy" class="link">Copy link</button><button id="print" class="link">Print evidence</button></div></div>
  <div class="eyebrow">HOUR ${pad(l.id)} / 20 &nbsp; · &nbsp; OCR J277 ${l.spec}</div>
  <div class="row between"><h1>${esc(l.title)}</h1><span id="sessionStatus"></span></div>
  <nav class="steps" aria-label="Session stages">${tabs.map((t,i)=>`<a href="${link(l,i+1)}" ${step===i+1?'aria-current="step"':''}><b>${i+1}</b>${t}</a>`).join('')}</nav><div id="stage"></div>
  <div class="row between footnav"><a class="btn secondary" href="${step===1?'#course':link(l,step-1)}">← ${step===1?'Course':tabs[step-2]}</a>
  <a class="btn" href="${step<3?link(l,step+1):l.id<20?link(byId(l.id+1),1):'#game'}">${step<3?tabs[step]:l.id<20?'Next hour':'Test my game'} →</a></div>`;
  $('jump').onchange=e=>location.hash=link(byId(+e.target.value));
  $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);say('Link copied for this step.')}catch{prompt('Copy the link',location.href)}};
  $('print').onclick=()=>printDialog(l);
  [learn,build,reflect][step-1](l,r);update();
}
function route(){
  active=null;view++;
  const [page,id,step]=location.hash.slice(1).split('/');
  const tabs={course:'Course',brief:'Game brief',game:'My game',portfolio:'Portfolio',teacher:'Teacher guide'};
  const name=Object.hasOwn(tabs,page)?page:'course';
  $('nav').innerHTML=Object.entries(tabs).map(([key,t])=>`<a href="#${key}" ${key===name?'aria-current="page"':''}>${t}</a>`).join('');
  if(page==='hour'&&byId(Number(id)))session(byId(Number(id)),[1,2,3].includes(+step)?+step:1);
  else ({course:home,brief,game,portfolio,teacher})[name]();
  document.title=(active?active.title:tabs[name])+' | Python Project Lab · KNGS';
  content.focus({preventScroll:true});window.scrollTo(0,0);
}
document.querySelector('.skip').onclick=e=>{e.preventDefault();content.focus()};
addEventListener('hashchange',route);
addEventListener('DOMContentLoaded',()=>{save();route()});


