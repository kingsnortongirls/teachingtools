// Trusted course content only. Never feed student code or backups to this script.
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const vm=require('node:vm');
const {execFileSync}=require('node:child_process');
const assert=require('node:assert/strict');
const code=['project.js','sessions.js','runner.js'].map(f=>fs.readFileSync(path.join(__dirname,f),'utf8')).join('\n');
const {work,isolated,checkCase,projectSource,HARNESS}=vm.runInNewContext(code+'\n;({work,isolated,checkCase,projectSource,HARNESS})');
const checks=[];
assert.equal(work.length,20);
for (const l of work){
  assert.equal(l.quiz[1].split('|').length,3);
  assert.ok(l.hint&&l.pseudo&&l.trial&&l.plan&&l.exit&&l.example&&l.teach);
  checks.push({source:l.example,c:{},id:l.id,type:'example'});
  for(const c of l.tests) checks.push({source:isolated(l,l.model),c,id:l.id,type:'model'});
}
const complete=projectSource(work.map(l=>l.model),'');
for(const c of work[19].tests)checks.push({source:complete,c,id:20,type:'combined'});
const py=String.raw`
import contextlib, io, json, os, sys, traceback
payload=json.load(sys.stdin)
results=[]
for case in payload['cases']:
    c=case['c']
    if os.path.exists('scores.txt'):
        os.remove('scores.txt')
    if c.get('file','') is not None:
        with open('scores.txt','w') as f:
            f.write(c.get('file',''))
    cfg={'inputs':c.get('inputs',[]),'rolls':c.get('rolls'),'seed':c.get('seed',1234)}
    env={'_source':case['source'],'_call':c.get('call','None'),'_options':json.dumps(cfg)}
    buf=io.StringIO()
    with contextlib.redirect_stdout(buf):
        exec(payload['harness'],env)
    saved=open('scores.txt').read() if os.path.exists('scores.txt') else None
    results.append(dict(log=buf.getvalue(),file=saved,value=json.loads(env['_result']),
        count=env['_used'],reads=env['_reads'],prompt=env['_prompt'],error=''))
print(json.dumps(results))
`;
const cwd=fs.mkdtempSync(path.join(os.tmpdir(),'five-rounds-'));
try{
  const payload={cases:checks,harness:HARNESS.replace('_os.chdir("/")','')};
  const results=JSON.parse(execFileSync('python3',['-c',py],{cwd,input:JSON.stringify(payload),encoding:'utf8',timeout:10000}));
  assert.equal(results.length,checks.length);
  checks.forEach(({c,type,id},i)=>{
    if(type==='example')assert.equal(results[i].log.trim(),work[id-1].prediction,'Example '+id);
    else {
      const result=checkCase(c,results[i]);
      assert.ok(result.pass,JSON.stringify(result));
    }
  });
  console.log('Passed '+checks.length+' checks including all examples, individual cases and full sessions.');
} finally {
  fs.rmSync(cwd,{recursive:true,force:true});
}
