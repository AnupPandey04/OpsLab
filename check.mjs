import {init,perform,stages,examples,suggestion,expressions,metrics,roleFiles,template,update,finished} from './dist/model.js'
import {screen} from './dist/screens.js'
import assert from 'node:assert/strict'
const seen=new Set()
for(let n=1;n<=11;n++){
 let s=init(n)
 const set=values=>Object.assign(s,values)
 const render=()=>{
  const ui=screen(s)
  assert(!ui.includes('undefined'), 'undefined '+n+' '+s.step)
  assert(ui.includes(finished(s)?'Simulation complete':stages[n][s.step]))
  seen.add(n+'-'+s.step)
  s=JSON.parse(JSON.stringify(s))
 }
 const act=(a='submit',v)=>{perform(s,a,v);render()}
 const wrong=(a='submit',v)=>{let start=s.step;assert.throws(()=>perform(s,a,v));assert(start===s.step||n===5&&start===2&&s.step===1);render()}
 const run=()=>act('cmd',suggestion(s))
 const commands=(count)=>{for(let i=0;i<count;i++)run()}
 render()
 switch(n){
 case 1:
  wrong();set({name:'exam-web',ami:'Ubuntu',key:'exam.pem'});wrong();set({http:true});act();wrong('cmd','ssh -i demo root@example.test');commands(8);break
 case 2:
  wrong();set({user:'exam-student',group:'ExamOperators',mfa:'Authenticator app'});act();set({assume:'sts:AssumeRole'});wrong();set({files:roleFiles});act();act();set({identity:'ExamLogReader'});act();set({op:'s3:PutObject'});act();break
 case 3:
  wrong('validate');s.files['stack.yaml']=template;act('validate');act();wrong();s.files['stack.yaml']=update;act();wrong();set({change:'Modify'});act();wrong();set({rollback:'Roll back to last working stack'});act();break
 case 4:
  wrong('cmd',suggestion(s));s.files.Dockerfile=examples(n).Dockerfile;commands(8);act('cmd','docker pause exam-b');act('cmd','docker ps');assert(s.log.at(-1).includes('Paused'));act('cmd','docker unpause exam-b');run();act('cmd','docker ps -a');act('cmd','docker start exam-b');commands(3);break
 case 5:
  wrong('cmd','terraform apply');commands(3);wrong('cmd',suggestion(s));s.files['main.tf']=examples(n)['main.tf'];run();s.files['main.tf']+='\n';wrong('cmd',suggestion(s));act('cmd','terraform plan -out=create.tfplan');commands(2);assert.equal(s.resources.length,3);wrong('cmd',suggestion(s));s.files['main.tf']=s.files['main.tf'].replace('exam-v1','exam-v2');commands(2);assert.equal(s.version,2);commands(2);act("cmd","no");assert.equal(s.version,2);commands(3);assert.equal(s.resources.length,0);break
 case 6:
  wrong();set({definition:'Pipeline script from SCM',hook:'https://jenkins.example.test/github-webhook/'});act();wrong('build');s.files.Jenkinsfile=examples(n).Jenkinsfile;act('build');act('broken');assert.equal(s.result.idx,1);act('fixed');assert.equal(s.result.idx,-1);break
 case 7:
  wrong();set({agent:'exam-linux',credential:'exam-release-token'});act();wrong('build');s.files.Jenkinsfile=examples(n).Jenkinsfile;act('build');assert.equal(s.result.idx,3);set({image:'Patched training image'});act('build');break
 case 8:
  wrong();for(const f in s.files)s.files[f]=examples(n)[f];act();for(let expr of expressions.slice(0,4)){set({expr});act()}act('stop');wrong('start');act('tick');act('start');break
 case 9:
  wrong();set({url:'http://127.0.0.1:9090'});act();for(let j=0;j<4;j++){set({metric:metrics[j],vis:j===0||j===3?'Time series':'Gauge',unit:j===3?'bytes/sec':'Percent (0–100)',expr:expressions[j],second:expressions[4]});act()}wrong();set({title:'INT378 Host Overview',range:'Last 15 minutes',refresh:'15s'});act();break
 case 10:
  wrong();set({fn:'int378-hello',runtime:'Python 3.12'});act();wrong();s.files[s.file]=examples(n)[s.file];act();act();set({event:examples(n)['api-event.json']});act();wrong();set({billed:'13'});act();break
 case 11:
  wrong();set({grain:'Monthly',by:'Service',service:'EC2',growth:'25'});act();wrong();set({resize:true,retire:true,estimate:'76'});act();wrong();set({budget:'90',actual:80,forecast:100,period:'Monthly'});act();break
 }
 assert(finished(s),'unfinished practical '+n)
 console.log('Passed practical',n)
}
assert.equal(seen.size,stages.flat().length+11)
console.log(stages.flat().length,'guided steps, 11 completions, supported error handling and restored state verified.')
