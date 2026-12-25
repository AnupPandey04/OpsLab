import {icon as I,logo} from './icons.js'
import {examples,expressions,metrics,suggestion,prompt,stages,hints,finished} from './model.js'
export const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const h=escape
export function badge(n){
 const vendor={4:1,5:0,6:2,8:4,9:5}[n]
 return vendor!=null?logo(vendor,25):`<span class="servicebadge svc${n}">${I(({1:'chip',2:'key',3:'layers',7:'shield',10:'lambda',11:'cash'})[n],18)}</span>`
}
export const B=(a,title,cls='btn',attr='')=>`<button type="button" data-sim="${a}" class="${cls}" ${attr}>${title}</button>`
export const tool=(a,ico,label)=>B(a,I(ico,17),'iconbtn',`title="${label}" aria-label="${label}"`)
const panel=(title,inside,extra='')=>`<section class="surface ${extra}"><h3>${title}</h3>${inside}</section>`
const note=t=>`<div class="explain">${t}</div>`
const row=(...fields)=>`<div class="row">${fields.join('')}</div>`
const result=(r,err=false)=>`<div class="callout ${err?'bad':''}">${I(err?'alert':'circle',18)}<div>${r}</div></div>`
const code=v=>`<pre class="readout">${h(v)}</pre>`
const group=(...buttons)=>`<div class="btns">${buttons.join('')}</div>`
const go=label=>B('submit',label,'btn main')
function fields(s){
 const text=(k,label,ph='',type='text',add='')=>`<label class="sfield">${label}<input autocomplete="off" data-field="${k}" type="${type}" aria-label="${label}" value="${h(s[k])}" placeholder="${h(ph)}" maxlength="120" ${add}></label>`
 const pick=(k,label,options)=>`<label class="sfield">${label}<span class="pick"><select data-field="${k}" aria-label="${label}">${options.map(x=>`<option ${s[k]===x?'selected':''}>${h(x)}</option>`).join('')}</select>${I('down',15)}</span></label>`
 const tick=(k,label)=>`<label class="stick"><input type="checkbox" data-field="${k}" ${s[k]?'checked':''}>${label}</label>`
 const area=(k,label)=>`<label class="sfield">${label}<textarea spellcheck="false" maxlength="1400" data-field="${k}">${h(s[k])}</textarea></label>`
 return {text,pick,tick,area}
}
const service={1:'EC2',2:'IAM',3:'CloudFormation',10:'Lambda',11:'Billing and Cost Management'}
const regions=['Mumbai','N. Virginia','Singapore']
export const services=()=>Object.entries(service).map(([n,name])=>`<button class="sitem" data-exam="choose:${n}">${badge(+n)}${name}</button>`).join('')
const aws=(s,crumb,title,body)=>`<div class="aws">
 <div class="awsbar">
  <span class="awsbrand">${logo(3,40)}</span>
  ${B('services','<span class="nine"></span><span>Services</span>','svclist','aria-label="Services"')}
  <label class="service-search">${I('search',17)}<input type="search" id="svsearch" aria-label="Search AWS services" placeholder="Search services" autocomplete="off"></label>
  <span class="push"></span>
  ${B('cloudshell',I('terminal',18),'shell-open','aria-label="CloudShell" title="CloudShell"')}
  ${s.n===1&&!s.step?`<label class="rgn"><select data-field="region" aria-label="AWS Region">${regions.map(v=>'<option '+(s.region===v?'selected':'')+'>'+v+'</option>').join('')}</select>${I('down',14)}</label>`:`<span class="rgn">${[2,11].includes(s.n)?'Global':'Mumbai'}</span>`}
  ${B('account',I('user',16)+'<span>Student</span>'+I('down',13),'sandbox','aria-label="Simulated account"')}
 </div>
 <div class="slist" hidden>${services()}<p hidden>No matching service in this syllabus.</p></div>
 <div class="crumbs">${B('services',I('minor',19),'','aria-label="Browse services"')}<b>${service[s.n]}</b>${I('right',15)}${crumb}</div>
 <div class="awsbody"><h2>${title}</h2>${body}</div>
</div>`
const amiArt=[
 '<svg viewBox="0 0 36 36"><path fill="#253448" d="M7 5h22v26H7z"/><path d="M12 11h12m-12 4h12m-12 4h8" stroke="#fff" stroke-width="2"/><path d="M11 23Q18 28 26 23" fill="none" stroke="#ffa021" stroke-width="2"/></svg>',
 '<svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="17" fill="#eb4e13"/><g fill="white" stroke="#eb4e13" stroke-width="1.5"><circle cx="18" cy="18" r="8.2" fill="none" stroke="white" stroke-width="3"/><path d="M5 18H15M19 16 25 5M19 20 25 31"/><circle cx="8" cy="18" r="3.6"/><circle cx="23" cy="9.5" r="3.6"/><circle cx="23" cy="26.5" r="3.6"/></g></svg>',
 '<svg viewBox="0 0 36 36" fill="#047cd9"><path d="M3 7 16 5v12H3zm15-2 15-2v14H18zM3 19h13v12L3 29zm15 0h15v14l-15-2z"/></svg>',
 '<svg viewBox="0 0 36 36"><path fill="#db0031" d="M29 13C29-1 8 2 7 15c-1 11 5 16 15 20C8 33 1 21 4 11c4-14 28-16 28 2 0 14-19 15-19 3 0-7 11-8 11-2-1-3-7-4-8 2 0 8 13 7 13-3Z"/></svg>',
 '<svg viewBox="0 0 36 36"><path d="M2 22C2 14 31 11 34 22Q33 35 10 28Q3 26 2 22" fill="#131416"/><path fill="#e00" d="M7 16 11 5Q13 3 19 6Q26 4 27 9L30 22Q23 28 7 16ZM3 20Q18 31 33 21C32 36-3 30 3 20Z"/></svg>'
]
const os=['Amazon Linux','Ubuntu','Windows','Debian','Red Hat']
const imageName=s=>['Amazon Linux 2023 AMI','Ubuntu Server 24.04 LTS','Microsoft Windows Server 2022','Debian 12','Red Hat Enterprise Linux 9'][os.indexOf(s.ami)]
function ec2(s){
 const {text,pick,tick}=fields(s)
 if(s.step===0){
 const network=pick('subnet','Subnet',['exam-public','exam-private'])+pick('route','Route table',['0.0.0.0/0 → igw-exam','10.0.0.0/16 → local only'])+pick('ip','Auto-assign public IP',['Enable','Disable'])
 const setup=panel('Name and tags',text('name','Name','e.g. exam-web'))+
 panel('Application and OS Images (Amazon Machine Image)',`<strong class="quick">Quick Start</strong><div class="osgrid">${os.map((a,i)=>B('ami:'+i,amiArt[i]+a,'os '+(s.ami===a?'active':''),'aria-pressed="'+(s.ami===a)+'"')).join('')}</div>
 <div class="image-name"><b>Amazon Machine Image (AMI)</b><div>${imageName(s)} · 64-bit (x86)</div></div>`)+
 panel('Instance type',pick('size','Instance type',['t3.micro','t3.small','t3.medium','t3.large'])+note('General purpose · 2 vCPUs · '+({'t3.micro':1,'t3.small':2,'t3.medium':4,'t3.large':8})[s.size]+' GiB memory'))+
 panel('Key pair (login)',pick('key','Key pair name',['Select a key pair','exam.pem','Proceed without a key pair'])+note('exam.pem is provided by the simulator. No key is generated or downloaded.'))+
 panel('Network settings',note('VPC · exam-vpc (10.0.0.0/16) · preconfigured for practice')+network+'<h4>Firewall (security groups)</h4>'+tick('ssh','Allow SSH traffic from')+(s.ssh?pick('source','SSH source',['My IP','Anywhere']):'')+tick('http','Allow HTTP traffic from the internet'))+
 panel('Configure storage',text('volume','Root volume (GiB)','8','number','min="8" max="30"')+note('gp3 · Delete on termination'))
 const summary=panel('Summary',`<dl><dt>Number of instances</dt><dd>1</dd><dt>Software Image (AMI)</dt><dd>${imageName(s)}</dd><dt>Virtual server type</dt><dd>${s.size}</dd><dt>Firewall (security group)</dt><dd>New security group</dd><dt>Storage (volumes)</dt><dd>1 volume · <span id="vol">${h(s.volume)}</span> GiB</dd></dl>${go('Launch instance')}${note('Simulation only · No AWS charges')}`,'launch-summary')
 return aws(s,'Instances '+I('right',15)+' Launch an instance','Launch an instance',`<div class="launch-grid"><div>${setup}</div>${summary}</div>`)
 }
 const info=`<div class="instance"><div><b>${h(s.name)}</b><small>i-0a378demo</small></div><div><b class="good">● Running</b><small>2/2 checks passed</small></div><div><b>203.0.113.10</b><small>Public IPv4 address</small></div><div><b>Ubuntu</b><small>${s.size}</small></div></div>`
 return aws(s,'Instances '+I('right',15)+' '+h(s.name),['','Connect to instance','SSH client','Verify website','Instance summary'][s.step],
 panel('Instance details',info)+ (finished(s)?result('HTTP 200 · The simulated instance served your public page.')+'<div class="webview"><div>'+I('lock',14)+' http://203.0.113.10/ · Simulated page</div><h2>INT378 - Anup</h2></div>':'')+terminal(s))
}
function iam(s){
 const {text,pick}=fields(s)
 const views=[
 ()=>panel('User details',text('user','User name','exam-student')+pick('group','Add user to group',['No group','ExamOperators','Administrators'])+pick('mfa','MFA device',['None','Authenticator app'])+note('This exercise models MFA enrollment without passwords, QR codes or verification codes.')+group(go('Create user'))),
 ()=>panel('Trusted entity',text('role','Role name')+pick('assume','Group policy · allowed action',['Select permission','sts:AssumeRole','s3:*'])+note('Edit both JSON files. Restrict role assumption to MFA sessions and allow object reads only under app/.')+editor(s)+group(go('Create role'))),
 ()=>panel('Policy Simulator',row(pick('identity','Principal',['exam-student','ExamLogReader']),pick('op','Action',['s3:GetObject','s3:PutObject']))+pick('path','Object in exam-logs-example',['app/demo.txt','other/demo.txt'])+group(go('Run simulation'))+note('Test user read, role read and role write on app/demo.txt.')+statusList(['User read denied','Role read allowed','Role write denied'],['userRead','roleRead','roleWrite'].map(k=>s.tests?.includes(k)))),
 ()=>result('Policy test complete. The role can read app/demo.txt. The user has no direct access and neither principal can write.')
 ]
 return aws(s,'Access management',['Create user','Create role','Test permissions','ExamLogReader'][s.step],views[s.step]()+(s.test?code(s.test):''))
}
function cfn(s){
 const {text,pick}=fields(s)
 return aws(s,'Stacks',['Create stack','Update stack','Change set · add-course','Stack events','Stack details'][s.step],[
 ()=>panel('Specify stack details',text('stack','Stack name')+note('Template source · stack.yaml. Keep all four public access protections enabled.')+editor(s)+(s.valid?result('Template validated for this exercise.'):'' )+group(B('validate','Validate template'),go('Create stack'))),
 ()=>result('CREATE_COMPLETE · int378-storage · Logs created.')+panel('Replace current template',editor(s)+group(B('insert','Insert Course tag'),go('Create change set'))),
 ()=>panel('Changes',code('Logical ID   Logs\nType         AWS::S3::Bucket\nChange       Tags + Course=INT378\nReplacement  False')+pick('change','Expected action',['Choose action','Add','Modify','Remove'])+group(go('Execute change set'))),
 ()=>panel('Events',code('UPDATE_COMPLETE    Course=INT378\nUPDATE_IN_PROGRESS New simulated update\nUPDATE_FAILED      Demo dependency unavailable')+pick('rollback','Stack failure options',['Choose recovery','Delete stack','Roll back to last working stack'])+group(go('Recover stack'))),
 ()=>result('UPDATE_ROLLBACK_COMPLETE · Latest successful stack restored. Logs retains the Course tag.')+code('Stack: int378-storage\nOutput: int378-storage-logs-example\nTags: Environment=dev, Course=INT378')
 ][s.step]())
}
function lambda(s){
 const {text,pick,area}=fields(s)
 return aws(s,'Functions',s.step?'int378-hello':'Create function',[
 ()=>panel('Author from scratch',text('fn','Function name','int378-hello')+pick('runtime','Runtime',['Node.js 22.x','Python 3.12'])+pick('role','Execution role',['Create a new role with basic Lambda permissions','Existing role without logs access'])+group(go('Create function'))),
 ()=>panel('Code source',note('Handler · lambda_function.lambda_handler')+editor(s)+group(go('Deploy'))),
 ()=>panel('Test event',group(B('event:direct','Direct event'),B('event:api','API Gateway event'))+area('event','Event JSON')+group(go('Test'))+statusList(['Direct event','API Gateway event'],['direct','api'].map(k=>s.events.includes(k)))+(s.output?code(s.output):'')),
 ()=>panel('Monitor · CloudWatch logs',code(s.output)+code('START RequestId: sim-378-'+s.calls+'\nGreeting generated\nEND RequestId: sim-378-'+s.calls+'\nREPORT Duration: 12.42 ms    Billed Duration: 13 ms\nMemory Size: 128 MB    Max Memory Used: 36 MB')+text('billed','Billed duration (ms)','','number')+group(go('Check metric'))),
 ()=>result('Both event paths succeeded. Billed duration for the final invocation was 13 ms.')+code('Invocations: '+s.calls+'    Errors: 0    Throttles: 0\n'+s.output)
 ][s.step]())
}
function cost(s){
 const {text,pick,tick}=fields(s)
 const data=[['EC2',45,60],['EBS',8,10],['S3',15,20],['Data transfer',12,10]]
 const graph=s.grain==='Monthly'&&s.by==='Service'?'<div class="costbars">'+data.map(([v,a,b])=>'<div><b>'+v+'</b><div><i style="width:'+a*1.35+'%"></i><i style="width:'+b*1.35+'%"></i></div><span>$'+a+' / $'+b+'</span></div>').join('')+'</div>'+note('Previous month (gray) / Current month (blue) · USD'):note('Select Monthly and group by Service to compare the two complete sample months.')
 return aws(s,s.step>=2?'Budgets':'Cost Explorer',['Cost Explorer','Optimization recommendations','Create budget','Budgets'][s.step],[
 ()=>panel('Cost and usage · $80 → $100',row(pick('grain','Granularity',['Daily','Monthly']),pick('by','Group by',['None','Service','Region']))+graph+row(pick('service','Largest increase',['Select service',...data.map(v=>v[0])]),text('growth','Total cost increase (%)','','number'))+group(go('Analyze costs'))),
 ()=>panel('Approved changes',note('The workload passed a smaller-size load test. Ownership, backup and retention checks are complete for one unused lab volume.')+tick('resize','Resize EC2 · $60 to $42')+tick('retire','Retire unused EBS volume · $10 to $4')+text('estimate','Estimated monthly spend (USD)','','number')+group(go('Apply estimate'))),
 ()=>panel('Cost budget',note('Baseline $100 · Projected $76 · Estimated annual savings $288')+row(pick('period','Period',['Select period','Monthly','Quarterly']),text('budget','Budget amount (USD)','','number'))+row(text('actual','Actual spend (%)','','number'),text('forecast','Forecast spend (%)','','number'))+note('Recipient · student@example.test · no email sent')+group(go('Create budget'))),
 ()=>result('Monthly budget created. Actual alert at $72, forecast alert at $90. The projected $76 is below budget. Alerts do not stop resources.')
 ][s.step]())
}

