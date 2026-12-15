'use strict';
// Each run gets a fresh worker inside an iframe with an opaque origin.
// The parent supplies the interpreter and the virtual scores file. No external CDN.
let runtimeFiles;
function fetchRuntime(){
  if(!runtimeFiles)runtimeFiles=Promise.all(['mjs','wasm'].map(async ext=>{
    const res=await fetch('runtime/micropython.'+ext);
    if(!res.ok)throw Error('Python could not load. Refresh this page or use the downloaded .py file.');
    return ext==='mjs'?res.text():res.arrayBuffer();
  })).catch(e=>{runtimeFiles=null;throw e});
  return runtimeFiles;
}
function pythonWorker(){
  self.onmessage=async ({data})=>{
    const respond=self.postMessage.bind(self);
    try {
      const url=URL.createObjectURL(new Blob([data.wasm],{type:'application/wasm'}));
      let log='';
      const write=s=>{if(log.length<15000)log+=s.slice(0,15000)+'\n'};
      const mp=await loadMicroPython({url,stdout:write,stderr:write,heapsize:2097152});
      URL.revokeObjectURL(url);
      const results=[];
      for(const c of data.tests){
        log='';
        const fs=mp.FS;
        if(fs.analyzePath('/scores.txt').exists)fs.unlink('/scores.txt');
        if(c.file!==null)fs.writeFile('/scores.txt',c.file||'');
        const config={inputs:c.inputs||[],rolls:c.rolls??null,seed:c.seed||1234};
        mp.globals.set('_options',JSON.stringify(config));
        mp.globals.set('_source',data.source);
        mp.globals.set('_call',c.call||'None');
        let error='',value=null;
        try{
          mp.runPython(data.harness);
          value=JSON.parse(mp.globals.get('_result'));
        }catch(e){error=String(e.message||e).slice(-1300)}
        const prompt=mp.globals.get('_prompt');
        const file=fs.analyzePath('/scores.txt').exists ? fs.readFile('/scores.txt',{encoding:'utf8'}) : null;
        if(file && file.length>60000)throw Error('scores.txt exceeds the lab limit. Export your scores and start a new file.');
        results.push({log:log.slice(0,15000),value,file,prompt,error:prompt===null?error:'',
          count:mp.globals.get('_used'),reads:mp.globals.get('_reads')});
      }
      respond({results});
    } catch(e){respond({failure:String(e.message||e).slice(-500)})}
  };
}
const HARNESS=`import json as _json
import random as _random
import os as _os
_os.chdir("/")
_settings = _json.loads(_options)
_queue = _settings["inputs"]
_rolls = _settings["rolls"]
_random.seed(_settings["seed"])
_prompt = None
_used = 0
_reads = 0
def _input(label=""):
    global _prompt, _reads
    if _reads >= len(_queue):
        _prompt = str(label) or "Enter a value"
        raise EOFError("More input needed")
    v = _queue[_reads]
    _reads += 1
    print(str(label) + ("****" if "pin" in str(label).lower() else v))
    return v
def _roll():
    global _used
    if _used >= len(_rolls):
        raise ValueError("More dice requested than this test allows")
    _used += 1
    return _rolls[_used-1]
_scope = {"input":_input,"random":_random,"__name__":"__main__"}
exec(_source, _scope)
if _rolls is not None:
    _scope["roll"] = _roll
_result = _json.dumps(eval(_call, _scope))
`;
function broker(){
  window.onmessage=e=>{
    if(e.source!==parent||!e.ports[0])return;
    const port=e.ports[0];
    let worker,timer,url;
    function done(message){
      clearTimeout(timer);
      if(worker)worker.terminate();
      if(url)URL.revokeObjectURL(url);
      port.postMessage(message);port.close();
    }
    try{
      const {script,...data}=e.data;
      url=URL.createObjectURL(new Blob([script],{type:'text/javascript'}));
      worker=new Worker(url);
      worker.onmessage=event=>done(event.data);
      worker.onerror=()=>done({failure:'Could not start Python. This browser needs WebAssembly and local workers enabled.'});
      timer=setTimeout(()=>done({failure:'Stopped after four seconds. Does your loop change its counter or ask for fresh input?'}),4000);
      worker.postMessage(data);
    }catch(e){done({failure:String(e.message||e)})}
  };
}
async function runPython(source,tests=[{}]){
  const [lib,wasm]=await fetchRuntime();
  return new Promise((resolve,reject)=>{
    const frame=document.createElement('iframe');
    frame.hidden=true;frame.title='Python worker';frame.sandbox='allow-scripts';
    const channel=new MessageChannel();
    const timer=setTimeout(()=>finish({failure:'Runner unavailable. Reload the lab or use your desktop IDE.'}),7000);
    function finish({results,failure}){
      clearTimeout(timer);frame.remove();channel.port1.close();
      if(!Array.isArray(results)||results.length!==tests.length)reject(Error(failure||'Unexpected Python output.'));
      else resolve(results);
    }
    channel.port1.onmessage=({data})=>finish(data);
    // Use the pinned ES module as a classic blob worker inside the opaque frame.
    const runtime=lib.replace('export default _createMicroPythonModule;','')
      .replace('export async function loadMicroPython','async function loadMicroPython')
      .replaceAll('import.meta.url','self.location.href');
    const script='(async()=>{'+runtime+'\n;('+pythonWorker+')();})();';
    frame.onload=()=>frame.contentWindow.postMessage({source,tests,harness:HARNESS,wasm,script},'*',[channel.port2]);
    frame.srcdoc=`<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval' blob:; worker-src blob:; connect-src blob:; base-uri 'none'; form-action 'none'"><script>(${broker})();<\/script>`;
    document.body.append(frame);
  });
}
