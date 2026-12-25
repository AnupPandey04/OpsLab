import {practicals as labs} from './practicals.js'
import {questions as bank} from './questions.js'
import {createSimulator} from './sim.js'
import {badge,tool} from './screens.js'
import {icon} from './icons.js'

const units=['All units','Cloud infrastructure','Infrastructure as code','Agile and CI/CD','Monitoring and observability','DevSecOps and security','Cloud-native and cost']
const numeral=['','I','II','III','IV','V','VI']
const days=[
 {label:'Cloud, Docker and access',items:[1,2,4],units:[1,5],task:'Start with EC2 networking and IAM. Write the Dockerfile from memory. Explain how a role limits access and how to prevent secrets from entering a container image.',time:'2 h practicals · 1 h viva'},
 {label:'Infrastructure and delivery',items:[3,5,6,7],units:[2,3],task:'Write the YAML and HCL side by side. Compare a change set with a plan. Trace a Git push through Jenkins, then add the security checks in practical 7. Explain which failures prevent deployment.',time:'2 h 30 min practicals · 1 h viva'},
 {label:'Monitoring, Lambda and cost',items:[8,9,10,11],units:[4,6],task:'Sketch the monitoring data flow, write queries for all four metrics and explain an alert. Test the Lambda logic on paper and solve the budget example. End with one random practical and a mock viva.',time:'2 h practicals · 1 h viva · 30 min mock'}
]
const ids=bank.map((_,i)=>i)
const num=n=>String(n).padStart(2,'0')
const $=s=>document.querySelector(s)
const html=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
const btn=(key,content,cls='',props='')=>`<button type="button" class="${cls}" data-exam="${key}" ${props}>${content}</button>`
const glyph=(i,size=17)=>icon(i,size)
const titleUnit=u=>u?'Unit '+numeral[u]:'All units'
const mark=(name)=>`<span class="tag">${name}</span>`
const normal=v=>v.toLowerCase().trim().replace(/[ \t]+/g,' ').replace(/[.。]$/,'')
export const matches=(options,answer)=>options.split('|').some(o=>normal(o)===normal(answer))
function shuffle(values){
 const list=[...values]
 for(let i=list.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[list[i],list[j]]=[list[j],list[i]]
 }
 return list
}
export const mockSet=()=>shuffle(units.slice(1).flatMap((_,i)=>shuffle(ids.filter(j=>bank[j].unit===i+1)).slice(0,2)))
export function createExam({db,persist,dialog,toast,go,nav,progressBar}){
 const state=()=>db().exam??={index:0,checked:{},ready:{},recall:{},draft:{},rated:{},answers:{}}
 const sim=createSimulator({state,persist,dialog,toast,refreshRail})
 const count=(obj)=>Object.values(obj).filter(Boolean).length
 const known=(i)=>state().rated[i]==='known'
 const ready=()=>count(state().ready)
 const totals=()=>[ready(),count(state().recall),ids.filter(known).length]
 const selected=()=>labs[state().index]
 let pane='sim',filter='all',term='',unit=0,topic='',allOpen=false,mock=null
 const openQs=new Set()
 const docs=(p)=>`<div class="references">${glyph('book')} ${p.refs.map(([n,href])=>`<a href="${href}" target="_blank" rel="noopener noreferrer">${n}</a>`).join('')}</div>`
 const planButton=()=>btn('plan',glyph('calendar')+'3-day plan','smallbtn')
 function studyPlan(){
  dialog('Three-day revision plan',`<div class="exam-plan"><p>Each day covers two units. Try the practical without looking, verify each step, then answer the questions aloud.</p>
  ${days.map((d,i)=>`<section><div class="between">${mark('Day '+(i+1))}<small>${d.time}</small></div><h3>${d.label}</h3><p>${d.task}</p>
    <div class="planlinks">${d.items.map(n=>btn('choose:'+n,num(n)+' · '+labs[n-1].name,'smallbtn')).join('')}</div>
    <div class="planlinks">${d.units.map(n=>btn('unit:'+n,glyph('viva')+titleUnit(n)+' viva','alink')).join('')}</div>
  </section>`).join('')}
  <p><b>Final rehearsal</b> &nbsp; Give yourself 20 minutes for a practical. Write the aim, tools, procedure, configuration, expected output and cleanup. Explain one failure and the fix. Then try 12 viva questions with the answers hidden.</p>
  <div class="dialogfoot">${btn('random','Random practical','secondary')}${btn('mock','Start mock viva','primary')}</div></div>`,'study-modal')
 }
 function side(isViva){
  const n=isViva?ids.filter(known).length:ready(),total=isViva?bank.length:labs.length
  const items=isViva?units.map((name,i)=>{
   const group=ids.filter(j=>!i||bank[j].unit===i)
   return btn('unit:'+i,`<span class="unitid">${i?numeral[i]:glyph('layers',16)}</span><span>${name}</span><small>${group.filter(known).length}/${group.length}</small>`,'ex-item '+(unit===i?'chosen':''),unit===i?'aria-current="true"':'')
  }):labs.map((p,i)=>btn('choose:'+(i+1),`${badge(i+1)}<span>${p.name}</span>${state().ready[i]?glyph('circle',17):glyph('radio',16)}`,'ex-item '+(state().index===i?'chosen':''),state().index===i?'aria-current="true"':''))
  return `<div class="card exnav">
   <div class="pathhead"><div class="between"><h2>${isViva?'Viva syllabus':'Practicals'}</h2><strong>${n}/${total}</strong></div>
   ${progressBar(n,total)}<span class="muted">${isViva?'Questions marked known':'Marked ready for exam'}</span></div>
   <div class="ex-items">${items.join('')}</div>
   <div class="exfoot">${isViva?btn('review',glyph('reset')+'Review queue ('+ids.filter(i=>state().rated[i]==='review').length+')','alink'):btn('random',glyph('shuffle')+'Random practical','alink')}</div>
   </div>`
 }
 function rail(isViva){
  return `<aside class="examrail">${side(isViva)}</aside>`
 }
 function mobile(isViva){
  return btn('drawer',glyph('layers')+(isViva?(unit?titleUnit(unit)+' · '+units[unit]:'All units · Viva'):'Practicals · '+num(state().index+1)+'/11')+glyph('down'),'exam-mobile')
 }
 const stats=()=>{
   const [a,b,c]=totals()
   return `<div class="progress-page"><div class="between"><h1>Exam progress</h1>${planButton()}</div>
   <section class="card ex-progress"><div class="breakdown">${[['Simulations complete',sim.counts(),11,'endterm'],['Practicals ready',a,11,'endterm'],['Recall checks',b,33,'endterm'],['Viva answers known',c,180,'viva']].map(([title,n,t,link])=>`<a href="#${link}"><div class="between"><h3>${title}</h3><b>${n}/${t}</b></div>${progressBar(n,t)}</a>`).join('')}</div></section>
   <section class="card progress-rows"><h2>INT378 practicals</h2>
   ${labs.map((l,i)=>btn('choose:'+(i+1),badge(i+1)+'<b>'+l.name+'</b><span>'+sim.status(i+1)+'</span><span>'+l.quiz.filter((_,j)=>state().recall[i+'-'+j]).length+'/3 checks</span><span class="'+(state().ready[i]?'good':'')+'">'+(state().ready[i]?'Ready':'In review')+'</span>','prow')).join('')}</section>
   <p>Readiness is your own assessment. Simulator completion and recall checks are tracked separately in this browser.</p></div>`
 }
 function hero(v){
   const p=selected(),i=state().index
   if(!v)return `<section class="labhead"><div><div class="coursebar">${mark('Practical '+num(i+1))}<span>INT378</span><span>${titleUnit(p.unit)}</span></div>
     <h1>${p.title}</h1></div><div class="hero-actions">${planButton()}${readyButton()}</div></section>`
   return `<section class="card examhero">
     <div class="coursebar">${mark('INT378')}<span>${v?'Units I–VI':'Practical '+num(i+1)+' of 11'}</span>${!v?'<span>'+titleUnit(p.unit)+'</span>':''}</div>
     <h1>${v?'Viva practice':p.title}</h1>
     <p>${v?'Answer aloud before revealing the solution. Mark tricky questions for another round.':p.aim}</p>
     <div class="hero-actions">${v?btn('mock',glyph('play',13)+'Mock viva','primary'):readyButton()}${planButton()}</div>
     <img src="revision.svg" alt="">
    </section>`
 }
 function readyButton(){
   const done=!!state().ready[state().index]
   return btn('ready',glyph(done?'circle':'check')+(done?'Ready for exam':'Mark ready'),done?'secondary prepared':'primary','aria-pressed="'+done+'"')
 }
 function codeBlock([title,code]){
  return `<div class="examcode"><div><span>${glyph('terminal')}${html(title)}</span>${btn('copy',glyph('copy',16)+'Copy','xcopy','aria-label="Copy '+html(title)+'"')}</div><pre tabindex="0"><code>${html(code)}</code></pre></div>`
 }
 function doneSteps(){
   const i=state().index
   return selected().steps.filter((_,s)=>state().checked[i+'-'+s]).length
 }
 function solution(){
  const p=selected(),i=state().index
  return `<article class="solution"><div class="setup"><h3>Aim</h3><p>${html(p.aim)}</p></div>
   <div class="setup"><h3>${glyph('box',20)} What you need</h3><p>${html(p.setup)}</p></div>
   <div class="safe-note">${glyph('info',18)}<span>OpsLab runs no commands. The examples below can change real systems or incur charges if run outside this site. Use only an authorized lab environment.</span></div>
   <div class="prochead between"><h2>Step-by-step solution</h2><span id="steptotal">${doneSteps()} of ${p.steps.length} reviewed</span></div>
   ${p.steps.map(([title,body,...blocks],j)=>`<section class="pstep">
    <label class="steptitle"><input type="checkbox" aria-label="Reviewed step ${j+1}" data-step="${i}-${j}" ${state().checked[i+'-'+j]?'checked':''}><span>${j+1}. ${html(title)}</span></label>
    <p>${html(body)}</p>${blocks.map(codeBlock).join('')}
   </section>`).join('')}
   <section class="proof"><h3>${glyph('circle',20)} Expected result and evidence</h3><p>${html(p.proof)}</p></section>
   <section class="errors"><h2>Troubleshooting</h2>${p.fix.map(([a,b])=>`<details><summary>${html(a)}</summary><p>${html(b)}</p></details>`).join('')}</section>
   <div class="cleanup"><h3>Cleanup</h3><p>${html(p.clean)}</p></div>${docs(p)}
   <div class="endactions">${readyButton()}${btn('pane:rehearse','Try the recall checks','primary')}</div>
  </article>`
 }
 function quiz(){
   const p=selected(),i=state().index,d=state()
   return `<article class="solution"><h2>Rehearse the practical</h2>
   <p class="subtle">Write your solution from memory. Include a verification step and one likely failure. The scratchpad saves locally and never executes.</p>
   <textarea id="notes" aria-label="Practical scratchpad" maxlength="20000" spellcheck="false" placeholder="Write your procedure, commands and expected output here. Use fictional values only.">${html(d.draft[i]||'')}</textarea>
   <details class="compare"><summary>Compare with the worked solution</summary><div>${p.steps.map(([t,b,...code],s)=>`<h3>${s+1}. ${html(t)}</h3><p>${html(b)}</p>${code.map(codeBlock).join('')}`).join('')}<h3>Expected result</h3><p>${html(p.proof)}</p></div></details>
   <div class="prochead between"><h2>Recall checks</h2><span id="quiztotal">${quizStatus()}</span></div>
   <p class="subtle">Use short answers. These checks match expected terms or values. Compare your full procedure with the solution above.</p>
   ${p.quiz.map(([q],j)=>{
    const id=i+'-'+j
    return `<div class="qcheck"><label for="response${j}">${j+1}. ${html(q)}</label>
     <div class="reply"><input type="text" autocomplete="off" spellcheck="false" placeholder="Your answer" data-qn="${j}" id="response${j}" value="${html(d.answers[id]||'')}" maxlength="180">
     ${btn('check:'+j,'Check','primary')}</div><div role="status" class="checkfeedback" id="feedback${j}">${d.recall[id]&&matches(p.quiz[j][1],d.answers[id]||'')?feedback(j,true):''}</div>${btn('reveal:'+j,'Show answer','alink')}</div>`
   }).join('')}
   <div class="endactions">${readyButton()}${btn('pane:related','Try related viva','primary')}</div></article>`
 }
 function feedback(j,correct,show=false){
  const [,answers,why]=selected().quiz[j]
  return `<div class="feedback ${show?'neutral':correct?'success':'warn'}">${glyph(correct?'circle':'info')}<div><strong>${show?'Answer':correct?'Correct':'Check your answer'} · ${html(answers.split('|')[0])}</strong><p>${html(why)}</p></div></div>`
 }
 function quizStatus(){
   return selected().quiz.filter((_,j)=>state().recall[state().index+'-'+j]).length+'/3 passed'
 }
 function relatedIds(){
   return ids.filter(i=>bank[i].practical===state().index+1)
 }
 function practical(){
   const i=state().index
   return `<div class="workspace exam"><div>${rail(false)}${mobile(false)}</div>
   <div class="examcore">${hero(false)}
   <section class="study" id="studybox">
    <div class="subnav">${[['sim','screen','Simulator'],['solution','book','Solution'],['rehearse','terminal','Rehearse'],['related','viva','Related viva']].map(([id,ic,n])=>btn('pane:'+id,glyph(ic)+n,pane===id?'on':'','aria-pressed="'+(pane===id)+'"')).join('')}<div class="subtools">${pane==='sim'?tool('reset','reset','Reset simulator')+tool('expand','expand','Full screen'):''}</div></div>
    ${pane==='sim'?sim.view():'<div class="card excontent">'+(pane==='solution'?solution():pane==='rehearse'?quiz():related())+'</div>'}
   </section>
   <div class="between pn">${btn('choose:'+i,'Previous practical','secondary',i===0?'disabled':'')}${i<10?btn('choose:'+(i+2),'Next practical','primary'):btn('mock','Mock viva','primary')}</div>
   </div></div>`
 }
 function related(){
  const related=relatedIds()
  return `<div class="relbar"><h3>${selected().name}</h3>${btn('expand',allOpen?'Hide all answers':'Show all answers','alink')}</div><div id="qgrid">${related.map(qcard).join('')}</div>`
 }

 function qcard(i){
  const q=bank[i],r=state().rated[i]
  const label=r==='known'?'Known':r==='review'?'Review':''
  return `<details class="qa" data-id="${i}" ${allOpen||openQs.has(i)?'open':''}>
    <summary><div><small>${titleUnit(q.unit)} · ${q.topic}</small><span>${html(q.q)}</span></div>
    ${label?'<span class="grade '+r+'">'+label+'</span>':''}${glyph('down')}</summary>
    <div class="answer"><p>${html(q.a)}</p><div class="rates">
    ${btn('known:'+i,glyph('check',16)+'Know it','smallbtn '+(r==='known'?'prepared':''),'aria-pressed="'+(r==='known')+'"')}
    ${btn('review:'+i,glyph('reset',15)+'Review again','smallbtn '+(r==='review'?'retrygrade':''),'aria-pressed="'+(r==='review')+'"')}</div></div>
  </details>`
 }
 function matching(){
  const s=term.toLowerCase().trim().split(/\s+/)
  return ids.filter(i=>{
   const q=bank[i]
   return (!unit||q.unit===unit)&&(!topic||topic===q.topic)&&(filter==='all'||(state().rated[i]||'new')===filter)&&s.every(t=>(q.q+' '+q.a+' '+q.topic).toLowerCase().includes(t))
  })
 }
 function qResults(){
   const list=matching()
   return `<div class="resultbar"><span role="status">${list.length} question${list.length===1?'':'s'}</span>
    ${list.length?btn('expand',allOpen?'Hide all answers':'Show all answers','alink'):''}</div>
    <div id="qgrid">${list.map(qcard).join('')||`<div class="emptyresults"><p>${filter==='review'?'No questions here are marked for review.':'No questions match these filters.'}</p>${btn('filters','Show all questions','secondary')}</div>`}</div>`
 }
 function viva(){
  if(mock)return rehearsal()
  const topics=[...new Set(bank.filter(q=>!unit||q.unit===unit).map(q=>q.topic))]
  return `<div class="workspace exam"><div>${rail(true)}${mobile(true)}</div><div class="examcore">
    ${hero(true)}
    <section class="card excontent">
    <div class="vfilters"><label class="vsearch">${glyph('search',19)}<input type="search" aria-label="Search viva questions and answers" placeholder="Search viva questions" id="vsearch" value="${html(term)}"></label>
     <label class="vselect"><select id="vtopic" aria-label="Filter by topic"><option value="">All topics</option>${topics.map(t=>`<option ${t===topic?'selected':''}>${t}</option>`).join('')}</select>${glyph('down')}</label>
     <label class="vselect"><select id="vstatus" aria-label="Filter by progress">${[['all','Any status'],['new','Unrated'],['review','Review again'],['known','Known']].map(([v,t])=>`<option value="${v}" ${filter===v?'selected':''}>${t}</option>`).join('')}</select>${glyph('down')}</label>
    </div><div id="results">${qResults()}</div></section></div></div>`
 }
 function rehearsal(){
   const {list,pos,missed,reveal}=mock
   const i=list[pos],q=bank[i]
   return `<div class="exam mock"><section class="card">
   <div class="between">${mark('INT378 · Mock viva')}${btn('exit','Back to viva','alink')}</div>
   ${progressBar(pos,list.length)}
   ${q?`<div class="mockfocus"><small>Question ${pos+1} of ${list.length} &nbsp; · &nbsp; ${titleUnit(q.unit)} &nbsp; · &nbsp; ${q.topic}</small>
   <h1>${html(q.q)}</h1>
   ${reveal?`<section class="proof"><h3>Model answer</h3><p>${html(q.a)}</p></section><p>Compare your spoken answer, then rate it to continue.</p>
   <div class="rates">${btn('miss','Review again','secondary')}${btn('pass',glyph('check')+'I got it','primary')}</div></div>`:
   `<p>Answer aloud in 30–45 seconds. Give a definition, an example and a way to verify it.</p>${btn('show','Reveal answer','primary')}</div>`}`:
   `<div class="mockfocus"><h1>${pos-missed.length} of ${pos} marked known</h1><p>${missed.length?'Review the questions below and try them again.':'You marked every answer known in this round.'} This is your self-assessment.</p>
    <div class="rates">${missed.length?btn('repeat','Retry missed questions','secondary'):''}${btn('mock','New mock viva','primary')}</div></div>
    ${missed.map(j=>`<div class="mockmiss"><b>${html(bank[j].q)}</b><p>${html(bank[j].a)}</p></div>`).join('')}`}
    </section></div>`
 }
 function refreshResults(){
   if($('#results'))$('#results').innerHTML=qResults()
 }
 function clearFilters(){
    term='';topic='';filter='all';unit=0;allOpen=false;openQs.clear()
 }
 function showPractice(n,mode='sim'){
    state().index=n-1;pane=mode
    openQs.clear();allOpen=false;mock=null
    go('endterm')
 }
 function startMock(list){
   mock={list,pos:0,missed:[],reveal:false}
   go('viva')
 }
 function refreshRail(){
   if($('.examrail'))$('.examrail').innerHTML=side(nav()==='viva')
 }
 async function handle(b){
   const [action,arg]=b.dataset.exam.split(':'),i=Number(arg),d=state()
   if(action==='plan')return studyPlan()
   if(action==='drawer')return dialog(nav()==='viva'?'Viva syllabus':'Choose a practical','<div class="exam">'+side(nav()==='viva')+'</div>','drawer')
   if(action==='choose')return showPractice(i)
   if(action==='random')return showPractice(shuffle(labs.map((p,k)=>k+1).filter(k=>k!==d.index+1))[0],'rehearse')
   if(action==='unit'||action==='filters'||(action==='review'&&!arg)){
     clearFilters();mock=null
     if(action==='unit')unit=i
     if(action==='review')filter='review'
     return go('viva')
   }
   if(action==='ready'){
     d.ready[d.index]=!d.ready[d.index];persist();refreshRail()
     document.querySelectorAll('[data-exam="ready"]').forEach(el=>el.outerHTML=readyButton())
     toast(d.ready[d.index]?'Practical marked ready':'Returned to revision')
     return
   }
   if(action==='pane'){
     const y=$('#studybox').getBoundingClientRect().top
     document.body.classList.remove('full-lab');pane=arg;allOpen=false;openQs.clear()
     $('#work').innerHTML=practical()
     if(y<0||y>innerHeight*0.56)$('#studybox').scrollIntoView({block:'start'})
     return
   }
   if(action==='copy'){
     const element=b.closest('.examcode').querySelector('code')
     try{await navigator.clipboard.writeText(element.textContent);toast('Copied to clipboard')}
     catch{const range=document.createRange();range.selectNodeContents(element);window.getSelection().removeAllRanges();window.getSelection().addRange(range);toast('Text selected. Use your copy shortcut.')}
   }
   if(action==='check'||action==='reveal'){
     const value=$('#response'+i).value,id=d.index+'-'+i,show=action==='reveal'
     const correct=matches(selected().quiz[i][1],value)
     if(correct&&!show){d.recall[id]=true;persist()}
     $('#feedback'+i).innerHTML=feedback(i,correct,show)
     $('#quiztotal').textContent=quizStatus()
   }
   if(action==='expand'){
     allOpen=!allOpen;openQs.clear()
     document.querySelectorAll('#qgrid details').forEach(el=>el.open=allOpen)
     b.textContent=allOpen?'Hide all answers':'Show all answers'
   }
   if(action==='known'||(action==='review'&&arg)){
     d.rated[i]=d.rated[i]===action?undefined:action
     persist();refreshRail()
     const item=b.closest('.qa')
     if(nav()==='viva'&&filter!=='all'&&!matching().includes(i)){refreshResults();return}
     openQs.add(i);item.outerHTML=qcard(i)
   }
   if(action==='mock')return startMock(mockSet())
   if(action==='repeat'&&mock)return startMock([...mock.missed])
   if(action==='exit'){mock=null;return go('viva')}
   if(action==='show'&&mock){mock.reveal=true;$('#work').innerHTML=rehearsal();return}
   if((action==='miss'||action==='pass')&&mock?.reveal){
     const id=mock.list[mock.pos]
     d.rated[id]=action==='pass'?'known':'review'
     if(action==='miss')mock.missed.push(id)
     mock.pos++;mock.reveal=false;persist()
     $('#work').innerHTML=rehearsal();window.scrollTo(0,0)
   }
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('button[data-exam]')
  if(b&&!b.disabled)handle(b)
 })
 document.addEventListener('input',e=>{
  const t=e.target
  if(t.id==='vsearch'){term=t.value;refreshResults()}
  if(t.id==='notes'){state().draft[state().index]=t.value;persist()}
  if(t.dataset.qn!==undefined){
    state().answers[state().index+'-'+t.dataset.qn]=t.value
    $('#feedback'+t.dataset.qn).innerHTML='';persist()
  }
 })
 document.addEventListener('keydown',e=>{
  if(e.target.dataset.qn!==undefined&&e.key==='Enter')e.target.closest('.reply').querySelector('button').click()
 })
 document.addEventListener('change',e=>{
  const t=e.target
  if(t.dataset.step){state().checked[t.dataset.step]=t.checked;persist();$('#steptotal').textContent=doneSteps()+' of '+selected().steps.length+' reviewed'}
  if(t.id==='vtopic'){topic=t.value;refreshResults()}
  if(t.id==='vstatus'){filter=t.value;refreshResults()}
 })
 document.addEventListener('toggle',e=>{
  if(!e.target.matches?.('.qa')||!e.target.isConnected)return
  const id=Number(e.target.dataset.id)
  if(e.target.open)openQs.add(id);else openQs.delete(id)
 },true)
 return {practical,viva,stats,reset(){clearFilters();mock=null;pane='sim'}}
}
