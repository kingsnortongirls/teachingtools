(()=>{'use strict';
function init(){
 if(document.querySelector('.kngs-nav'))return;
 // Embedded modules inherit the studio's top-level navigation.
 if(window.self!==window.top)return;
 const script=document.querySelector('script[data-kngs-shell]');if(!script)return;
 const home=new URL('../',script.src),nav=document.createElement('nav');nav.className='kngs-nav';nav.setAttribute('aria-label','KNGS teaching tools navigation');
 const make=(tag,text,cls)=>{const el=document.createElement(tag);el.textContent=text;if(cls)el.className=cls;return el};
 const brand=make('a','','kngs-brand');brand.href=home.href;const mark=make('span','CS','kngs-mark');mark.setAttribute('aria-hidden','true');brand.append(mark,document.createTextNode('KNGS · Teaching Tools'));
 const actions=make('div','','kngs-actions'),status=make('span','','kngs-status');status.setAttribute('role','status');
 const back=make('a','⌂ All tools');back.href=home.href;
 const share=make('button','Copy link');share.type='button';share.onclick=async()=>{const href=location.href;try{await navigator.clipboard.writeText(href);status.textContent='Link copied';}catch{window.prompt('Copy this activity link',href)}};
 const full=make('button','Full screen');full.type='button';full.setAttribute('aria-pressed','false');full.hidden=!document.documentElement.requestFullscreen;
 const sync=()=>{const own=document.fullscreenElement===document.documentElement;full.textContent=own?'Exit full screen':'Full screen';full.setAttribute('aria-pressed',String(own))};
 full.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();sync()}catch{status.textContent='Full screen unavailable in this browser.'}};document.addEventListener('fullscreenchange',sync);
 actions.append(back,share,full,status);nav.append(brand,actions);document.body.prepend(nav);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();