export function highlight(s){
 const re=/"(?:\\.|[^"\\\n])*"|'[^'\n]*'|#[^\n]*|\b(?:def|return|import|class|if|else|for|from|input|resource|provider|variable|output|terraform|true|FROM|WORKDIR|COPY|EXPOSE|CMD|USER|RUN|AS|pipeline|stage|stages|agent|sh|steps|post|rate|sum|avg|by|when|branch|options)\b|\b(?:true|false|[0-9]+)\b|[{}[\]()]|\baws_s3_bucket\.logs\.id\b/g
 let end=0,html=''
 for(const match of s.matchAll(re)){
  const v=match[0],t=/^["']/.test(v)?'str':v[0]==='#'?'comm':/^(true|false|\d+)/.test(v)?'bool':/^[{}[\]()]/.test(v)?'br':v.includes('.')?'ref':'kw'
  html+=escape(s.slice(end,match.index))+'<span class="'+t+'">'+escape(v)+'</span>'
  end=match.index+v.length
 }
 return html+escape(s.slice(end))+'\n'
}
function statusList(titles,status){
 return '<div class="statuses">'+titles.map((t,i)=>'<span class="'+(status[i]?'complete':'')+'">'+I(status[i]?'circle':'radio',15)+t+'</span>').join('')+'</div>'
}
function terminal(s){
 const command=suggestion(s)
 const usage=s.n===4?'Machine '+(s.cmd>=5?'B':'A'):'Bash'
 const info=s.n===4?'Docker client ready · simulated Docker Hub namespace demo':'Terraform CLI ready · example account · ap-south-1'
 return `<section class="fterm"><div class="thead"><span>TERMINAL</span><small>${I('terminal',16)} ${usage} · simulation</small></div>
 <pre id="term-log" tabindex="0">${s.log.length?h(s.log.join('\n')):info}</pre>
 ${finished(s)?'':`<form id="shell"><label><span>${h(prompt(s))}</span><input aria-label="Terminal command" id="line" spellcheck="false" autocomplete="off" maxlength="400" placeholder="Enter command or help" value="${h(s.line)}"></label><button type="submit">${I('play',12)} Run</button></form>
 <div class="sug"><span>Suggested</span>${B('suggest',h(command),'cmdchip','title="Insert command"')}</div>`}
 </section>`
}
const fileType=f=>f.endsWith('.tf')||f.endsWith('tfvars')?logo(0,16):f==='Dockerfile'?logo(1,17):'<b class="extension">'+(f.endsWith('json')?'{}':f.endsWith('.py')?'Py':f.startsWith('Jenk')?'J':f.endsWith('html')?'&lt;&gt;':'Y')+'</b>'
function editor(s,full=false){
 const files=Object.keys(s.files)
 const tab=f=>B('file:'+files.indexOf(f),fileType(f)+h(f),'ftab '+(f===s.file?'chosen':''),'aria-pressed="'+(f===s.file)+'"')
 const tabs=files.map(tab).join('')
 const name=s.n===4?'exam-web':'int378'
 const title=s.n===4?(s.file==='Dockerfile'?'Dockerfile':'HTML'):'Terraform'
 const vs=`<svg viewBox="0 0 32 32" width="20" height="20"><path fill="#2798df" d="m23 1 7 3v24l-7 3L10 19 4 24l-3-3 6-5-6-6 3-3 6 5Zm0 8-9 7 9 7Z"/></svg>`
 return `<div class="ide ${full?'studio':''}">
  ${full?`<div class="vshead">${vs}<span>Visual Studio Code</span><span class="vstitle">${s.file} — ${name}</span>${tool('save','save','Save file')}</div>`:''}
  <div class="desk">
  ${full?`<div class="rail-tools">${tool('tree','copy','Toggle Explorer')}${tool('find','search','Find in file')}${tool('terminal','terminal','Focus terminal')}${s.n===5?tool('state','state','View Terraform state'):tool('state','box','View Docker resources')}</div>
  ${s.hideTree?'':`<aside class="files"><div>EXPLORER</div><strong>${I('down',15)} ${name.toUpperCase()}</strong>${tabs}</aside>`}`:''}
  <div class="editor-body">
   <div class="fileline"><div>${tabs}</div>${tool('restore','reset','Restore starter file')}</div>
   ${full?`<div class="where">${name} ${I('right',14)} ${s.file}</div>`:''}
   <div class="codearea"><div id="linenos" aria-hidden="true">${s.files[s.file].split('\n').map((_,i)=>i+1).join('\n')}</div>
    <pre id="paint" aria-hidden="true">${highlight(s.files[s.file])}</pre>
    <textarea wrap="off" id="code" aria-label="Edit ${s.file}" autocomplete="off" spellcheck="false" maxlength="12000">${h(s.files[s.file])}</textarea>
   </div>
   ${full?terminal(s):''}
  </div>
  </div>
  ${full?`<div class="vsfoot"><span>${I('pipeline',14)} main</span><span>UTF-8</span><span>${title}</span>${B('state',s.n===4?'Containers':'State','')}</div>`:''}
 </div>`
}
function jenkins(s){
 const {text,pick}=fields(s),secure=s.n===7,r=s.result
 const conf=secure?pick('agent','Agent label',['built-in','exam-linux'])+pick('credential','Secret text credential ID',['Select credential','exam-release-token'])+note('Only a simulated credential ID is bound. No secret value is needed.'):
 pick('definition','Definition',['Pipeline script','Pipeline script from SCM'])+row(pick('scm','SCM',['Git','Subversion']),text('branch','Branch specifier'))+text('hook','GitHub webhook · Payload URL')+note('Repository · exam-site · Jenkinsfile · push events · application/json. Use the example.test receiver only.')
 const job=secure?'security-checks':'exam-site'
 const res=r?`<div id="build-report"><h3>Stage View · #${s.runs.length}</h3>
  <div class="pipeline-grid">${r.names.map((v,i)=>{let status=r.idx<0||i<r.idx?'Passed':i===r.idx?'Failed':'Skipped';return '<div class="'+status+'"><b>'+v+'</b><span>'+I(status==='Passed'?'circle':status==='Failed'?'alert':'radio',15)+status+'</span></div>'}).join('')}</div>
  ${result(h(r.why),r.idx!==-1)}
  <details open><summary>Console Output</summary>${code((r.mode==='build'?'Started by user':'Started by GitHub push on main')+'\nRunning on exam-linux\n'+r.names.map((v,i)=>'[Pipeline] '+v+(r.idx===i?' · exit 1':r.idx!==-1&&i>r.idx?' · skipped':' · exit 0')).join('\n')+'\nFinished: '+(r.idx<0?'SUCCESS':'FAILURE'))}</details>
  ${secure&&s.step>=2?'<details open><summary>Artifacts · reports/image.json</summary>'+code(JSON.stringify({sample:true,findings:r.idx===3?[{severity:'HIGH',package:'demo-lib',recommended:'patched training image'}]:[]},null,2))+'</details><details><summary>reports/source.json</summary>'+code('{"sample":true,"scanner":"Bandit","results":[]}')+'</details>':''}
  </div>`:''
 let acts=!secure&&s.step===2?B('broken','Simulate failing push','btn main'):!secure&&s.step===3?B('fixed','Push fix to main','btn main'):B('build',I('play',13)+'Build Now','btn main')
 const edit=editor(s)+(secure&&s.step===2?pick('image','Image fixture',['Original training image','Patched training image']):'')+group(acts)
 return `<div class="jenkins">
 <div class="jhead">${logo(2,34)} Jenkins <span>Dashboard</span>${I('right',15)}<span>${job}</span></div>
 <div class="jbody"><aside class="jrail"><strong>${I('pipeline',18)} Pipeline</strong><div>${s.step?'Status':'Configure'}</div><h4>Build History</h4>
 ${s.runs.map((run,i)=>B('run:'+i,I(run.idx<0?'circle':'alert',15)+' #'+(s.runs.length-i),run.idx<0?'good':'fail')).join('')||note('No builds yet')}</aside>
 <div class="jmain"><h2>${s.step?'Pipeline · '+job:'Configure pipeline'}</h2>
 ${s.step?res+(finished(s)?'':edit):conf+group(go('Save'))}</div></div></div>`
}
const series=[[21,24,20,18,41,32,35,27,25,22,35,60,55,48,31,42,38,32,24,30,26],[54,55,53,56,55,62,65,65,66,67,70,72,70,71,73,73,74,75,75,76,75],[72,73,73,74,74,74,75,76,76,75,76,77,77,77,77,78,78,79,80,80,80],[12,16,9,20,31,30,37,19,22,16,10,25,34,12,8,9,9,18,14,11,10],[4,8,4,10,9,17,14,12,12,8,5,15,12,8,4,5,8,10,10,5,4]]
function graph(i,graf=false){
 const val=['26%','75%','80%','10 kB/s','4 kB/s'][i],gauge=graf&&[1,2].includes(i)
 const title=i===4?'Network TX':metrics[i]+(i===3?' RX':'')
 const pts=j=>series[j].map((y,x)=>x*15+','+(97-y)).join(' ')
 const color=graf?'#73bf69':'#2878bd'
 const plot=gauge?`<svg viewBox="0 0 220 100"><path d="M40 90a70 70 0 1 1 140 0" stroke="#363842" stroke-width="13" fill="none"/><path d="M40 90a70 70 0 1 1 140 0" stroke="#e8b34f" stroke-width="13" fill="none" stroke-dasharray="${series[i].at(-1)*2.2} 240"/><text x="110" y="80" font-size="22" text-anchor="middle" fill="#f5c14b">${val}</text></svg>`:`<svg viewBox="0 0 300 100" preserveAspectRatio="none"><path d="M0 20H300M0 45H300M0 70H300M0 95H300" stroke="currentColor" opacity=".15"/><polygon points="0,97 ${pts(i)} 300,97" fill="${color}" opacity=".12"/><polyline points="${pts(i)}" stroke="${color}" stroke-width="2" fill="none"/>${graf&&i===3?'<polyline points="'+pts(4)+'" stroke="#ff9830" stroke-width="2" fill="none"/>':''}</svg><small>−15m <span>Now</span></small>`
 return '<div class="metric-panel"><div><b>'+title+'</b><span>'+val+(graf&&i===3?' · TX 4 kB/s':'')+'</span></div>'+plot+'</div>'
}
function prom(s){
 const {area}=fields(s)
 let output=s.chart==null?'':s.chart<0?code('up{instance="127.0.0.1:9100", job="node"}   1'):graph(s.chart)
 return `<div class="prom">
 <div class="prombar">${logo(4,30)} Prometheus <span> / </span> ${['Configuration','Query','Alerts','Alerts'][s.step]}</div><div class="pbody">
 ${!s.step?'<h2>Configuration</h2>'+note('Prometheus · 9090 &nbsp; / &nbsp; Node Exporter · 9100 &nbsp; / &nbsp; simulated Linux host')+editor(s)+group(go('Validate & start')):s.step===1?'<h2>Query</h2>'+area('expr','Expression')+group(...[...metrics,'Network TX'].map((m,i)=>B('query:'+i,m,'btn')),go('Execute'))+statusList(metrics,metrics.map((_,i)=>s.queries.includes(i)))+output:
 '<h2>Alerting rules</h2>'+panel('NodeDown',code('up{job="node"} == 0    for 1m\ntarget 127.0.0.1:9100    '+s.target)+result(s.target==='UP'?'Inactive · up = 1':(s.clock?'Firing':'Pending')+' · up = 0 · '+s.clock+'s',s.target!=='UP')+(finished(s)?'':group(...(s.target==='UP'?[B('stop','Stop Node Exporter','btn main')]:[B('tick','Advance 1 minute','btn main'),B('start','Restart exporter')]))))}
 </div></div>`
}
function grafana(s){
 const {text,pick,area}=fields(s)
 const graphs='<div class="graphs">'+s.panels.map(i=>graph(i,true)).join('')+'</div>'
 const config=()=>text('datasource','Name')+text('url','Prometheus server URL')+pick('interval','Scrape interval',['15s','1m'])+group(go('Save & test'))
 const edit=()=>row(pick('metric','Panel title',metrics),pick('vis','Visualization',['Time series','Gauge']),pick('unit','Unit',['Short','Percent (0–100)','bytes/sec']))+note('Data source · ExamMetrics / Prometheus · Code mode')+area('expr','A · PromQL')+(s.metric==='Network'?area('second','B · Transmit'):'')+group(B('fill-query','Insert sample query'),go('Add panel'))+graphs
 const save=()=>text('title','Dashboard title')+row(pick('range','Time range',['Last 6 hours','Last 15 minutes']),pick('refresh','Refresh',['Off','15s','1m']))+group(go('Save dashboard'))+graphs
 return '<div class="graf"><div class="grafbar">'+logo(5,30)+' Grafana '+I('right',15)+(s.step?'Dashboards':'Connections')+'</div><div class="pbody"><h2>'+['Prometheus data source','Edit panel','Dashboard settings','INT378 Host Overview'][s.step]+'</h2>'+[config,edit,save,()=>note('Last 15 minutes · 15s refresh · simulated snapshots')+graphs][s.step]()+'</div></div>'
}
const screens=[null,ec2,iam,cfn,s=>editor(s,true),s=>editor(s,true),jenkins,jenkins,prom,grafana,lambda,cost]
export function screen(s){
 const done=finished(s)
 const task=done?'Simulation complete. Review the solution or try the recall checks.':stages[s.n][s.step]
 return `<div class="sim" id="sim">
 <div class="guidance ${done?'done':''}"><div><strong>${done?I('circle',18)+'Completed':'Step '+(s.step+1)+' of '+stages[s.n].length}</strong><span>${task}</span>
 ${done?'<button class="alink" data-exam="pane:rehearse">Rehearse</button>':B('hint',I('hint',17)+'Hint','hint','aria-expanded="'+!!s.hint+'"')}</div>
 ${s.hint&&!done?'<p>'+h(hints[s.n][s.step])+'</p>':''}</div>
 <div id="sim-message" role="status">${s.error?result(h(s.error),true):''}</div>
 <div class="console-wrap">${screens[s.n](s)}</div>
 <div class="simulation-note">${I('info',16)} Simulated interface · Sample data only. No commands run or resources are created.</div></div>`
}
export {os}

