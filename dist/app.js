import {createExam} from './exam.js'
import {icon} from './icons.js'

const $=s=>document.querySelector(s)
const views={endterm:'Practicals',viva:'Viva',progress:'Progress'}
const nav=()=>Object.hasOwn(views,location.hash.slice(1))?location.hash.slice(1):'endterm'
const key='opslab-practice-1'
let db={},saved=true,timer
try{db=JSON.parse(localStorage.getItem(key))||{}}catch{saved=false}
function persist(){
 try{localStorage.setItem(key,JSON.stringify(db));saved=true}
 catch{if(saved)toast('Storage unavailable. Progress will last for this session only.');saved=false}
}
function toast(msg){
 clearTimeout(timer)
 $('#toast').textContent=msg
 $('#toast').classList.add('show')
 timer=setTimeout(()=>$('#toast').classList.remove('show'),2700)
}
const modal=$('#modal')
function dialog(title,body,cls=''){
 modal.className=cls
 modal.innerHTML=`<div class="modalhead"><h2 id="modal-title">${title}</h2><button class="iconbtn" data-act="close" aria-label="Close dialog">${icon('close')}</button></div><div class="modalbody">${body}</div>`
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
const progressBar=(n,total)=>`<div class="track" role="progressbar" aria-valuenow="${n}" aria-valuemin="0" aria-valuemax="${total}" aria-label="Completed"><div style="width:${100*n/total}%"></div></div>`
const exam=createExam({db:()=>db,persist,dialog,toast,go,nav,progressBar})
function render(){
 modal.close()
 document.body.classList.remove('full-lab')
 const v=nav()
 document.title='OpsLab · '+views[v]
 $('#top').innerHTML=`<div class="top-inner">
  <a class="brand" href="#endterm" aria-label="OpsLab home"><img src="mark.svg" width="35" height="35" alt="">OpsLab</a>
  <nav aria-label="Workspace">${Object.entries(views).map(([k,label])=>`<a href="#${k}" ${k===v?'aria-current="page"':''}>${icon(k,19)}${label}</a>`).join('')}</nav>
  <div class="account"><button data-act="mode" class="mode"><i class="live"></i>Simulation mode ${icon('info',15)}</button>
  <button class="avatar" aria-label="Anup Pandey, workspace settings" data-act="profile"><span>AP</span>${icon('down',16)}</button></div></div>`
 $('#work').innerHTML=({endterm:exam.practical,viva:exam.viva,progress:exam.stats})[v]()
 window.scrollTo(0,0)
}
function go(v){
 modal.close()
 persist()
 if(v!==nav())location.hash=v
 else render()
}
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-act]')?.dataset.act
 if(a==='close'||e.target===modal&&e.target.getBoundingClientRect().top>e.clientY)modal.close()
 if(a==='mode')dialog('Simulation mode',`<p>These are independent practice screens for INT378. They simulate selected tasks. No cloud resources are created, no commands or code execute, and no vendor account is connected.</p>
 <h3>How to practice</h3><p>Follow the goal above each simulator. Use Hint if you get stuck, or open Solution for the full lab procedure. Return to Simulator to continue.</p>
 <h3>What is simplified</h3><p>Fields, code checks and command outputs use the supplied templates and practice values. Other valid commands may be rejected. Timings, sample data and permissions are illustrative. A real console may look or behave differently.</p>
 <p class="note">Use fictional values only. Never paste real keys, tokens or passwords. Commands copied out of this site can affect real systems and incur charges.</p>
 <div class="dialogfoot"><button class="primary" data-act="close">Got it</button></div>`)
 if(a==='profile')dialog('Your workspace',`<h3>Anup Pandey</h3><p class="accountline">${icon('lock',16)}Private · Only you</p><p>${saved?'Exam progress, notes and simulator drafts are stored in this browser. Clearing site data will remove them.':'Browser storage is unavailable. Your changes last only for this session.'}</p><div class="dialogfoot between"><button data-act="erase" class="textdanger">Reset exam progress</button><button class="primary" data-act="progress">View progress</button></div>`)
 if(a==='progress')go('progress')
 if(a==='erase')dialog('Reset exam progress?',`<p>This clears practical readiness, simulator work, scratchpads, checklists, recall answers and viva ratings in this browser. This cannot be undone.</p><div class="dialogfoot"><button data-act="close" class="secondary">Cancel</button><button class="danger" data-act="confirm">Reset exam progress</button></div>`)
 if(a==='confirm'){delete db.exam;exam.reset();go('endterm')}
})
window.addEventListener('hashchange',render)
render()
