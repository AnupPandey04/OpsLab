export const practicals = [
  {
    "unit": 1,
    "tool": 3,
    "name": "EC2 web hosting",
    "title": "Host a website on EC2",
    "aim": "Build a public subnet, connect to an instance and prove that its web server responds through the public IP.",
    "setup": "For the worked path use an instructor-approved AWS sandbox, the Mumbai region (ap-south-1), an Ubuntu LTS AMI and a key pair. Commands marked Bash run in Ubuntu or WSL. Keep private keys off shared computers.",
    "steps": [
      [
        "Check the account and costs",
        "For a new eligible student, choose Create an AWS Account on the AWS Free Tier page, verify email and phone, complete the required identity and payment checks, and review the plan offered. Secure the root login with MFA and use a separate lab identity for work. If you already have an account, use the sanctioned lab account. Check Billing, credits and expiry before launching. Public IPv4, disks and compute can incur charges. You can rehearse every step here without signing up."
      ],
      [
        "Create the network",
        "In VPC choose Create VPC, VPC only, name it exam-vpc and use 10.0.0.0/16. Create subnet exam-public with 10.0.1.0/24 in one Availability Zone. Create an internet gateway and attach it to exam-vpc. Create a route table in this VPC. Keep the local route and add 0.0.0.0/0 targeting the internet gateway. Explicitly associate exam-public with that route table."
      ],
      [
        "Launch and restrict access",
        "In EC2 create a security group in exam-vpc. Allow inbound TCP 22 only from My IP and TCP 80 from the examiner’s IP or 0.0.0.0/0 for an intentionally public lab page. Keep outbound access for package installation. Launch an Ubuntu LTS instance of an approved size with a new .pem key pair, exam-public, public IPv4 enabled and this security group. Wait for status checks to pass. Copy its public IPv4. Use your actual IP in place of the documentation example."
      ],
      [
        "Connect and deploy",
        "On your client, store the private key securely. Use chmod on a Linux filesystem. Windows PowerShell can run the ssh line with the path to a key readable only by your user. On the Ubuntu instance, install Nginx and write the page.",
        [
          "Client · Bash",
          "chmod 400 exam.pem\nssh -i exam.pem ubuntu@203.0.113.10"
        ],
        [
          "Instance · Bash",
          "sudo apt-get update\nsudo apt-get install -y nginx\nsudo systemctl enable --now nginx\necho '<h1>INT378 - Anup</h1>' | sudo tee /var/www/html/index.html\nsudo nginx -t\ncurl -i http://localhost/"
        ]
      ],
      [
        "Prove external access",
        "From your own computer open http://PUBLIC_IP or run this command with the real IP. Capture the address bar and response, plus the route table and security group. curl.exe works in PowerShell. A successful localhost test alone only proves that the local server responds.",
        [
          "Client · Bash",
          "curl -i http://203.0.113.10/"
        ]
      ],
      [
        "Know the alternatives",
        "For Apache on a fresh Ubuntu machine, run the commands below instead of Nginx. For Windows Server, restrict TCP 3389 to My IP, download the RDP file from Connect, decrypt the Administrator password privately with your key and connect using Remote Desktop. A Windows alternative is IIS. Use only the OS path assigned to you.",
        [
          "Ubuntu · Apache option",
          "sudo apt-get update\nsudo apt-get install -y apache2\nsudo systemctl enable --now apache2\necho '<h1>INT378 - Apache</h1>' | sudo tee /var/www/html/index.html"
        ],
        [
          "Windows Server · administrator PowerShell",
          "Install-WindowsFeature Web-Server\nSet-Content C:\\inetpub\\wwwroot\\index.html '<h1>INT378 - IIS</h1>'\nInvoke-WebRequest http://localhost/ -UseBasicParsing"
        ]
      ]
    ],
    "proof": "HTTP 200 and the INT378 heading appear from a second machine. Explain the path through the gateway, route, security group and port 80 listener.",
    "fix": [
      [
        "SSH times out",
        "Check the current public IP, subnet route, gateway attachment, source /32, network ACL and port 22. Permission denied instead suggests an incorrect key or OS username."
      ],
      [
        "Local page works, public page fails",
        "Check inbound HTTP, the OS firewall and the listener with sudo ss -ltnp. Use http, since this example has no TLS configuration."
      ]
    ],
    "clean": "After saving evidence, terminate only the disposable instance. Check for retained volumes and allocated IPs. Remove your lab-only subnet, gateway, security group and VPC after dependencies are gone.",
    "quiz": [
      [
        "Which CIDR sends all non-local IPv4 traffic toward the internet gateway?",
        "0.0.0.0/0",
        "A /0 prefix matches every IPv4 address. More specific routes take precedence."
      ],
      [
        "Which inbound TCP port serves the page over plain HTTP?",
        "80",
        "Plain HTTP uses TCP 80 by default. HTTPS uses 443 and SSH uses 22. Allowing SSH alone does not let the browser reach the web server."
      ],
      [
        "Which Linux user is typical for the official Ubuntu AMI?",
        "ubuntu",
        "The user depends on the AMI. Amazon Linux usually uses ec2-user."
      ]
    ],
    "refs": [
      [
        "EC2 walkthrough",
        "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EC2_GetStarted.html"
      ],
      [
        "Free Tier eligibility",
        "https://aws.amazon.com/free/"
      ]
    ]
  },
  {
    "unit": 5,
    "tool": 3,
    "name": "IAM, MFA and RBAC",
    "title": "Prove least privilege with IAM",
    "aim": "Create a user and group, require MFA to assume a role, then demonstrate one permitted action and one denied action.",
    "setup": "Use a disposable account or training environment with IAM administration and an existing private S3 bucket containing app/demo.txt. Replace the sample account ID and bucket name throughout. Use a test identity with no other grants.",
    "steps": [
      [
        "Create a test user and group",
        "As the lab administrator, open IAM, create group ExamOperators and a console user exam-student, then add the user to that group. Under the user’s Security credentials choose Assign MFA device. Choose an authenticator app, scan the QR privately and provide two consecutive codes. Sign out and verify the MFA prompt in a separate browser session. Never record a QR code, OTP or credentials in screenshots."
      ],
      [
        "Define who may assume the role",
        "From Roles choose Create role and Custom trust policy. Create ExamLogReader using this trust document. The account principal delegates access to permitted identities in this account. The condition requires an MFA-authenticated session.",
        [
          "trust.json",
          "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [{\n    \"Effect\": \"Allow\",\n    \"Principal\": {\"AWS\": \"arn:aws:iam::123456789012:root\"},\n    \"Action\": \"sts:AssumeRole\",\n    \"Condition\": {\"Bool\": {\"aws:MultiFactorAuthPresent\": \"true\"}}\n  }]\n}"
        ]
      ],
      [
        "Grant the group permission to switch",
        "Under Policies create a custom policy using the JSON editor. Attach it to ExamOperators. This grants permission to request temporary role credentials. Do not attach a broad S3 policy to the group.",
        [
          "assume.json",
          "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [{\n    \"Effect\": \"Allow\",\n    \"Action\": \"sts:AssumeRole\",\n    \"Resource\": \"arn:aws:iam::123456789012:role/ExamLogReader\"\n  }]\n}"
        ]
      ],
      [
        "Scope the role to one prefix",
        "Create this second permissions policy and attach it to ExamLogReader. Keep the bucket-level list permission separate from the object-level read permission. The optional list operation needs a prefix beginning with app/.",
        [
          "read.json",
          "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [\n    {\n      \"Effect\": \"Allow\",\n      \"Action\": \"s3:ListBucket\",\n      \"Resource\": \"arn:aws:s3:::exam-logs-example\",\n      \"Condition\": {\"StringLike\": {\"s3:prefix\": \"app/*\"}}\n    },\n    {\n      \"Effect\": \"Allow\",\n      \"Action\": \"s3:GetObject\",\n      \"Resource\": \"arn:aws:s3:::exam-logs-example/app/*\"\n    }\n  ]\n}"
        ]
      ],
      [
        "Switch, test and compare",
        "Sign in as exam-student with MFA. Use the account menu, Switch role, and enter your account ID and ExamLogReader. Verify the role indicator. For a CLI demonstration use the lab’s temporary MFA-authenticated role session, or the profile below if your lab already supplies the source profile exam-user and a virtual MFA device. Run the commands in Bash. Do not paste credentials into OpsLab. Before assumption the group alone cannot read the object. After assumption, expect an assumed-role ARN and successful listing. Use the IAM Policy Simulator separately to test PutObject on app/demo.txt and GetObject outside app/ without writing anything.",
        [
          "~/.aws/config · optional profile",
          "[profile exam-reader]\nrole_arn = arn:aws:iam::123456789012:role/ExamLogReader\nsource_profile = exam-user\nmfa_serial = arn:aws:iam::123456789012:mfa/exam-student\nregion = ap-south-1"
        ],
        [
          "Bash",
          "aws sts get-caller-identity --profile exam-reader\naws s3api list-objects-v2 --bucket exam-logs-example --prefix app/ --profile exam-reader\naws s3api get-object --bucket exam-logs-example --key app/demo.txt ./exam-copy.txt --profile exam-reader"
        ]
      ]
    ],
    "proof": "Show MFA sign-in, group membership, the assumed-role session and a test matrix. GetObject on app/demo.txt is allowed. PutObject on that key and GetObject on private/demo.txt have no grant under these policies.",
    "fix": [
      [
        "Switch role is denied",
        "Check the account number, exact role ARN, MFA session and both policies. A permissions boundary, organization control or explicit deny can still block access."
      ],
      [
        "The console cannot browse all buckets",
        "A narrowly scoped CLI action can work even if console navigation needs extra listing permissions. Test the named object directly. For SSE-KMS also inspect key permissions."
      ]
    ],
    "clean": "Switch back, sign out and delete the local sample copy. Have the lab administrator detach and remove only the temporary policies, user, MFA association, group and role created here.",
    "quiz": [
      [
        "Which AWS STS action requests a role session?",
        "sts:AssumeRole",
        "The group grants this action and the role trust policy accepts the caller."
      ],
      [
        "Which IAM action reads a known S3 object?",
        "s3:GetObject",
        "ListBucket returns keys. GetObject retrieves the object data."
      ],
      [
        "Which policy names the principals that can assume a role?",
        "trust policy|role trust policy|trust",
        "The role’s permissions policy controls what the session may do after assumption."
      ]
    ],
    "refs": [
      [
        "Switching roles",
        "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_permissions-to-switch.html"
      ],
      [
        "MFA setup",
        "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa_enable_virtual.html"
      ]
    ]
  },
  {
    "unit": 2,
    "tool": 3,
    "name": "CloudFormation stacks",
    "title": "Create, update and roll back a stack",
    "aim": "Provision private storage from a YAML template, inspect a change set, update tags and explain rollback versus Terraform recovery.",
    "setup": "Use AWS CLI v2 in Bash with a temporary lab identity and the correct region. The sample bucket gets an automatically generated name. Leave it empty for cleanup.",
    "steps": [
      [
        "Write a template",
        "Save the following as stack.yaml. Resources is the required section here. Logs is the logical ID. Ref returns the physical bucket name. The Environment parameter becomes a tag.",
        [
          "stack.yaml",
          "AWSTemplateFormatVersion: '2010-09-09'\nDescription: INT378 storage lab\nParameters:\n  Environment:\n    Type: String\n    Default: dev\nResources:\n  Logs:\n    Type: AWS::S3::Bucket\n    Properties:\n      PublicAccessBlockConfiguration:\n        BlockPublicAcls: true\n        BlockPublicPolicy: true\n        IgnorePublicAcls: true\n        RestrictPublicBuckets: true\n      Tags:\n        - Key: Environment\n          Value: !Ref Environment\nOutputs:\n  BucketName:\n    Value: !Ref Logs"
        ]
      ],
      [
        "Validate and create",
        "Confirm the identity. Validate the template syntax, then create the stack and wait for completion. Validation cannot guarantee resource quotas or permissions. In the console inspect Events, Resources and Outputs.",
        [
          "Bash",
          "export AWS_DEFAULT_REGION=ap-south-1\naws sts get-caller-identity\ncp stack.yaml baseline.yaml\naws cloudformation validate-template --template-body file://stack.yaml\naws cloudformation create-stack --stack-name int378-storage --template-body file://stack.yaml\naws cloudformation wait stack-create-complete --stack-name int378-storage\naws cloudformation describe-stacks --stack-name int378-storage --query 'Stacks[0].[StackStatus,Outputs]'"
        ]
      ],
      [
        "Modify and preview",
        "Under Tags, append the second tag shown below at the same indentation as the first list item. Keep Outputs outside Resources. Validate again and create an UPDATE change set. Confirm the resource is Logs and the change is Modify. Inspect Replacement before continuing.",
        [
          "Additional entry under Tags",
          "        - Key: Course\n          Value: INT378"
        ],
        [
          "Bash",
          "aws cloudformation validate-template --template-body file://stack.yaml\naws cloudformation create-change-set --stack-name int378-storage --change-set-name add-course --change-set-type UPDATE --template-body file://stack.yaml\naws cloudformation wait change-set-create-complete --stack-name int378-storage --change-set-name add-course\naws cloudformation describe-change-set --stack-name int378-storage --change-set-name add-course --query 'Changes[].ResourceChange'"
        ]
      ],
      [
        "Apply, verify and rehearse rollback",
        "Execute only after reviewing the diff. Wait for UPDATE_COMPLETE, then check the Course tag on the physical bucket. To undo a successful change, submit baseline.yaml as another reviewed update, using a new change-set name. During a failed update with normal rollback enabled, inspect the first failed event and wait for UPDATE_ROLLBACK_COMPLETE. If recovery stalls at UPDATE_ROLLBACK_FAILED, fix the dependency and use Continue update rollback.",
        [
          "Bash",
          "aws cloudformation execute-change-set --stack-name int378-storage --change-set-name add-course\naws cloudformation wait stack-update-complete --stack-name int378-storage\naws cloudformation describe-stack-events --stack-name int378-storage --max-items 8\nBUCKET=$(aws cloudformation describe-stacks --stack-name int378-storage --query 'Stacks[0].Outputs[0].OutputValue' --output text)\naws s3api get-bucket-tagging --bucket \"$BUCKET\""
        ]
      ],
      [
        "Compare the IaC workflow",
        "CloudFormation uses AWS-managed stacks, YAML or JSON, change sets and service-managed rollback. Terraform uses providers and HCL, a state backend, plan and apply. A failed Terraform apply may have made partial changes. Inspect state and live resources, correct the configuration and plan again. Never let both tools manage the same object in this exercise."
      ]
    ],
    "proof": "Record CREATE_COMPLETE, the generated name, the proposed tag modification and UPDATE_COMPLETE. Show either the restored baseline or explain the failure recovery path.",
    "fix": [
      [
        "No changes in change set",
        "Check that the modified file was saved and that the deployed properties actually differ."
      ],
      [
        "DELETE_FAILED",
        "An S3 bucket must be empty, including versions and delete markers if present. Confirm ownership before removing any lab data."
      ]
    ],
    "clean": "For the empty disposable stack, run aws cloudformation delete-stack --stack-name int378-storage and then aws cloudformation wait stack-delete-complete --stack-name int378-storage.",
    "quiz": [
      [
        "Which template section declares the infrastructure?",
        "Resources",
        "Parameters feed the template. Resources declares the objects."
      ],
      [
        "What previews an update before execution?",
        "change set|changeset|change-set",
        "A change set describes modifications, additions, deletions and potential replacements."
      ],
      [
        "Which status indicates a failed update returned to its previous stable state?",
        "UPDATE_ROLLBACK_COMPLETE",
        "UPDATE_COMPLETE indicates success. UPDATE_ROLLBACK_FAILED needs intervention."
      ]
    ],
    "refs": [
      [
        "Change sets",
        "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html"
      ]
    ]
  },
  {
    "unit": 1,
    "tool": 1,
    "name": "Docker and Docker Hub",
    "title": "Build and distribute a web image",
    "aim": "Build an Nginx image, publish the website, push a version to Docker Hub and reproduce it on a second machine.",
    "setup": "Use Docker Desktop in Linux container mode or Docker Engine on two lab machines. Run the example in Bash or WSL. Use a lab registry account. Keep personal data, tokens and keys outside the build folder.",
    "steps": [
      [
        "Create the web project",
        "In a fresh directory called exam-web, save the two files below. Check docker version shows both Client and Server. The final dot in the build command supplies this directory as the build context.",
        [
          "index.html",
          "<!doctype html>\n<html lang=\"en\"><title>INT378</title>\n<h1>OpsLab deployment v1</h1></html>"
        ],
        [
          "Dockerfile",
          "FROM nginx:alpine\nCOPY index.html /usr/share/nginx/html/index.html\nEXPOSE 80"
        ]
      ],
      [
        "Build and test locally",
        "Tag the image v1. Bind host port 8082 to container port 80 on loopback so this test stays local. EXPOSE documents the internal port. The -p flag publishes it.",
        [
          "Machine A · Bash",
          "docker build -t exam-web:v1 .\ndocker image ls\ndocker run -d --name exam-a -p 127.0.0.1:8082:80 exam-web:v1\ndocker ps\ncurl -i http://127.0.0.1:8082/\ndocker logs exam-a"
        ]
      ],
      [
        "Publish a tagged image",
        "Create an exam-web repository in your approved Docker Hub namespace. Set HUB to your actual lowercase username. Authenticate interactively and use a token if prompted. Capture the pushed digest. This transfers the image to the registry if run outside OpsLab.",
        [
          "Machine A · Bash",
          "HUB=yourdockerid\ndocker login\ndocker tag exam-web:v1 \"$HUB/exam-web:v1\"\ndocker push \"$HUB/exam-web:v1\"\ndocker logout"
        ]
      ],
      [
        "Pull from another system",
        "Use a compatible CPU architecture on the second machine. Sign in there too for a private repository. Compare the pull digest with the pushed digest and verify the same page on a different host port.",
        [
          "Machine B · Bash",
          "HUB=yourdockerid\ndocker pull \"$HUB/exam-web:v1\"\ndocker run -d --name exam-b -p 127.0.0.1:8083:80 \"$HUB/exam-web:v1\"\ncurl -i http://127.0.0.1:8083/\ndocker inspect -f '{{.State.Status}}' exam-b"
        ]
      ],
      [
        "Demonstrate lifecycle operations",
        "Inspect status after each operation. A stopped container retains its writable layer until removal. Removing a container does not delete its image. For persistent application data, mount a volume.",
        [
          "Machine B · Bash",
          "docker pause exam-b\ndocker unpause exam-b\ndocker stop exam-b\ndocker ps -a\ndocker start exam-b\ndocker restart exam-b\ndocker stop exam-b\ndocker rm exam-b\ndocker image ls"
        ]
      ]
    ],
    "proof": "The response contains OpsLab deployment v1 on both machines. Show the tagged registry image, matching digest and a running, stopped and removed container.",
    "fix": [
      [
        "Port already allocated",
        "Use another host port such as 8084. Keep the target Nginx port at 80."
      ],
      [
        "Push denied",
        "Check login, repository permissions and the namespace before the slash. A local image named exam-web alone has no user namespace."
      ]
    ],
    "clean": "On A run docker stop exam-a and docker rm exam-a. Sign out on B. Remove only the temporary tags you created if the examiner permits.",
    "quiz": [
      [
        "Fill the mapping for host 8082 to container 80, without an IP address.",
        "8082:80",
        "The host port is on the left and the process receives traffic on the right."
      ],
      [
        "Which command lists even stopped containers?",
        "docker ps -a|docker container ls -a|docker ps --all",
        "docker ps alone shows running containers."
      ],
      [
        "Which identifier verifies exact registry content even if a tag moves?",
        "digest|image digest|sha256 digest",
        "A digest identifies image content while a tag can be reassigned."
      ]
    ],
    "refs": [
      [
        "Docker build and push",
        "https://docs.docker.com/get-started/introduction/build-and-push-first-image/"
      ]
    ]
  },
  {
    "unit": 2,
    "tool": 0,
    "name": "Terraform lifecycle",
    "title": "Manage EC2 and S3 with Terraform",
    "aim": "Initialize, validate and apply HCL, inspect the state, modify a tag and plan a controlled teardown.",
    "setup": "Use a fresh folder for this lab, a temporary sandbox session, AWS CLI and an existing approved subnet and security group in ap-south-1. The example creates a private EC2 host and a private S3 bucket. OpsLab never runs these commands.",
    "steps": [
      [
        "Install and check the tools",
        "From the HashiCorp installation page choose your OS and CPU, verify the published checksum, unzip the CLI and add its folder to PATH. On Windows reopen PowerShell. On Linux place the executable in a directory on PATH. Check the active account and region. Keep the existing state from other experiments outside this directory.",
        [
          "Terminal",
          "terraform version\naws sts get-caller-identity\naws configure get region"
        ]
      ],
      [
        "Write the infrastructure",
        "Save main.tf. The subnet and group must belong to the same VPC. Choose an available x86-64 Amazon Linux AMI in Mumbai and check the permitted instance size. The generated bucket suffix avoids choosing a global name manually.",
        [
          "main.tf",
          "terraform {\n  required_providers {\n    aws = {\n      source = \"hashicorp/aws\"\n      version = \"~> 5.0\"\n    }\n  }\n}\nprovider \"aws\" {\n  region = \"ap-south-1\"\n}\nvariable \"ami\" { type = string }\nvariable \"subnet_id\" { type = string }\nvariable \"sg_id\" { type = string }\n\nresource \"aws_instance\" \"web\" {\n  ami                         = var.ami\n  instance_type               = \"t3.micro\"\n  subnet_id                   = var.subnet_id\n  vpc_security_group_ids      = [var.sg_id]\n  associate_public_ip_address = false\n  tags = { Name = \"exam-v1\" }\n}\nresource \"aws_s3_bucket\" \"logs\" {\n  bucket_prefix = \"int378-exam-\"\n  tags = { Course = \"INT378\" }\n}\nresource \"aws_s3_bucket_public_access_block\" \"guard\" {\n  bucket                  = aws_s3_bucket.logs.id\n  block_public_acls       = true\n  block_public_policy     = true\n  ignore_public_acls      = true\n  restrict_public_buckets = true\n}\noutput \"bucket\" { value = aws_s3_bucket.logs.id }\noutput \"instance\" { value = aws_instance.web.id }"
        ]
      ],
      [
        "Set the inputs and preview",
        "Replace all three sample IDs with values from your sandbox. Do not put AWS keys in this file. Initialize the provider, format and validate the configuration, then inspect the saved plan. Expect three resources to add in an empty workspace.",
        [
          "terraform.tfvars",
          "ami       = \"ami-REPLACE\"\nsubnet_id = \"subnet-REPLACE\"\nsg_id     = \"sg-REPLACE\""
        ],
        [
          "Terminal",
          "terraform init\nterraform fmt\nterraform validate\nterraform plan -out=create.tfplan\nterraform show create.tfplan"
        ]
      ],
      [
        "Apply and inspect state",
        "A saved plan executes without another interactive approval. Run the first command only after reviewing the plan and cost. Compare the IDs with the console. A repeat plan should find zero changes. Never edit state by hand.",
        [
          "Terminal",
          "terraform apply create.tfplan\nterraform output\nterraform state list\nterraform state show aws_instance.web\nterraform plan"
        ]
      ],
      [
        "Modify and protect state",
        "Change only the Name tag to exam-v2. Expect an in-place tag update. If a replacement appears, inspect it before applying. The local terraform.tfstate maps resource addresses to IDs. Keep state, backups, secrets and plan files private. Commit .terraform.lock.hcl to share the provider selections. Teams should use a protected remote backend with locking.",
        [
          "Terminal",
          "terraform plan -out=update.tfplan\nterraform show update.tfplan\nterraform apply update.tfplan\nterraform plan"
        ],
        [
          ".gitignore",
          ".terraform/\n*.tfstate*\n*.tfplan\n*.tfvars\ncrash.log"
        ]
      ],
      [
        "Rehearse destruction",
        "Check the active account, workspace and resource list again. For these disposable resources only, review terraform plan -destroy. If approved, run terraform destroy and inspect its prompt before confirming. The reference makes the access block depend on the bucket, so Terraform can reverse their order during removal.",
        [
          "Terminal · preview only",
          "terraform workspace show\nterraform state list\nterraform plan -destroy"
        ]
      ]
    ],
    "proof": "Show three tracked addresses, the bucket and instance outputs, a single tag update and an empty state list after approved destruction. Explain why a plan alone creates nothing.",
    "fix": [
      [
        "InvalidAMIID.NotFound",
        "Choose an AMI available in ap-south-1. Check architecture, region and access."
      ],
      [
        "State lock error",
        "Check for an active apply and the selected backend. Coordinate with its owner before treating a lock as stale. Never delete state to bypass it."
      ]
    ],
    "clean": "After approved terraform destroy, run terraform state list and check that the lab instance and bucket are gone. Retain the provided subnet and group. Store evidence privately.",
    "quiz": [
      [
        "Which command downloads the providers and initializes the backend?",
        "terraform init",
        "validate needs the provider schemas initialized first."
      ],
      [
        "Which command lists the addresses Terraform manages?",
        "terraform state list",
        "The state connects resource addresses to remote IDs."
      ],
      [
        "What plan command previews teardown without applying it?",
        "terraform plan -destroy",
        "terraform destroy asks to proceed with removal. The plan command previews only."
      ]
    ],
    "refs": [
      [
        "Install Terraform",
        "https://developer.hashicorp.com/terraform/install"
      ],
      [
        "Terraform on AWS",
        "https://developer.hashicorp.com/terraform/tutorials/aws-get-started"
      ],
      [
        "Remote state",
        "https://developer.hashicorp.com/terraform/language/backend/s3"
      ]
    ]
  },
  {
    "unit": 3,
    "tool": 2,
    "name": "Jenkins and GitHub",
    "title": "Deploy on a successful GitHub push",
    "aim": "Connect a GitHub repository to Jenkins. Build a page, run a unit test, deploy only on success and confirm a failed test prevents release.",
    "setup": "Use an approved disposable Jenkins controller with a trusted Linux agent labelled exam-linux. The agent needs Git, Python 3, curl and Docker. Use a new private training repository with a protected main branch. Never connect an untrusted pull request to a privileged agent.",
    "steps": [
      [
        "Start and unlock Jenkins",
        "One lab option is the official Jenkins container on a Docker host. Port 8081 avoids the Oracle listener conflict on 8080. Open http://localhost:8081, use the initial password privately, install suggested plugins and create the administrator. Ensure Pipeline, Git, GitHub and Credentials Binding are present. An existing college Jenkins instance can skip this step.",
        [
          "Controller host · Bash",
          "docker volume create int378-jenkins\ndocker run -d --name exam-jenkins -p 127.0.0.1:8081:8080 -v int378-jenkins:/var/jenkins_home jenkins/jenkins:lts-jdk21\ndocker exec exam-jenkins cat /var/jenkins_home/secrets/initialAdminPassword"
        ]
      ],
      [
        "Prepare a deployment destination",
        "In Manage Jenkins, Nodes, create or select a dedicated Linux agent, one executor, label exam-linux, with a writable remote root. For a new inbound agent use the node page’s generated launch command over WebSocket with a supported Java runtime. Protect the agent secret. The following setup runs on that agent. Replace jenkins with its actual OS account. The web container serves only the mounted lab folder on loopback.",
        [
          "Agent · Bash",
          "sudo install -d -o jenkins -g jenkins -m 0755 /srv/int378\ndocker run -d --name exam-site -p 127.0.0.1:8085:80 -v /srv/int378:/usr/share/nginx/html:ro nginx:alpine\npython3 --version\ngit --version"
        ]
      ],
      [
        "Write a tiny application and test",
        "Put these files in the repository root. The Python script generates an HTML artifact. Before pushing, run python3 -m unittest -v in that directory. Expect one passing test.",
        [
          "app.py",
          "def heading():\n    return \"INT378 build passed\"\n\n\nif __name__ == \"__main__\":\n    print(\"<h1>\" + heading() + \"</h1>\")"
        ],
        [
          "test_app.py",
          "import unittest\nfrom app import heading\n\n\nclass SiteTest(unittest.TestCase):\n    def test_heading(self):\n        self.assertEqual(heading(), \"INT378 build passed\")"
        ]
      ],
      [
        "Define the pipeline",
        "Save Jenkinsfile at the repository root. In a Pipeline from SCM job, Jenkins checks out the selected branch by default. A failed sh step normally stops later stages. The final curl is the deployment smoke test.",
        [
          "Jenkinsfile",
          "pipeline {\n  agent { label 'exam-linux' }\n  options { disableConcurrentBuilds() }\n  triggers { githubPush() }\n  stages {\n    stage('Build') {\n      steps { sh 'python3 app.py > index.html' }\n    }\n    stage('Test') {\n      steps {\n        sh 'python3 -m unittest -v'\n        sh 'grep -q \"INT378 build passed\" index.html'\n      }\n    }\n    stage('Deploy') {\n      steps {\n        sh 'install -m 644 index.html /srv/int378/index.html'\n        sh 'curl -fsS http://127.0.0.1:8085/ | grep -q \"INT378 build passed\"'\n      }\n    }\n  }\n  post {\n    success { archiveArtifacts artifacts: 'index.html', fingerprint: true }\n  }\n}"
        ]
      ],
      [
        "Connect GitHub",
        "Commit the three files to the training repository. In Jenkins create a Pipeline job, choose Pipeline script from SCM, select Git, supply the repository URL and a read-only credential for a private repository. Set the branch to */main and script path to Jenkinsfile. Run Build Now once to register the trigger. In GitHub Settings, Webhooks, add the instructor-approved reachable HTTPS URL ending in /github-webhook/, select application/json and push events. Configure a matching webhook secret on the receiver and GitHub. Keep TLS verification enabled."
      ],
      [
        "Prove both paths",
        "Push a small change to main and inspect GitHub’s Recent Deliveries, then the Jenkins build cause, stage view, console and archived HTML. On the agent run the smoke test below. To demonstrate a failure on the disposable repo, change the test’s expected heading, build, verify that Deploy is skipped, then restore the test. If GitHub cannot reach the local controller, demonstrate Build Now separately and clearly state that webhook delivery still needs a reachable endpoint.",
        [
          "Agent · Bash",
          "curl -fsS http://127.0.0.1:8085/"
        ]
      ]
    ],
    "proof": "Show a push delivery with a 2xx response, a matching build number and commit, passing tests and the deployed heading. For the failing run, show the skipped stage and unchanged prior page.",
    "fix": [
      [
        "GitHub cannot deliver",
        "localhost belongs to the calling machine. A loopback-only Jenkins needs a sanctioned HTTPS gateway or campus integration reachable from GitHub. Check the trailing slash and GitHub plugin."
      ],
      [
        "Waiting for executor or permission denied",
        "Check that the exam-linux label matches an online agent and that its account can write /srv/int378. The controller and agent have separate filesystems."
      ]
    ],
    "clean": "Keep the agent and web destination for practical 7. Afterwards remove the lab webhook and test credentials, stop the lab containers and retain logs only after removing secrets.",
    "quiz": [
      [
        "What path receives the Jenkins GitHub plugin webhook?",
        "/github-webhook/|github-webhook/",
        "Use this path on the reachable Jenkins base URL. The plugin handles the delivery."
      ],
      [
        "Which file stores the declarative pipeline in Git?",
        "Jenkinsfile",
        "The job reads it from the selected branch."
      ],
      [
        "Which shell exit code normally means success?",
        "0|zero",
        "A nonzero test process normally fails the Jenkins sh step, skipping Deploy."
      ]
    ],
    "refs": [
      [
        "Jenkins setup",
        "https://www.jenkins.io/doc/book/installing/docker/"
      ],
      [
        "GitHub integration",
        "https://plugins.jenkins.io/github/"
      ],
      [
        "Pipeline syntax",
        "https://www.jenkins.io/doc/book/pipeline/syntax/"
      ]
    ]
  },
  {
    "unit": 5,
    "tool": 2,
    "name": "DevSecOps pipeline",
    "title": "Add security gates and reports",
    "aim": "Analyze source code, scan a Docker image, bind a secret only during release and archive evidence even when a check fails.",
    "setup": "Reuse practical 6’s app.py, test_app.py and trusted agent. For an independent attempt, create the same two files below. Use a disposable agent with Docker access, Python 3, a virtual environment and a working Trivy CLI. The controller needs the Credentials Binding plugin.",
    "steps": [
      [
        "Prepare the scanner and secret",
        "Install Bandit in an agent virtual environment and make its bin directory available through the Jenkins node’s PATH. Install Trivy for your OS using the vendor package linked below. Confirm the commands work as the agent identity. In Jenkins Credentials, add a folder-scoped Secret text credential with ID exam-release-token. Use a disposable dummy lab value. The example checks binding only. A real deployment would authenticate to its destination with a restricted credential.",
        [
          "Agent · Bash",
          "python3 -m venv \"$HOME/exam-tools\"\n\"$HOME/exam-tools/bin/pip\" install bandit\n\"$HOME/exam-tools/bin/bandit\" --version\ntrivy --version\ndocker version"
        ]
      ],
      [
        "Prepare the exact build inputs",
        "Use these two small Python files and a Dockerfile in the repository root. Exclude everything except the generated page and Dockerfile from the image context. Keep reports outside the image. The release uses the static file on the same host as practical 6.",
        [
          "app.py",
          "def heading():\n    return \"INT378 build passed\"\n\n\nif __name__ == \"__main__\":\n    print(\"<h1>\" + heading() + \"</h1>\")"
        ],
        [
          "test_app.py",
          "import unittest\nfrom app import heading\n\n\nclass SiteTest(unittest.TestCase):\n    def test_heading(self):\n        self.assertEqual(heading(), \"INT378 build passed\")"
        ],
        [
          "Dockerfile",
          "FROM nginx:alpine\nCOPY index.html /usr/share/nginx/html/index.html"
        ],
        [
          ".dockerignore",
          "*\n!Dockerfile\n!index.html"
        ]
      ],
      [
        "Add the checks",
        "Replace the training Jenkinsfile with this example. The source scanner fails on findings under its default policy. The image scan returns a nonzero status on HIGH or CRITICAL findings. Single-quoted Groovy shell strings let the shell expand the secret inside its scope. Do not echo the value. A trusted, isolated agent is still required.",
        [
          "Jenkinsfile",
          "pipeline {\n  agent { label 'exam-linux' }\n  options { disableConcurrentBuilds() }\n  triggers { githubPush() }\n  environment { IMAGE = \"int378-site:${BUILD_NUMBER}\" }\n  stages {\n    stage('Test') {\n      steps { sh 'python3 -m unittest -v' }\n    }\n    stage('Source analysis') {\n      steps {\n        sh 'mkdir -p reports'\n        sh 'bandit -r app.py -f json -o reports/source.json'\n      }\n    }\n    stage('Build image') {\n      steps {\n        sh 'python3 app.py > index.html'\n        sh 'docker build -t \"$IMAGE\" .'\n      }\n    }\n    stage('Image scan') {\n      steps {\n        sh 'trivy image --scanners vuln --severity HIGH,CRITICAL --exit-code 1 --format json --output reports/image.json \"$IMAGE\"'\n      }\n    }\n    stage('Release') {\n      steps {\n        withCredentials([string(credentialsId: 'exam-release-token', variable: 'RELEASE_TOKEN')]) {\n          sh '''\n            set +x\n            test -n \"$RELEASE_TOKEN\"\n            install -m 644 index.html /srv/int378/index.html\n          '''\n        }\n      }\n    }\n  }\n  post {\n    always {\n      archiveArtifacts artifacts: 'reports/*.json', allowEmptyArchive: true\n    }\n  }\n}"
        ]
      ],
      [
        "Run and read the reports",
        "Run the job and open Build, Artifacts. In source.json inspect results, test_id, issue_severity and line_number. In image.json inspect Results, Vulnerabilities, VulnerabilityID, PkgName, InstalledVersion and FixedVersion when available. If the first gate stops the job, the image report may not exist yet. The always block preserves the reports produced so far."
      ],
      [
        "Show remediation and retest",
        "For a safe local demonstration of a static finding, scan the disposable example below without running the example file. Bandit usually reports B101 for assert. Explain that optimized Python can remove assertions. Replace the assertion with explicit validation, scan again and compare reports. For a flagged base image choose a patched approved version, rebuild, rescan and record any unresolved findings.",
        [
          "Disposable local exercise · Bash",
          "echo 'def validate(x):' > sample_check.py\necho '    assert x > 0' >> sample_check.py\nbandit sample_check.py -f json -o before.json\necho 'def validate(x):' > sample_check.py\necho '    if x <= 0: raise ValueError(\"positive value required\")' >> sample_check.py\nbandit sample_check.py -f json -o after.json"
        ]
      ]
    ],
    "proof": "Identify the failed stage, report file, affected line or package, severity, suggested correction and rescan result. Show that a failed gate prevents release. The number of findings changes with the image and scanner database.",
    "fix": [
      [
        "Trivy fails before results appear",
        "Check that the agent can access the local image and an approved vulnerability database. A tool failure is not a clean report."
      ],
      [
        "Credential ID not found",
        "Confirm the exact ID, folder scope, Secret text type and Credentials Binding plugin. Keep secrets out of console logs and artifacts."
      ]
    ],
    "clean": "Remove the dummy credential after the exam. Clean up the named local image tag and disposable reports where permitted. Remove only training containers and workspaces.",
    "quiz": [
      [
        "Which tool in this pipeline performs Python static analysis?",
        "Bandit",
        "Bandit checks source without executing the application."
      ],
      [
        "What Trivy flag makes matching findings fail the job with status 1?",
        "--exit-code 1",
        "Severity selects findings. The exit code makes them block the pipeline."
      ],
      [
        "Which Jenkins post condition archives evidence even on failure?",
        "always|post always",
        "success alone would lose evidence from failing runs."
      ]
    ],
    "refs": [
      [
        "Credential binding",
        "https://www.jenkins.io/doc/pipeline/steps/credentials-binding/"
      ],
      [
        "Trivy installation",
        "https://trivy.dev/latest/getting-started/installation/"
      ],
      [
        "Bandit",
        "https://bandit.readthedocs.io/en/latest/"
      ]
    ]
  },
  {
    "unit": 4,
    "tool": 4,
    "name": "Prometheus alerts",
    "title": "Collect host metrics and fire an alert",
    "aim": "Install Node Exporter and Prometheus, query four performance signals and demonstrate an alert progressing from inactive to pending to firing.",
    "setup": "Use one disposable Linux VM. The commands assume Linux amd64 and Bash. Use the matching architecture for ARM. Keep the collector and server on the same VM. Both web interfaces bind to loopback.",
    "steps": [
      [
        "Install the binaries",
        "Download the official Prometheus and node_exporter Linux archives from the link below. Check the published SHA-256 values. Put one archive of each kind in a fresh directory and run the following there. Keep promtool beside prometheus for validation.",
        [
          "Bash",
          "sha256sum *.tar.gz\ntar -xzf prometheus-*.linux-amd64.tar.gz\ntar -xzf node_exporter-*.linux-amd64.tar.gz\ncp prometheus-*.linux-amd64/prometheus .\ncp prometheus-*.linux-amd64/promtool .\ncp node_exporter-*.linux-amd64/node_exporter .\n./prometheus --version\n./node_exporter --version"
        ]
      ],
      [
        "Start the exporter",
        "Run the exporter in terminal A. Leave it open. In terminal B use curl -s http://127.0.0.1:9100/metrics | head to see raw samples. Node Exporter exposes Linux metrics. Prometheus stores their history.",
        [
          "Terminal A",
          "./node_exporter --web.listen-address=127.0.0.1:9100"
        ]
      ],
      [
        "Configure scraping and alert evaluation",
        "Place both files beside the binaries. Keep the indentation and target label. Scraping samples a target. Rule evaluation checks the alert expression. The for interval suppresses short failures.",
        [
          "prometheus.yml",
          "global:\n  scrape_interval: 15s\n  evaluation_interval: 15s\nrule_files:\n  - alerts.yml\nscrape_configs:\n  - job_name: node\n    static_configs:\n      - targets: ['127.0.0.1:9100']"
        ],
        [
          "alerts.yml",
          "groups:\n  - name: host\n    rules:\n      - alert: NodeDown\n        expr: up{job=\"node\"} == 0\n        for: 1m\n        labels:\n          severity: critical\n        annotations:\n          summary: 'Node {{ $labels.instance }} is unreachable'\n      - alert: HighCPU\n        expr: 100 * (1 - avg by (instance) (rate(node_cpu_seconds_total{job=\"node\",mode=\"idle\"}[5m]))) > 80\n        for: 5m\n        labels:\n          severity: warning"
        ]
      ],
      [
        "Validate and run Prometheus",
        "In terminal B, from the same directory, check the files and start Prometheus. Use http://127.0.0.1:9090/targets to confirm node is UP. Open the query page and run up{job=\"node\"}. A healthy target returns 1.",
        [
          "Terminal B",
          "./promtool check rules alerts.yml\n./promtool check config prometheus.yml\n./prometheus --config.file=prometheus.yml --storage.tsdb.path=./exam-data --web.listen-address=127.0.0.1:9090"
        ]
      ],
      [
        "Collect all four signals",
        "Run each expression separately. Let the exporter collect multiple samples before using rate. A 5m window uses recent history. The disk query excludes temporary and overlay filesystems, so choose a mounted persistent filesystem if the VM root is overlay. Limit network device matchers to the intended interface to avoid counting virtual traffic twice.",
        [
          "CPU busy · percent",
          "100 * (1 - avg by (instance) (\n  rate(node_cpu_seconds_total{job=\"node\",mode=\"idle\"}[5m])\n))"
        ],
        [
          "Memory used · percent",
          "100 * (1 - node_memory_MemAvailable_bytes{job=\"node\"}\n  / node_memory_MemTotal_bytes{job=\"node\"})"
        ],
        [
          "Root filesystem used · percent",
          "100 * (1 - node_filesystem_avail_bytes{job=\"node\",mountpoint=\"/\",fstype!~\"tmpfs|overlay\"}\n  / node_filesystem_size_bytes{job=\"node\",mountpoint=\"/\",fstype!~\"tmpfs|overlay\"})"
        ],
        [
          "Network receive · bytes per second",
          "sum by (instance) (\n  rate(node_network_receive_bytes_total{job=\"node\",device!=\"lo\"}[5m])\n)"
        ],
        [
          "Network transmit · bytes per second",
          "sum by (instance) (\n  rate(node_network_transmit_bytes_total{job=\"node\",device!=\"lo\"}[5m])\n)"
        ]
      ],
      [
        "Validate alert transitions",
        "On your own lab VM only, stop the exporter with Ctrl+C in A. Keep Prometheus running. On the next failed scrape, the up metric changes to 0. Check /alerts after rule evaluation. NodeDown stays pending until the condition has lasted at least one minute, then fires on an evaluation. Restart the exporter using step 2 and verify that up returns to 1 and the alert clears. Alertmanager is needed for external notification routing."
      ]
    ],
    "proof": "Show the target UP, all four metric types, the failed scrape, a firing NodeDown and recovery. Explain why elapsed time may exceed one minute due to the scrape and evaluation schedules.",
    "fix": [
      [
        "No data for rate",
        "Wait for at least two samples and check that job and metric labels match. An empty vector is different from the numeric value zero."
      ],
      [
        "Rule missing",
        "Validate with promtool. Verify the rule_files path and reload or restart Prometheus after changes. The exporter and Prometheus use different ports."
      ]
    ],
    "clean": "Restart the exporter before practical 9. When monitoring is finished, stop only your two foreground processes with Ctrl+C. Retain the two YAML files for revision.",
    "quiz": [
      [
        "Which default port exposes Node Exporter metrics?",
        "9100",
        "Prometheus scrapes the exporter here. The Prometheus web UI is on 9090."
      ],
      [
        "What is up{job=\"node\"} after a failed scrape of an existing target?",
        "0|zero",
        "A removed target may disappear. A failed scrape of a configured target produces zero."
      ],
      [
        "What state comes before firing when a for duration is configured?",
        "pending",
        "The condition must persist through the waiting period."
      ]
    ],
    "refs": [
      [
        "Official downloads",
        "https://prometheus.io/download/"
      ],
      [
        "Node Exporter",
        "https://prometheus.io/docs/guides/node-exporter/"
      ],
      [
        "Alerting rules",
        "https://prometheus.io/docs/prometheus/latest/configuration/alerting_rules/"
      ]
    ]
  },
  {
    "unit": 4,
    "tool": 5,
    "name": "Grafana dashboards",
    "title": "Build and explain a Grafana dashboard",
    "aim": "Connect Grafana to Prometheus, visualize CPU, RAM, storage and network activity, then explain a trend with supporting evidence.",
    "setup": "Continue from practical 8 with a healthy node target on the same Linux machine. Verify http://127.0.0.1:9090 works there. This Docker example uses Linux host networking so Grafana can query the loopback service.",
    "steps": [
      [
        "Run Grafana",
        "Create a named volume, then start Grafana. Open http://127.0.0.1:3000 on the lab host. On a fresh default installation use the initial administrator setup and change the initial password immediately. For a remote VM, use an approved port forward. Do not expose the dashboard publicly.",
        [
          "Linux · Bash",
          "docker volume create exam-grafana-data\ndocker run -d --name exam-grafana --network host -e GF_SERVER_HTTP_ADDR=127.0.0.1 -v exam-grafana-data:/var/lib/grafana grafana/grafana\ndocker logs --tail 20 exam-grafana"
        ]
      ],
      [
        "Connect to Prometheus",
        "In Connections choose Data sources, Add data source, Prometheus. Name it ExamMetrics. Enter http://127.0.0.1:9090 for this specific host-network setup, set the scrape interval to 15s and choose Save & test. In Explore use up{job=\"node\"}. For two services on a shared Compose network instead, use http://prometheus:9090 with Prometheus listening on the container network."
      ],
      [
        "Add CPU and RAM panels",
        "Create a dashboard, add a visualization and select ExamMetrics. Use Code mode. Paste one query per panel and set the unit to Percent (0–100). Choose a time series for CPU and a gauge for RAM. CPU averages idle fractions across cores before subtracting from one. Memory uses available RAM, including reclaimable memory.",
        [
          "CPU busy · percent",
          "100 * (1 - avg by (instance) (\n  rate(node_cpu_seconds_total{job=\"node\",mode=\"idle\"}[5m])\n))"
        ],
        [
          "Memory used · percent",
          "100 * (1 - node_memory_MemAvailable_bytes{job=\"node\"}\n  / node_memory_MemTotal_bytes{job=\"node\"})"
        ]
      ],
      [
        "Add storage and network panels",
        "Use a gauge for root storage and set illustrative thresholds at 70 and 85 percent. Add a time series for traffic with receive as query A and transmit as query B. Select bytes/sec and label them RX and TX. For link utilization in percent use 100 × bytes per second × 8 divided by the matching interface speed in bits per second.",
        [
          "Root filesystem used · percent",
          "100 * (1 - node_filesystem_avail_bytes{job=\"node\",mountpoint=\"/\",fstype!~\"tmpfs|overlay\"}\n  / node_filesystem_size_bytes{job=\"node\",mountpoint=\"/\",fstype!~\"tmpfs|overlay\"})"
        ],
        [
          "Network receive · bytes per second",
          "sum by (instance) (\n  rate(node_network_receive_bytes_total{job=\"node\",device!=\"lo\"}[5m])\n)"
        ],
        [
          "Network transmit · bytes per second",
          "sum by (instance) (\n  rate(node_network_transmit_bytes_total{job=\"node\",device!=\"lo\"}[5m])\n)"
        ]
      ],
      [
        "Save and analyze",
        "Title it INT378 Host Overview. Choose a range of 15 minutes, refresh every 15s and save. Compare values at the same timestamps. Illustrative readings of 0.74 idle, 2 GiB available out of 8 GiB, 20 GiB disk available out of 100 GiB and 600,000 received bytes over 60 seconds mean 26% CPU, 75% memory, 80% storage and 10,000 B/s RX."
      ],
      [
        "Defend your interpretation",
        "Compare a spike with sustained saturation. If CPU rises while RAM stays flat and request latency climbs, inspect per-process CPU and request load before recommending more capacity. With 20 GiB free and growth of 2 GiB per day, a constant trend gives about 10 days before the disk fills. Save a screenshot showing the time range and axes."
      ]
    ],
    "proof": "Four named panels display values with the correct units. Explain why a network counter needs rate(), why CPU is normalized across cores, and what evidence supports the next investigation.",
    "fix": [
      [
        "Save & test fails",
        "The URL must work from Grafana’s network namespace. Check the service hostname, port and bind address."
      ],
      [
        "No data or a 2600% reading",
        "Run the expression directly in Prometheus. Inspect labels and time range. A query already multiplied by 100 needs the 0–100 percentage unit."
      ]
    ],
    "clean": "Stop and remove only exam-grafana when finished. Keep the named volume if you want to reuse the saved dashboard, then stop the lab processes from practical 8.",
    "quiz": [
      [
        "What default port serves Grafana?",
        "3000",
        "Node Exporter uses 9100 and Prometheus serves the metrics API on 9090."
      ],
      [
        "Average CPU idle rate is 0.74. Give the busy percentage as a number.",
        "26|26%",
        "Busy CPU is (1 − 0.74) × 100."
      ],
      [
        "Which PromQL function converts a byte counter into a per-second rate?",
        "rate|rate()",
        "Applying rate over a range estimates bytes per second and accounts for counter resets."
      ]
    ],
    "refs": [
      [
        "Grafana with Docker",
        "https://grafana.com/docs/grafana/latest/setup-grafana/installation/docker/"
      ],
      [
        "Prometheus source",
        "https://grafana.com/docs/grafana/latest/datasources/prometheus/configure/"
      ]
    ]
  },
  {
    "unit": 6,
    "tool": 3,
    "name": "Lambda and API Gateway",
    "title": "Deploy a serverless greeting API",
    "aim": "Build and test a Lambda function, optionally attach an HTTP API and interpret CloudWatch logs and execution metrics.",
    "setup": "Use Python 3 in a local editor. The console exercise assumes a sandbox role with permission to create a Lambda function and a basic execution role. Use a fictional name in test events.",
    "steps": [
      [
        "Implement the handler",
        "In Lambda choose Create function, Author from scratch, name it int378-hello and select a supported Python 3 runtime. Choose a new role with basic Lambda permissions or an approved equivalent. It must trust lambda.amazonaws.com and permit CloudWatch Logs writes. Paste the file below, set the handler to lambda_function.lambda_handler and choose Deploy.",
        [
          "lambda_function.py",
          "import json\n\n\ndef lambda_handler(event, context):\n    query = event.get(\"queryStringParameters\") or {}\n    name = query.get(\"name\") or event.get(\"name\") or \"student\"\n    print(\"Greeting generated\")\n    return {\n        \"statusCode\": 200,\n        \"headers\": {\"content-type\": \"application/json\"},\n        \"body\": json.dumps({\"message\": \"Hello, \" + str(name)})\n    }"
        ]
      ],
      [
        "Test without an endpoint",
        "Create a test event using the first JSON block and invoke it. Expect statusCode 200 and a JSON string in body containing Hello, Anup. Repeat with {} to confirm the fallback. For a local rehearsal, save the handler and run the Bash command below from its folder. This tests the function logic without any AWS service.",
        [
          "event.json",
          "{\"name\": \"Anup\"}"
        ],
        [
          "Local · Bash",
          "python3 -c 'from lambda_function import lambda_handler as f; print(f({\"name\":\"Anup\"}, None)); print(f({}, None))'"
        ]
      ],
      [
        "Optional · expose an HTTP route",
        "In API Gateway choose HTTP API, add the Lambda integration and create GET /hello. Use the $default auto-deploy stage or deploy to your assigned stage. Review permission for API Gateway to invoke the function. Use the lab’s approved authorization method. For an intentionally open, short-lived demo route only, append /hello?name=Anup to its invoke URL and test with a browser. For a private endpoint use the authorized lab client. The corresponding event fragment is shown below.",
        [
          "api-event.json",
          "{\"queryStringParameters\": {\"name\": \"Anup\"}}"
        ]
      ],
      [
        "Find evidence in CloudWatch",
        "Invoke a few times. In Lambda open Monitor, then view CloudWatch logs. For the default log group /aws/lambda/int378-hello open the latest stream. Match the request ID and Greeting generated line with the invocation. Inspect REPORT for Duration, Billed Duration, Memory Size and Max Memory Used. Logs and metrics can take time to appear."
      ],
      [
        "Explain performance",
        "In CloudWatch Metrics, AWS/Lambda, select this function. Use Sum for Invocations, Errors and Throttles, and Average or p95 for Duration. If 2 out of 100 invocations fail, the error rate is 2%. A function returning an HTTP 400 response normally can still count as a successful Lambda invocation. Check API Gateway status metrics separately."
      ]
    ],
    "proof": "Show the named and default responses, an invocation log and a time-filtered metrics view. If the optional route is assigned, include its GET response and explain the trigger and execution role.",
    "fix": [
      [
        "Runtime.HandlerNotFound",
        "Check the module filename and function name, then deploy the latest edit."
      ],
      [
        "HTTP 502 or missing logs",
        "Review the integration response shape and invocation permission. Confirm logging permissions, the selected region and the log group."
      ]
    ],
    "clean": "Remove the disposable API or trigger first, then the lab function. Review its dedicated role and log group for cleanup. Do not delete shared roles.",
    "quiz": [
      [
        "What handler string identifies lambda_handler inside lambda_function.py?",
        "lambda_function.lambda_handler",
        "Use module.function without the .py extension."
      ],
      [
        "Which AWS service stores the default function logs?",
        "CloudWatch Logs|Amazon CloudWatch Logs|CloudWatch",
        "The default log group begins with /aws/lambda/."
      ],
      [
        "Two Lambda errors out of 100 invocations give what error percentage?",
        "2|2%",
        "Divide Errors by Invocations over the same period and multiply by 100."
      ]
    ],
    "refs": [
      [
        "Lambda walkthrough",
        "https://docs.aws.amazon.com/lambda/latest/dg/getting-started.html"
      ],
      [
        "API Gateway",
        "https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-dynamo-db.html"
      ]
    ]
  },
  {
    "unit": 6,
    "tool": 3,
    "name": "Costs and budgets",
    "title": "Analyze spend and set budget alerts",
    "aim": "Read a bill, identify underutilized resources, quantify savings and configure actual and forecast cost alerts.",
    "setup": "Use read-only sample billing data, or an authorized training account with Cost Explorer access and permission for a budget. All numbers below are synthetic USD examples. You can solve this entire exercise using the sample.",
    "steps": [
      [
        "Reconcile the monthly bill",
        "In Billing and Cost Management open Bills, choose the last complete month, expand each service by region and record usage quantity, units and charges. Compare like periods and currencies. Separate credits, taxes and refunds from usage charges. This sample ignores those adjustments.",
        [
          "sample-costs.csv",
          "service,previous_usd,current_usd,observation\nEC2,45,60,CPU p95 8 percent and memory p95 30 percent\nEBS,8,10,one unattached volume costs 6\nS3,15,20,old objects rarely read\nData transfer,12,10,check traffic path\nTotal,80,100,before optimization"
        ]
      ],
      [
        "Break down the change",
        "Open Cost Explorer. Compare the same two complete months using Monthly granularity and a consistent cost metric such as Unblended cost. Group by Service, then inspect Region, Usage type and activated cost-allocation tags for the biggest increase. Export CSV if permitted. Total growth is ($100 − $80) ÷ $80 = 25%. EC2 accounts for $15 of the $20 net increase, or 75%."
      ],
      [
        "Validate utilization",
        "For the EC2 candidate, inspect a representative period including peaks. Compare CPU, network, disk I/O, latency and memory from an installed agent. Low CPU alone is insufficient. In EC2 Volumes filter for available, then verify the unattached volume’s owner, backup, retention and recovery requirements. Review Compute Optimizer recommendations if enabled."
      ],
      [
        "Implement one reversible improvement",
        "For an approved non-production host, record its current configuration and recovery plan. With permission schedule an idle shutdown or test a smaller compatible instance in a maintenance window. Recheck application health and peak latency and revert if degraded. For cold S3 data compare storage-class fees, retrieval and minimum durations before proposing a lifecycle rule. In the offline exercise apply the sample changes below on paper.",
        [
          "Worked calculation",
          "Baseline                  $100/month\nEC2 after test             $60 to $42   saves $18\nRetired lab volume         $10 to  $4   saves  $6\nProjected spend            $100 - $24 = $76/month\nSavings rate               $24 / $100 = 24%\nAnnualized estimate        $24 × 12 = $288"
        ]
      ],
      [
        "Create and verify a budget",
        "In Billing and Cost Management choose Budgets, Create budget, a customized cost budget, monthly recurring and fixed USD 90. Choose the same service scope and cost settings as the analysis. Add actual spend at 80% ($72) and forecast spend at 100% ($90). Use an authorized recipient and review before creation. Confirm the budget, notification type, thresholds, recipient and SNS confirmation if used. Check recorded notifications later. Do not spend money to trigger a test."
      ],
      [
        "Explain the result",
        "The estimate of $76 is below the $90 budget but above the $72 early warning. If $76 has actually accrued, the actual alert threshold is crossed. A projection over $90 can trigger the forecast condition when enough history exists. Billing updates are delayed and budgets alone do not stop resources."
      ]
    ],
    "proof": "Show the cost comparison, utilization evidence, calculation, budget scope and both alert thresholds. Separate estimated savings from observed future spend. If billing access is unavailable, label the sample report as a simulation.",
    "fix": [
      [
        "Cost Explorer is empty",
        "Check permissions, payer versus linked account, activation delay, dates and filters. Never fabricate real activity. Use the sample if your account is restricted."
      ],
      [
        "Unexpected alert or missing email",
        "Compare actual versus forecast, cost basis and scope. Check delivery settings, confirmed subscriptions, data latency and available forecast history."
      ]
    ],
    "clean": "Keep a useful alert if the owner requests it. Otherwise remove only the training budget and its subscriptions. Reconcile any remaining billable resources across regions.",
    "quiz": [
      [
        "At 80% of a $90 budget, what is the actual warning threshold in USD?",
        "72|$72|72.00",
        "Multiply 90 by 0.80."
      ],
      [
        "What is monthly spend after saving $18 and $6 from $100?",
        "76|$76|76.00",
        "The proposed savings total $24. The new estimate still exceeds the early warning."
      ],
      [
        "Does a standard email budget alert stop EC2 automatically?",
        "no|false",
        "An alert is a notification. Automated actions need separate configuration and remain subject to reporting delays."
      ]
    ],
    "refs": [
      [
        "Cost Explorer",
        "https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html"
      ],
      [
        "AWS Budgets",
        "https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-create.html"
      ]
    ]
  }
]
