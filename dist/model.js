// Small practice state machines. Inputs are data, never passed to a shell, interpreter or service.
import {practicals as labs} from './practicals.js'
export const examples=(n)=>Object.fromEntries(labs[n-1].steps.flatMap(([, , ...files])=>files))
const eg=examples
export const stages=[
 [],
 ['Launch an Ubuntu t3.micro in Mumbai with a key pair, restricted SSH and public HTTP.','Connect to your instance with the Ubuntu SSH command.','Install Nginx and publish your INT378 page.','Verify the page from a client using the public IP.'],
 ['Create exam-student in ExamOperators with virtual MFA.','Create ExamLogReader with an MFA condition and scoped S3 permissions.','Test read access with and without the assumed role. Confirm that writes are denied.'],
 ['Validate the S3 template and create the int378-storage stack.','Add the Course tag with value INT378, then preview the change set.','Review the affected resource and execute the change set.','Recover from a simulated failed update.'],
 ['Build the Nginx image with the correct exposed port.','Start exam-a on local port 8082 and verify the page.','Tag and push v1 to the simulated Docker Hub registry.','Pull on machine B and serve the same page on port 8083.','Stop and remove exam-b without deleting the image.'],
 ['Initialize the project, check formatting and validate the configuration.','Plan an EC2 instance, an S3 bucket and its public access block.','Apply the reviewed plan and inspect the simulated state.','Rename the instance tag to exam-v2 and apply the change.','Preview and confirm the teardown of this practice stack.'],
 ['Connect a GitHub main-branch pipeline to Jenkins.','Fix the test stage and deploy a passing build.','Trigger a failing test and check that deployment is skipped.','Restore the test and trigger a successful GitHub push.'],
 ['Bind the training credential to a trusted Jenkins agent.','Run source analysis and a high-severity image scan.','Review the failed scan, then rebuild with the patched training image.'],
 ['Configure Node Exporter scraping and the NodeDown rule.','Query CPU, RAM, root disk and network traffic.','Stop the exporter, observe the alert, then restore the target.'],
 ['Connect Grafana to Prometheus on the same host.','Add four panels with the matching queries, units and visualizations.','Set the time range and refresh interval, then save the dashboard.'],
 ['Create int378-hello with a Python runtime and a basic execution role.','Deploy the Python handler with a successful HTTP status.','Test a direct invocation and an API Gateway event.','Review CloudWatch logs and identify the billed duration.'],
 ['Compare monthly costs by service and identify the largest increase.','Estimate monthly spend after rightsizing and removing the approved volume.','Create a $90 monthly budget with actual and forecast alerts.']
]
export const hints=[
 [],
 ['Enter any instance name. Select Ubuntu, t3.micro and exam.pem. Keep the public subnet, public IPv4 and internet gateway route. Select SSH from My IP and enable HTTP on port 80.','Run ssh -i exam.pem ubuntu@203.0.113.10. This lab models an existing key with the correct local file permissions.','Use the suggested commands in order. The package index must be updated before installation in this lab. Start Nginx, then write the HTML page.','In the client terminal use curl -i http://203.0.113.10/. A local check alone does not test routing or the security group.'],
 ['Set User name to exam-student. Choose ExamOperators, then Authenticator app. No real codes are used.','Choose the group policy that allows sts:AssumeRole only. In trust.json require true and in read.json replace s3:* with s3:GetObject. Leave ListBucket scoped to app/.','Test GetObject as the original user, then GetObject and PutObject as the assumed role. Use the app/demo.txt object.'],
 ['Under PublicAccessBlockConfiguration enable BlockPublicPolicy. The four public access settings should be true.','Use Insert Course tag. Compare the indentation with the Environment entry, then create a change set.','Logs is the logical bucket ID. Updating its tag is a Modify operation that does not replace the bucket.','Choose automatic rollback. A failed update should restore the last working template, including the Course tag.'],
 ['Change EXPOSE to 80 in Dockerfile. Run docker build -t exam-web:v1 . including the final dot.','Run the suggested docker run command, then curl the published host port.','The lab namespace is demo. The client is already authenticated with a fictional session. Tag before pushing.','The terminal now represents a second machine. Pull demo/exam-web:v1, run it, then use curl.','Try docker pause exam-b and docker unpause exam-b. Stop it before removal. Run docker ps -a to see stopped containers. Confirm docker image ls still shows the image.'],
 ['Use the terminal suggestions in order. The lab uses example IDs in terraform.tfvars. Validation checks the project template. AWS permissions are outside this simulation.','Inspect the provider region and public access flags in main.tf. Set all four flags to true. Save a plan with terraform plan -out=create.tfplan.','Use terraform apply create.tfplan and terraform state list. A saved plan must match the current files.','In main.tf change only exam-v1 to exam-v2. Run terraform plan -out=update.tfplan, then terraform apply update.tfplan.','Run terraform plan -destroy, terraform destroy and type yes to confirm. Only this local simulation changes.'],
 ['Choose Pipeline script from SCM, Git, */main and a webhook ending in /github-webhook/. Use https://jenkins.example.test/github-webhook/ for this simulation.','In the Jenkinsfile replace unittest-missing with unittest. Select Build Now and inspect the console.','Use Simulate failing push. A test failure prevents the deploy stage from running.','Use Push fix to main and inspect the archived page and smoke test.'],
 ['Set the agent to exam-linux and select exam-release-token. It is a fictional Secret text credential.','Replace --exit-code 0 with --exit-code 1 so Trivy can stop release. Run Build Now to see a sample finding.','Check reports/image.json. Choose the patched image fixture and rebuild. A real scan depends on the specific image digest and scanner database.'],
 ['In prometheus.yml replace 9090 with 9100. In alerts.yml use up equal to 0 for a failed scrape. Validate and start both services.','Choose an expression from the metric examples and run it. Repeat for CPU, memory, disk and network.','Stop Node Exporter. Advance the evaluation clock by one minute. Restart the exporter once NodeDown is firing.'],
 ['Use http://127.0.0.1:9090 and 15s. This assumes host networking. Name the source ExamMetrics and choose Save & test.','Use the matching expression for each panel. CPU and network use Time series. Memory and disk use Gauge. Network uses bytes/sec. Other panels use percent.','Use INT378 Host Overview with Last 15 minutes and 15s refresh.'],
 ['Choose Python 3.12 and a role that can send logs to CloudWatch. The function name must match the exercise.','Change statusCode to 200 in lambda_function.py and select Deploy.','First test a name at the top level. Then choose the API Gateway example and test again. Both events use a nonempty fictional name.','Look for Billed Duration on the REPORT line. Enter the number of milliseconds, rounded up from Duration.'],
 ['Choose Monthly and Service. Subtract the previous month from the current one for each row.','The smaller EC2 option saves $18 and retiring the approved volume saves $6. Subtract both from the $100 total.','Set monthly cost to 90, actual spend to 80 percent and forecast to 100 percent. The example recipient does not receive email.']
]
const stats=eg(9)
export const metrics=['CPU','Memory','Disk','Network']
export const expressions=Object.values(stats).slice(1,6)
export const roleFiles={'trust.json':eg(2)['trust.json'],'read.json':eg(2)['read.json']}
export const template=eg(3)['stack.yaml']
export const course=eg(3)['Additional entry under Tags']
export const update=template.replace('Outputs:',course+'\nOutputs:')
const tfVars=eg(5)['terraform.tfvars'].replaceAll('REPLACE','0123456789abcdef0')
const tfMain=eg(5)['main.tf']
export function init(n){
 const files=(...names)=>Object.fromEntries(names.map(k=>[k,eg(n)[k]]))
 const initial=[
 {},
 {region:'Mumbai',name:'',ami:'Amazon Linux',size:'t3.micro',key:'Select a key pair',subnet:'exam-public',route:'0.0.0.0/0 → igw-exam',ip:'Enable',ssh:true,source:'My IP',http:false,volume:8,network:true},
 {user:'',group:'No group',mfa:'None',role:'ExamLogReader',assume:'Select permission',identity:'exam-student',op:'s3:GetObject',path:'app/demo.txt',files:{'trust.json':roleFiles['trust.json'].replace('"true"','"false"'),'read.json':roleFiles['read.json'].replace('s3:GetObject','s3:*')}},
 {stack:'int378-storage',files:{'stack.yaml':template.replace('BlockPublicPolicy: true','BlockPublicPolicy: false')},rollback:'Choose recovery'},
 {files:{Dockerfile:eg(4).Dockerfile.replace('EXPOSE 80','EXPOSE 8080'),'index.html':eg(4)['index.html']}},
 {files:{'main.tf':tfMain.replace(/(block_public_acls\s*= )true/,'$1false'),'terraform.tfvars':tfVars},resources:[],version:0},
 {definition:'Pipeline script',branch:'*/main',hook:'https://jenkins.example.test/',scm:'Git',files:{...files('Jenkinsfile','app.py','test_app.py'),Jenkinsfile:eg(6).Jenkinsfile.replace('unittest','unittest-missing')},runs:[]},
 {agent:'built-in',credential:'Select credential',image:'Original training image',files:{...files('Jenkinsfile','Dockerfile'),Jenkinsfile:eg(7).Jenkinsfile.replace('--exit-code 1','--exit-code 0')},runs:[]},
 {files:{'prometheus.yml':eg(8)['prometheus.yml'].replace(':9100',':9090'),'alerts.yml':eg(8)['alerts.yml'].replace('== 0','== 1')},target:'UP',queries:[],expr:'up{job="node"}',clock:0},
 {datasource:'ExamMetrics',url:'http://127.0.0.1:3000',interval:'15s',panels:[],metric:'CPU',vis:'Time series',unit:'Short',expr:'',second:'',range:'Last 6 hours',refresh:'Off',title:'New dashboard'},
 {fn:'',runtime:'Node.js 22.x',role:'Create a new role with basic Lambda permissions',files:{'lambda_function.py':eg(10)['lambda_function.py'].replace('200','500')},event:eg(10)['event.json'],events:[],calls:0},
 {grain:'Daily',by:'None',service:'Select service',growth:'',budget:'',actual:'',forecast:'',retire:false,resize:false,estimate:''}
 ][n]
 return {n,step:0,cmd:0,log:[],...initial,file:Object.keys(initial.files||{})[0]||''}
}
export const finished=s=>s.step===stages[s.n].length
const strip=s=>s.replace(/\r/g,'').split('\n').map(x=>x.trimEnd()).join('\n').trim()
const equal=(a,b)=>strip(a)===strip(b)
const clean=x=>x.replace(/\s+/g,'')
export const matchQuery=q=>expressions.findIndex(e=>clean(e)===clean(q))
function jsonMatches(text,model){
 try{
  const sort=(k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort(([a],[b])=>a.localeCompare(b))):v
  return JSON.stringify(JSON.parse(text),sort)===JSON.stringify(JSON.parse(model),sort)
 }catch{return false}
}
function check(test,reason){if(!test)throw Error(reason)}
export const resources=['aws_instance.web','aws_s3_bucket.logs','aws_s3_bucket_public_access_block.guard']
const commands={
 1:[
  ['ssh -i exam.pem ubuntu@203.0.113.10','Welcome to Ubuntu LTS · connected to 10.0.1.15',2],
  ['sudo apt-get update','Package lists updated.'],
  ['sudo apt-get install -y nginx','Setting up nginx … done.'],
  ['sudo systemctl enable --now nginx','nginx.service active (running)'],
  ["echo '<h1>INT378 - Anup</h1>' | sudo tee /var/www/html/index.html",'<h1>INT378 - Anup</h1>'],
  ['sudo nginx -t','nginx.conf syntax is ok · configuration test successful'],
  ['curl -i http://localhost/','HTTP/1.1 200 OK · INT378 - Anup',3],
  ['curl -i http://203.0.113.10/','HTTP/1.1 200 OK · Server: nginx\n<h1>INT378 - Anup</h1>',4]],
 4:[
  ['docker build -t exam-web:v1 .','[2/2] COPY index.html → /usr/share/nginx/html/\nSuccessfully tagged exam-web:v1',1],
  ['docker run -d --name exam-a -p 127.0.0.1:8082:80 exam-web:v1','5bec4bc1e1da · exam-a running on 127.0.0.1:8082'],
  ['curl -i http://127.0.0.1:8082/','HTTP/1.1 200 OK · OpsLab deployment v1',2],
  ['docker tag exam-web:v1 demo/exam-web:v1','Tagged demo/exam-web:v1'],
  ['docker push demo/exam-web:v1','pushed · v1 · digest sha256:9c8b…32fa (sample)\nMachine B terminal ready.',3],
  ['docker pull demo/exam-web:v1','pulled · digest sha256:9c8b…32fa (sample)'],
  ['docker run -d --name exam-b -p 127.0.0.1:8083:80 demo/exam-web:v1','d2a731ce5013 · exam-b running on 127.0.0.1:8083'],
  ['curl -i http://127.0.0.1:8083/','HTTP/1.1 200 OK · OpsLab deployment v1',4],
  ['docker stop exam-b','exam-b · exited'],
  ['docker rm exam-b','Removed exam-b'],
  ['docker image ls','demo/exam-web   v1   9c8b32fa',5]],
 5:[
  ['terraform init','Initialized hashicorp/aws · simulated working directory ready'],
  ['terraform fmt','Formatted main.tf'],
  ['terraform validate','Success! Configuration is valid for this exercise.',1],
  ['terraform plan -out=create.tfplan','+ aws_instance.web\n+ aws_s3_bucket.logs\n+ aws_s3_bucket_public_access_block.guard\nPlan: 3 to add, 0 to change, 0 to destroy.\nSaved to create.tfplan'],
  ['terraform apply create.tfplan','Apply complete! Resources: 3 added, 0 changed, 0 destroyed.'],
  ['terraform state list',resources.join('\n'),3],
  ['terraform plan -out=update.tfplan','~ aws_instance.web · Name: exam-v1 → exam-v2\nPlan: 0 to add, 1 to change, 0 to destroy.\nSaved to update.tfplan'],
  ['terraform apply update.tfplan','Apply complete! Resources: 0 added, 1 changed, 0 destroyed.',4],
  ['terraform plan -destroy','- aws_s3_bucket_public_access_block.guard\n- aws_s3_bucket.logs\n- aws_instance.web\nPlan: 0 to add, 0 to change, 3 to destroy.'],
  ['terraform destroy','Destroy all three simulated resources? Type yes to confirm.'],
  ['yes','Destroy complete! Resources: 3 destroyed. State is empty.',5]]
}
export const suggestion=s=>s.n===5&&[4,7].includes(s.cmd)&&!s.planName?"terraform apply":commands[s.n]?.[s.cmd]?.[0]||''
export const prompt=s=>s.n===1?s.step===2?'ubuntu@exam-web:~$':'client:~$':s.n===4?'machine-'+(s.cmd>=5?'b':'a')+':~/exam-web$':'anup:~/int378$'
function shell(s,raw){
 const c=raw.trim().replace(/[ \t]+/g,' ')
 const step=commands[s.n][s.cmd]
 const log=msg=>{s.log=[...s.log.slice(-35),prompt(s)+' '+c,msg]}
 if(c==='clear'){s.log=[];return}
 if(c==='pwd'){log(s.n===1?s.step===2?'/home/ubuntu':'/home/student':s.n===4?'/home/student/exam-web':'/home/anup/int378');return}
 if(c==='ls'&&s.files){log(Object.keys(s.files).join('  '));return}
 if(c==='help'){log('This terminal models the lab sequence. Select a suggestion to insert it, press Enter to run, and use Up to recall a command. Next: '+suggestion(s));return}
 if(s.n===4){
  const hostB=s.cmd>=5,name=hostB?'exam-b':'exam-a',port=hostB?'8083':'8082'
  const exists=hostB?s.cmd>=7&&s.cmd<10:s.cmd>=2
  if(c==='docker version'){log('Docker Engine · simulated Linux client and server');return}
  if(c==='docker image ls'&&s.cmd!==10){log(s.cmd<(hostB?6:1)?'No images on this host.':(hostB?'demo/':'')+'exam-web   v1   9c8b32fa');return}
  if(c==='docker ps'||c==='docker ps -a'){
   log('NAMES      STATUS      PORTS\n'+(!exists||s.cmd===9&&c==='docker ps'?'':name+'     '+(s.cmd===9?'Exited':s.paused?'Paused':'Up')+'       127.0.0.1:'+port+'->80/tcp'));return
  }
  if(c==='docker logs '+name){check(exists,'Start the container on this host first.');log('nginx started · '+(s.cmd>=(hostB?8:3)?'GET / HTTP/1.1 200':'listening on port 80'));return}
  if(c==='docker pause exam-b'||c==='docker unpause exam-b'){
   check(s.cmd===8,'Verify exam-b on the second machine first.');s.paused=c==='docker pause exam-b';log('exam-b · '+(s.paused?'paused':'running'));return
  }
  if(c==='docker start exam-b'||c==='docker restart exam-b'){
   check([8,9].includes(s.cmd),'Run and verify exam-b first.');s.cmd=8;s.paused=false;log('exam-b · running');return
  }
  if(s.paused)check(false,'This practice container is paused. Run docker unpause exam-b before stopping it.')
 }
 if(s.n===5){
  const main=s.files['main.tf'],vars=s.files['terraform.tfvars']
  if(c==='terraform state list'&&s.cmd!==5){log(s.resources.join('\n')||'No resources in state.');return}
  if(c==='terraform output'){log(s.version?'bucket = int378-exam-demo · instance = i-0a378demo':'No outputs in state.');return}
  if(c==='terraform show' || c==='terraform show '+s.planName){check(s.plan,'Create a plan before inspecting it.');log(s.diff);return}
  if(c==='terraform plan'&&s.version&&equal(main,tfMain.replace('exam-v1','exam-v'+s.version))&&equal(vars,tfVars)){log('No changes. Your infrastructure matches the configuration.');return}
  if(c.startsWith('terraform plan')&&[4,7].includes(s.cmd))s.cmd--
  if([3,6].includes(s.cmd)&&c.startsWith('terraform plan')&&!c.includes('destroy')){
   const edit=s.cmd===6
   check(equal(vars,tfVars),'Use the supplied simulated AMI, subnet and security group IDs in terraform.tfvars.')
   check(!/block_public_acls\s*=\s*false/.test(main),'block_public_acls is false. This lab requires all four public access protections to be true. Fix main.tf and re-plan.')
   check(equal(main,edit?tfMain.replace('exam-v1','exam-v2'):tfMain),edit?'Change only the Name tag to exam-v2. Leave the region, IDs, access block and other fields as supplied.':'Use the supplied main.tf with all four access flags true and the exam-v1 tag. The simulator checks the template.')
   check([suggestion(s),'terraform plan'].includes(c),'Use the suggested plan filename for this phase.')
   s.plan=JSON.stringify(s.files);s.planName=c.split('=')[1]||'';s.diff=commands[5][s.cmd][1].split('\nSaved')[0];log(s.diff+(s.planName?'\nSaved to '+s.planName:''));s.cmd++;if(!edit)s.step=2;return
  }
  if(c.startsWith('terraform apply')){
   check(s.plan&&[4,7].includes(s.cmd),'Create a plan before applying in this simulation.')
   if(s.plan!==JSON.stringify(s.files)){
    s.plan=null;s.cmd--;if(s.cmd===3)s.step=1
    throw Error('The files changed after planning. Run a new plan before applying in this simulator.')
   }
   check(c===('terraform apply '+s.planName).trim(),'Apply the file named in the last plan.')
   s.plan=null;s.resources=[...resources];s.version=s.cmd===4?1:2
  }
  if(c==='terraform validate'&&s.cmd>=2){
   check((equal(main,tfMain)||equal(main,tfMain.replace('exam-v1','exam-v2'))||equal(main,init(5).files['main.tf']))&&equal(vars,tfVars),'The configuration does not match the supported template. Check the fields, braces and supplied sample IDs.')
   if(s.cmd>2){log('Success! Configuration is valid for this exercise.');return}
  }
  if(s.cmd>1&&c==='terraform fmt'){log('Formatting checked.');return}
  if(c==='terraform workspace show'){log('default');return}
  if(c==='terraform state show aws_instance.web'){check(s.version,'The instance does not exist in the current state.');log('id = i-0a378demo   instance_type = t3.micro   Name = exam-v'+s.version);return}
  if(c==='terraform plan -destroy'&&s.cmd===9){log(commands[5][8][1]);return}
  if(s.cmd===10&&c==='no'){s.cmd=8;log('Destruction cancelled. Three resources remain.');return}
 }
 if(s.n===4&&s.cmd===0&&c.startsWith('docker build')){
  check(equal(s.files.Dockerfile,eg(4).Dockerfile),'Nginx listens on port 80. Use the supplied Dockerfile with EXPOSE 80. The host port belongs in docker run.')
  check(equal(s.files['index.html'],eg(4)['index.html']),'This check expects the supplied OpsLab deployment v1 page.')
 }
 const expected=suggestion(s)
 const alt=s.n===5&&[4,7].includes(s.cmd)&&!s.planName?'terraform apply':expected
 if(c!==alt&&c!==expected){
  const reason=c.startsWith('ssh ')?'Use the Ubuntu user, the exam.pem key and the public IP.':c.startsWith('docker run')?'Specify host port first, then the container port. Use the assigned name and tag.':c.startsWith('terraform destroy')?'Preview the destroy plan and review the state first.':'This terminal supports the exercise commands in sequence.'
  throw Error(reason+' Next command: '+alt)
 }
 if(s.n===5&&c==='yes'){s.resources=[];s.version=0}
 log(step[1]);s.cmd++
 if(step[2])s.step=step[2]
}

