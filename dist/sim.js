import {init,perform,finished,stages,examples,expressions,suggestion,metrics,course} from './model.js'
import {screen,os,highlight,B,escape as h,services} from './screens.js'
import {icon as I} from './icons.js'

const $=selector=>document.querySelector(selector)
const app=()=>$('#sim')
export function createSimulator({state,persist,dialog,toast,refreshRail}){
 const current=()=>{
  const n=state().index+1
  const simulations=state().simulations??={}
  return simulations[n]??=init(n)
 }
 let commandIndex=0
 const counts=()=>Object.values(state().simulations||{}).filter(finished).length
 const status=n=>{
  const s=state().simulations?.[n]
  return s?finished(s)?'Complete':s.step+' of '+stages[n].length+' steps':'Not started'
 }
 function redraw(scroll=false){
  const s=current()
  persist()
  app().outerHTML=screen(s)
  const box=$('#code')
  if(box&&s.positions?.[s.file]){box.scrollTop=s.positions[s.file];sync(box)}
  const log=$('#term-log')
  if(log)log.scrollTop=log.scrollHeight
  if(scroll){
   const top=$('.guidance').getBoundingClientRect().top
   if(top<0||top>innerHeight*0.6)$('.guidance').scrollIntoView({block:'start'})
  }
 }
 function updateCode(t){
  $('#paint').innerHTML=highlight(t.value)
  $('#linenos').textContent=t.value.split('\n').map((_,i)=>i+1).join('\n')
  sync(t)
 }
 function sync(t){
  $('#paint').style.transform='translate('+(-t.scrollLeft)+'px,'+(-t.scrollTop)+'px)'
  $('#linenos').style.transform='translateY('+(-t.scrollTop)+'px)'
  $('#paint').style.clipPath='inset(0 0 0 '+Math.max(0,t.scrollLeft)+'px)'
 }
 document.addEventListener('scroll',e=>{if(e.target.id==='code'&&e.target.isConnected){sync(e.target);const s=current();(s.positions??={})[s.file]=e.target.scrollTop}},true)
 function input(t){
  const s=current()
  if(t.id==='code'){
   s.files[s.file]=t.value;s.valid=false;updateCode(t)
   if(s.n===3&&!s.step&&$('.aws .callout'))$('.aws .callout').remove()
  }else if(t.dataset.field){
   s[t.dataset.field]=t.type==='checkbox'?t.checked:t.value
   if(t.dataset.field==='volume')$('#vol').textContent=t.value
  }else if(t.id==='line')s.line=t.value
  else return
  persist()
 }
 function search(t){
   const list=$('.slist')
   list.hidden=false
   let any=false
   for(const el of list.querySelectorAll('button')){
    el.hidden=!el.textContent.toLowerCase().includes(t.value.toLowerCase())
    if(!el.hidden)any=true
   }
   list.querySelector('p').hidden=any
 }
 document.addEventListener('input',e=>{
  if(!app()||!app().contains(e.target))return
  if(e.target.id==='svsearch')return search(e.target)
  if(current().error&&e.target.id!=='line'){current().error='';$('#sim-message').innerHTML=''}
  input(e.target)
 })
 document.addEventListener('focusin',e=>{if(e.target.id==='svsearch')search(e.target)})
 document.addEventListener('change',e=>{
  const t=e.target
  if(!app()||!app().contains(t)||!t.dataset.field)return
  input(t)
  if(['size','ssh','metric','by','grain'].includes(t.dataset.field))redraw()
 })
 document.addEventListener('keydown',e=>{
  if(!app())return
  if(e.key==='Escape'&&!$('dialog[open]')){
   if($('.slist')&&!$('.slist').hidden){$('.slist').hidden=true;return}
   if(document.body.classList.contains('full-lab'))expand()
  }
  if(e.target.id==='svsearch'&&e.key==='Enter')$('.slist button:not([hidden])')?.click()
  if(e.target.id==='line'&&['ArrowUp','ArrowDown'].includes(e.key)){
   const s=current(),hist=s.history||[]
   e.preventDefault()
   commandIndex=Math.min(hist.length,Math.max(0,commandIndex+(e.key==='ArrowUp'?1:-1)))
   e.target.value=hist[hist.length-commandIndex]||''
   input(e.target);return
  }
  if(e.target.id!=='code')return
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s'){e.preventDefault();persist();toast('Draft saved in this browser')}
  if(e.key==='Tab'&&!e.shiftKey){const t=e.target;e.preventDefault();t.setRangeText('  ',t.selectionStart,t.selectionEnd,'end');input(t)}
 })
 function expand(){
   const full=document.body.classList.toggle('full-lab')
   const btn=$('[data-sim="expand"]')
   btn.title=full?'Exit full screen':'Full screen'
   btn.ariaLabel=btn.title;btn.innerHTML=I(full?'shrink':'expand',17)
   if(full)$('#studybox').scrollTop=0
 }
 function showState(s){
  const text=s.n===5?s.resources.length?s.resources.join('\n')+'\n\nName = exam-v'+s.version+'\nRegion = ap-south-1':'No resources in state.':
    (s.cmd<1?'No images built.':'Machine A · exam-web:v1'+(s.cmd>1?' · exam-a running':'')+(s.cmd>4?'\nDocker Hub · demo/exam-web:v1':'')+(s.cmd>5?'\nMachine B · demo/exam-web:v1':'')+(s.cmd>6?' · exam-b '+(s.cmd>9?'removed':s.cmd>8?'stopped':s.paused?'paused':'running'):''))
  dialog(s.n===5?'Terraform state':'Docker resources','<p>Simulated resources in this practical</p><pre class="readout">'+h(text)+'</pre>')
 }
 function resetBox(file){
  dialog(file?'Restore starter file?':'Reset simulator?',`<p>${file?'Replace the active file with the original exercise template.':'Start this simulation again, including its draft files and actions. Your notes, checklist, recall answers, readiness and viva progress stay intact.'}</p>
   <div class="dialogfoot"><button class="secondary" data-act="close">Cancel</button>${B(file?'confirm-file':'confirm',file?'Restore file':'Reset simulator','primary')}</div>`)
 }
 function action(name){
  const [a,k]=name.split(':'),s=current()
  if(a==='services')return dialog('AWS services in INT378','<div class="servicedialog">'+services()+'</div>')
  if(a==='account')return dialog('Student · simulated account','<p>Fictional account 123456789012. This lab uses example identities. No AWS account is linked.</p>')
  if(a==='cloudshell')return dialog('CloudShell · Simulation','<p>Read-only example for this training account. The guided shell for EC2 opens after launch.</p><pre class="readout">$ aws sts get-caller-identity\nAccount   123456789012\nRole      Student</pre>')
  if(a==='reset'||a==='restore')return resetBox(a==='restore')
  if(a==='expand')return expand()
  if(a==='state')return showState(s)
  if(a==='save'){persist();return toast('Draft saved in this browser')}
  if(a==='terminal')return ($('#line')||$('#term-log')).focus()
  if(a==='find')return dialog('Find in '+h(s.file),'<div class="finder"><input aria-label="Find text" placeholder="Find text in this file" autocomplete="off" id="find-text">'+B('match','Find','primary')+'</div><p id="notfound" role="status"></p>')
  if(a==='match'){
   const q=$('#find-text').value,t=$('#code'),ix=t.value.toLowerCase().indexOf(q.toLowerCase())
   if(!q||ix===-1){$('#notfound').textContent='No match. Try another term.';return}
   $('#modal').close();t.focus();t.setSelectionRange(ix,ix+q.length)
   t.scrollTop=(t.value.slice(0,ix).split('\n').length-3)*parseFloat(getComputedStyle(t).lineHeight)
   return
  }
  if(a==='run'){
   const r=s.runs[Number(k)]
   return dialog('Build #'+(s.runs.length-Number(k)),'<p>'+h(r.why)+'</p><pre class="readout">'+r.names.map((v,i)=>h(v)+' · '+(r.idx<0||i<r.idx?'passed':r.idx===i?'failed':'skipped')).join('\n')+'</pre>')
  }
  if(a==='suggest'){
   const t=$('#line')
   t.value=suggestion(s);input(t);t.focus();t.setSelectionRange(t.value.length,t.value.length);return
  }
  if(a==='hint'){s.hint=!s.hint;redraw();return}
  s.error=''
  let top=false
  if(a==='confirm'||a==='confirm-file'){
    $('#modal').close()
    if(a==='confirm'){state().simulations[s.n]=init(s.n);refreshRail();top=true}
    else {s.files[s.file]=init(s.n).files[s.file];s.valid=false}
  }else if(a==='tree')s.hideTree=!s.hideTree
  else if(a==='ami')s.ami=os[Number(k)]
  else if(a==='file')s.file=Object.keys(s.files)[Number(k)]
  else if(a==='event')s.event=examples(10)[k==='api'?'api-event.json':'event.json']
  else if(a==='insert'){
    if(!s.files['stack.yaml'].includes('Key: Course'))s.files['stack.yaml']=s.files['stack.yaml'].replace('Outputs:',course+'\nOutputs:')
  }else if(a==='query')s.expr=expressions[Number(k)]
  else if(a==='fill-query'){
    s.expr=expressions[metrics.indexOf(s.metric)]
    if(s.metric==='Network')s.second=expressions[4]
  }else{
    const before=s.step
    if(a==='cmd'){
     commandIndex=0
     const typed=$('#line').value.trim()
     if(typed&&typed.length<=200)s.history=[...(s.history||[]).slice(-19),typed]
    }
    try{
     perform(s,a,$('#line')?.value||'')
     s.line=''
     if(before!==s.step){s.hint=false;top=true}
     if(finished(s)){refreshRail();toast('Simulation complete · Saved to Progress')}
    }catch(e){
     s.error=e.message
     if(a==='cmd'){s.log=[...s.log.slice(-35),'Error · '+e.message];s.line=''}
     top=true
    }
  }
  redraw(top)
  if(a==='cmd'&&!s.error&&$('#line')){
   $('#line').focus({preventScroll:true})
   if(!top||$('#line').getBoundingClientRect().top>innerHeight-45)$('#line').scrollIntoView({block:'nearest'})
  }
  if(a==='query'&&$('#sim textarea'))$('#sim textarea').focus({preventScroll:true})
 }
 document.addEventListener('submit',e=>{if(e.target.id==='shell'){e.preventDefault();action('cmd')}})
 document.addEventListener('click',e=>{
  if(!app())return
  const list=$('.slist')
  if(list&&!e.target.closest('.slist,.service-search'))list.hidden=true
  const b=e.target.closest('[data-sim]')
  if(b&&!b.disabled)action(b.dataset.sim)
 })
 return {view:()=>screen(current()),status,counts}
}

