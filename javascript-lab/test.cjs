// Run with node javascript-lab/test.cjs. Only run the trusted, bundled examples.
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const assert = require('node:assert/strict');
const files = ['course.js','runner.js'].map(file=>fs.readFileSync(path.join(__dirname,file),'utf8'));
const api = vm.runInNewContext(files.join('\n')+`
  // Use the same message protocol and lesson logic without the browser frame.
  runCode = async (code,io,sets)=>{
    let results;
    const save = self.postMessage;
    self.postMessage = value=>{results=value};
    studentWorker();
    self.onmessage({data:{code,io,sets:JSON.parse(JSON.stringify(sets))}});
    self.postMessage=save;
    return results;
  };
  ({lessons,run:runCode,mark:evaluateLesson});
`,{self:{}});
async function check(){
  const {lessons,run,mark}=api;
  assert.equal(lessons.length,20);
  let count=0;
  for(const lesson of lessons){
    assert.ok(lesson.demo.every(([line,note])=>line&&note),lesson.title);
    assert.equal(lesson.exam.length,2);
    for(const [,options,right,reason] of [lesson.predict,...lesson.exam]){
      const choices=options.split(/(?<![|])[|](?![|])/);
      assert.equal(choices.length,3,lesson.title);
      assert.ok(choices[right]&&reason,lesson.title);
    }
    assert.equal(lesson.guided[1].match(/«[^»]+»/g).length,2);
    const [demo]=await run(lesson.code,lesson.demoIO,[lesson.sample]);
    assert.ok(!demo.error,lesson.title+' '+demo.error);
    const result=await mark(lesson,lesson.solution);
    assert.equal(result.score,result.max,lesson.title);
    count+=result.tests.length;
    for (const code of [lesson.start,'','const = ;']){
      const r=await mark(lesson,code);
      assert.ok(r.score<r.max,lesson.title);
    }
    for(let i=0;i<20;i++){
      const args=lesson.extra();
      const [out]=await run(lesson.solution,lesson.io,[args]);
      const expected=lesson.answer(...args);
      assert.equal(out.actual,lesson.io.name?expected:String(expected),lesson.title);
    }
  }
  const wrong=await mark(lessons[7],lessons[7].solution.replaceAll('>=','>'));
  assert.equal(wrong.tests.filter(t=>!t.pass).length,2);
  const alt=await mark(lessons[13],'function passes(scores){return scores.filter(x=>x>=50).length}');
  assert.equal(alt.score,alt.max);
  const film=lessons[19];
  assert.equal(film.answer('2,10,5'),'£81');
  assert.equal(film.answer('10,10'),'£92');
  assert.equal(film.answer('2,0,5'),'Invalid');
  const missed=await mark(film,film.solution.replace('>= 10','> 10'));
  assert.equal(missed.criteria[2].pass,false);
  console.log(lessons.length+' lessons, '+count+' cases plus 400 extra inputs passed.');
}
check().catch(e=>{console.error(e);process.exitCode=1});