export function runBuild(s,mode){
 const secure=s.n===7
 const names=secure?['Test','Source analysis','Build image','Image scan','Release']:['Build','Test','Deploy']
 const j=s.files.Jenkinsfile
 const fail=(idx,why)=>{
  s.result={names,idx,why,mode}
  s.runs.unshift(s.result)
  if(s.runs.length>20)s.runs.pop()
 }
 if(!equal(j,eg(s.n).Jenkinsfile)){
  const problem=secure?'Use --exit-code 1 to block release on HIGH or CRITICAL findings. Keep the other sample stages unchanged.':'The test step must run python3 -m unittest -v. Keep the rest of the supplied pipeline unchanged.'
  fail(secure?3:1,problem);throw Error(problem)
 }
 if(!secure&&(!equal(s.files['app.py'],eg(6)['app.py'])||!equal(s.files['test_app.py'],eg(6)['test_app.py']))){
  const reason='This simulation expects the supplied app.py and test_app.py. Restore the changed file to run the pipeline.'
  fail(1,reason);throw Error(reason)
 }
 if(secure&&!equal(s.files.Dockerfile,eg(7).Dockerfile)){fail(2,'Dockerfile does not match the training image build.');throw Error(s.result.why)}
 if(secure){
  if(s.image==='Original training image'){
   fail(3,'Trivy exited 1. A simulated HIGH finding blocked Release. Inspect the report and rebuild using the patched training image.')
   s.step=2;return
  }
  check(s.step===2,'Run the original training image first to demonstrate the security gate.')
  fail(-1,'Bandit passed. No HIGH or CRITICAL findings in the patched sample. Credential bound, deployment complete.');s.step=3
 }else if(mode==='broken'){
  fail(1,'AssertionError · Expected heading changed. Test exited 1. Deployment skipped and the last passing build stays live.');s.step=3
 }else{
  fail(-1,'1 test passed · /srv/int378/index.html deployed · smoke test HTTP 200 · artifact archived.')
  if(s.step===1)s.step=2
  else if(mode==='fixed'&&s.step===3)s.step=4
 }
}
export function perform(s,action,value){
 const k=s.step
 if(finished(s))return
 if(action==='cmd')return shell(s,value)
 const next=()=>s.step++
 switch(s.n){
 case 1:
  check(s.name.trim(),'Enter an instance name, for example exam-web.')
  check(s.region==='Mumbai','This lab uses the Mumbai region (ap-south-1). Switch regions in the console bar.')
  check(s.ami==='Ubuntu','Select Ubuntu. The supplied SSH username and apt-get commands target the Ubuntu image.')
  check(s.size==='t3.micro','Choose t3.micro to match the approved practice size.')
  check(s.key==='exam.pem','Select exam.pem so the simulated SSH client can authenticate.')
  check(s.subnet==='exam-public'&&s.route.startsWith('0.0.0.0/0')&&s.ip==='Enable','The instance needs the public subnet, a default route to its internet gateway and a public IPv4 address.')
  check(s.ssh&&s.source==='My IP','Enable SSH from My IP. Opening port 22 to everyone is too broad for this exercise.')
  check(s.http,'Allow HTTP from the internet for this public demo. SSH alone does not expose the Nginx page.')
  check(Number(s.volume)>=8&&Number(s.volume)<=30&&Number.isInteger(Number(s.volume)),'Select 8–30 whole GiB for this training volume.')
  s.log=['Key exam.pem ready · permissions 400 · SSH allowed from My IP.'];next();break
 case 2:
  if(!k){
   check(s.user==='exam-student'&&s.group==='ExamOperators','Create exam-student in ExamOperators. The group grants permission to request a role.')
   check(s.mfa==='Authenticator app','Choose Authenticator app. The trust policy requires an MFA-authenticated session.')
  }else if(k===1){
   check(s.role==='ExamLogReader'&&s.assume==='sts:AssumeRole','Give ExamOperators permission to assume ExamLogReader. Direct S3 access would defeat this separation.')
   check(jsonMatches(s.files['trust.json'],roleFiles['trust.json']),'In trust.json require MFA by setting aws:MultiFactorAuthPresent to "true". Use the supplied principal and action.')
   check(jsonMatches(s.files['read.json'],roleFiles['read.json']),'In read.json grant only s3:GetObject for app/* and keep the prefix condition on ListBucket. A wildcard allows writes.')
  }else{
   const role=s.identity==='ExamLogReader',read=s.op==='s3:GetObject',prefix=s.path==='app/demo.txt'
   const ok=role&&read&&prefix
   s.test=(ok?'Allowed':'Implicit deny')+' · '+s.identity+' · '+s.op+' · '+s.path
   s.tests??=[]
   if(prefix)s.tests=[...new Set([...s.tests,role?read?'roleRead':'roleWrite':read?'userRead':'userWrite'])]
   if(!['userRead','roleRead','roleWrite'].every(v=>s.tests.includes(v)))return
  }
  next();break
 case 3:
  if(!k){
   check(s.stack==='int378-storage','Use int378-storage to match the stack referenced by the update.')
   check(equal(s.files['stack.yaml'],template),'Match the supplied YAML template and indentation. BlockPublicPolicy should be true for this lab.')
   if(action==='validate'){s.valid=true;return}
   check(s.valid,'Validate the edited template first. This check only models the provided YAML.')
  }else if(k===1)check(equal(s.files['stack.yaml'],update),'Under Tags, add Course with Value INT378. Match the indentation of the Environment tag. Use Insert Course tag or see Solution.')
  else if(k===2)check(s.change==='Modify','Adding this tag modifies Logs in place. No bucket is added or replaced.')
  else check(s.rollback==='Roll back to last working stack','A failed update should restore the last good stack. Deleting it would also remove its managed resources.')
  next();break
 case 6:case 7:
  if(k)return runBuild(s,action)
  if(s.n===6){
   check(s.definition==='Pipeline script from SCM'&&s.scm==='Git','Choose Pipeline script from SCM and the Git provider to load the repository Jenkinsfile.')
   check(s.branch==='*/main','Use */main for the protected training branch.')
   check(s.hook==='https://jenkins.example.test/github-webhook/','The sample receiver needs the /github-webhook/ path, including the trailing slash. Use the example.test host shown in Hint.')
  }else check(s.agent==='exam-linux'&&s.credential==='exam-release-token','Use the isolated exam-linux agent with the folder-scoped credential exam-release-token. Never put an actual secret in a Jenkinsfile.')
  next();break
 case 8:
  if(!k){
   check(equal(s.files['prometheus.yml'],eg(8)['prometheus.yml']),'Use port 9100 in prometheus.yml for Node Exporter. Port 9090 is the Prometheus server.')
   check(equal(s.files['alerts.yml'],eg(8)['alerts.yml']),'In alerts.yml use up{job="node"} == 0 for NodeDown. A value of 1 is healthy.')
  }else if(k===1){
   const j=matchQuery(s.expr)
   if(clean(s.expr)==='up{job="node"}'){s.chart=-1;return}
   check(j>=0,'Choose a sample metric expression or copy its exact PromQL from the solution. Rates use a time range such as [5m].')
   s.chart=j;s.queries=[...new Set([...s.queries,Math.min(j,3)])]
   if(s.queries.length<4)return
  }else if(action==='stop'){s.target='DOWN';s.clock=0;return}
  else if(action==='tick'){s.clock+=60;return}
  else {check(s.clock>=60,'The rule must remain true for one minute. Advance the evaluation clock before recovery.');s.target='UP'}
  next();break
 case 9:
  if(!k){
   check(s.datasource==='ExamMetrics'&&/^http:\/\/(127\.0\.0\.1|localhost):9090\/?$/.test(s.url)&&s.interval==='15s','Use ExamMetrics, http://127.0.0.1:9090 and a 15s interval. Port 3000 serves Grafana itself.')
  }else if(k===1){
   const j=metrics.indexOf(s.metric)
   check(!s.panels.includes(j),'That panel has already been added. Choose a different metric.')
   check(j===matchQuery(s.expr)&&(j!==3||matchQuery(s.second)===4),'Use the matching sample query. Network needs both receive and transmit expressions.')
   check(s.vis===(j===0||j===3?'Time series':'Gauge'),'Use a time series for CPU and network trends. Use a gauge for memory and disk snapshots.')
   check(s.unit===(j===3?'bytes/sec':'Percent (0–100)'),'Network rates are in bytes/sec. The other expressions already multiply the fraction by 100.')
   s.panels.push(j)
   if(s.panels.length<4){s.metric=metrics.find((v,i)=>!s.panels.includes(i));s.expr='';s.second='';return}
  }else check(s.title==='INT378 Host Overview'&&s.range==='Last 15 minutes'&&s.refresh==='15s','Use title INT378 Host Overview, range Last 15 minutes and refresh 15s.')
  next();break
 case 10:
  if(!k){
   check(s.fn==='int378-hello'&&s.runtime.startsWith('Python'),'Use the function name int378-hello and the Python runtime for the supplied handler.')
   check(s.role.startsWith('Create'),'The Lambda execution role needs permission to write CloudWatch Logs.')
  }else if(k===1)check(equal(s.files['lambda_function.py'],eg(10)['lambda_function.py']),'Use statusCode 200 for success. Keep the lambda_handler signature, event parsing and JSON body as supplied.')
  else if(k===2){
   let obj
   try{obj=JSON.parse(s.event)}catch{throw Error('Invalid JSON. Use double quotes around both the key and the sample name.')}
   check(obj&&typeof obj==='object'&&!Array.isArray(obj),'Use a JSON object for the event.')
   let name=obj.queryStringParameters?.name||obj.name||'student'
   check(typeof name==='string'&&name.length<=48,'Use a short fictional name string.')
   s.output=JSON.stringify({statusCode:200,headers:{'content-type':'application/json'},body:JSON.stringify({message:'Hello, '+name})},null,2)
   s.calls++
   if(obj.queryStringParameters?.name||obj.name)s.events=[...new Set([...s.events,obj.queryStringParameters?.name?'api':'direct'])]
   if(s.events.length<2)return
  }else check(Number(s.billed)===13,'Duration was 12.42 ms. The example REPORT rounds billed time up to the next whole millisecond.')
  next();break
 case 11:
  if(!k){
   check(s.grain==='Monthly'&&s.by==='Service','Compare equal monthly periods and group by Service to see each contributor.')
   check(s.service==='EC2','EC2 rose by $15. EBS and S3 increased by smaller amounts.')
   check(Number(s.growth)===25,'Divide the $20 increase by the previous $80 and multiply by 100.')
  }else if(k===1){
   check(s.resize&&s.retire,'Apply both approved optimizations. Check workload peaks and volume retention before acting on real resources.')
   check(Number(s.estimate)===76,'Subtract $18 and $6 from $100 to estimate the new monthly spend.')
  }else{
   check(s.period==='Monthly'&&Number(s.budget)===90,'Set a recurring monthly cost budget of $90.')
   check(Number(s.actual)===80&&Number(s.forecast)===100,'Set the actual threshold to 80% and forecast to 100%. Enter percentages, not the dollar amounts.')
  }
  next();break
 }
}

