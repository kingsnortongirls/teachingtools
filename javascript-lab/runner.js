// Student code only runs in a disposable worker inside an opaque-origin frame.
// The parent owns the expected answers. Only string/number results cross back.
function studentWorker() {
  const send = self.postMessage.bind(self);
  const clip = x => String(x).slice(0,1500);
  self.onmessage = ({data:{code,io,sets}}) => {
    function execute(values) {
      try {
        let written = '', notices = '', log = '';
        const nodes = Object.create(null);
        const callbacks = Object.create(null);
        function element(id, value='', label='') {
          let text = label;
          nodes[id] = {
            id, value:String(value), style:{},
            get textContent(){ return text; }, set textContent(x){text=clip(x);},
            get innerText(){ return text; }, set innerText(x){text=clip(x);},
            get innerHTML(){ return text; }, set innerHTML(x){text=clip(x);},
            addEventListener(event,f){ if(event==='click')callbacks[id]=f; }
          };
        }
        element('result');
        if(io.play) io.nodes.forEach(n=>element(n.id,n.value,n.text));
        else if(!io.name) io.fields.forEach((id,i)=>element(id,values[i]));
        function lookup(id) {
          if(!Object.hasOwn(nodes,id)) throw Error('No element with id "' + clip(id) + '". Check its spelling and capitalisation.');
          return nodes[id];
        }
        const doc = {
          getElementById:lookup, querySelector:q=>lookup(q.replace(/^#/,'')),
          write:x=>{written=clip(written+String(x));}
        };
        const alert = x=>{ notices=clip(notices+(notices?'\n':'')+String(x)); };
        const out = {log:(...args)=>{log=clip(log+(log?'\n':'')+args.join(' '));}};
        const call = io.name ? '\nreturn '+io.name+'(...__inputs);' : '';
        const run = new Function('document','alert','console','__inputs','"use strict";\n'+code+call);
        const returned = run(doc,alert,out,values);
        if(io.click) {
          const button = lookup(io.click);
          const handler = callbacks[io.click] || button.onclick;
          if(typeof handler==='function') handler.call(button,{target:button,preventDefault(){}});
          else throw Error('No click handler found on #' + io.click);
        }
        const page = clip(nodes.result.textContent);
        const actual = io.name ? (typeof returned==='number' ? returned : clip(returned)) :
          io.channel==='alert' ? notices : page;
        const elements = io.play ? io.nodes.map(({id})=>({id,text:clip(nodes[id].textContent),
          value:clip(nodes[id].value),style:JSON.stringify(nodes[id].style).slice(0,1500)})) : [];
        return {actual, page, notices, written, log, elements};
      } catch(e) {
        return {error:clip(e.name+': '+e.message)};
      }
    }
    send(sets.map(execute));
  };
}
function runBridge(source) {
  window.onmessage = e => {
    if (e.source!==parent || !e.ports[0]) return;
    const port = e.ports[0];
    let worker, timer, address;
    function finish(message) {
      clearTimeout(timer);
      if(worker) worker.terminate();
      if(address) URL.revokeObjectURL(address);
      port.postMessage(message);
      port.close();
    }
    try {
      address = URL.createObjectURL(new Blob([source],{type:'text/javascript'}));
      worker = new Worker(address);
      worker.onmessage = e => finish(e.data);
      worker.onerror = () => finish('The worker stopped. Check your code and try again.');
      timer=setTimeout(()=>finish('Time limit reached. Check that your loop updates its counter and has a stopping condition.'),1400);
      worker.postMessage(e.data);
    } catch { finish('This browser blocked the code runner. Allow local web workers and try again.'); }
  };
}
function runCode(code,io,sets) {
  return new Promise((resolve,reject)=>{
    const frame = document.createElement('iframe');
    frame.hidden=true;
    frame.sandbox='allow-scripts';
    frame.title='Temporary JavaScript runner';
    const channel = new MessageChannel();
    const timeout=setTimeout(()=>finish('The runner did not respond. Try reloading the lab.'),4200);
    function finish(message) {
      clearTimeout(timeout);
      frame.remove();
      channel.port1.close();
      if(!Array.isArray(message) || message.length!==sets.length ||
          message.some(r=>!r || typeof r!=='object')) {
        reject(Error(typeof message==='string'?message:'Unexpected output from the runner.'));
      } else resolve(message);
    }
    channel.port1.onmessage = e=>finish(e.data);
    frame.onload=()=>frame.contentWindow.postMessage({code,io,sets},'*',[channel.port2]);
    frame.srcdoc = `<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; worker-src blob:; connect-src 'none'; base-uri 'none'; form-action 'none'"><script>(${runBridge})(${JSON.stringify('('+studentWorker+')()')})<\/script>`;
    document.body.append(frame);
  });
}
async function evaluateLesson(lesson,code) {
  const cases = [...lesson.cases,lesson.extra()];
  const results = await runCode(code,lesson.io,cases);
  const tests = cases.map((args,i)=>{
    const expected = lesson.answer(...args);
    const {actual,error} = results[i];
    const pass = !error && (lesson.io.name ? expected===actual :
      String(expected).trim()===String(actual).trim());
    return {args,expected,actual,error,pass};
  });
  if(lesson.id===20){
    let index=0;
    const criteria=bookingTests.map(([label,set,hint],i)=>{
      const group = tests.slice(index,index+set.length+(i===5?1:0));
      index+=set.length;
      return {label,hint,pass:group.every(t=>t.pass)};
    });
    return {tests,criteria,score:criteria.filter(c=>c.pass).length,max:criteria.length};
  }
  return {tests,score:tests.filter(t=>t.pass).length,max:tests.length};
}
