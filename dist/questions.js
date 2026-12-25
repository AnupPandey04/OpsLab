export const questions = [
  {
    "unit": 1,
    "topic": "Cloud fundamentals",
    "practical": 1,
    "q": "What is cloud computing?",
    "a": "It is on-demand access to shared computing resources over a network. You provision capacity as needed, release it afterwards and measure consumption."
  },
  {
    "unit": 1,
    "topic": "Cloud fundamentals",
    "practical": 1,
    "q": "What are the five essential cloud characteristics?",
    "a": "On-demand self-service, broad network access, resource pooling, rapid elasticity and measured service. An auto-scaling service with metered usage illustrates the last two."
  },
  {
    "unit": 1,
    "topic": "Cloud fundamentals",
    "practical": 1,
    "q": "How do IaaS, PaaS and SaaS differ?",
    "a": "With IaaS you manage the guest OS and application on rented infrastructure such as EC2. PaaS manages the platform for your code, as in Azure App Service. SaaS provides a finished application such as Microsoft 365."
  },
  {
    "unit": 1,
    "topic": "Cloud fundamentals",
    "practical": 1,
    "q": "Compare public, private, hybrid and multi-cloud deployments.",
    "a": "Public clouds serve customers on provider infrastructure. A private cloud is dedicated to one organization. Hybrid connects private and public environments. Multi-cloud uses multiple providers and can coexist with hybrid design."
  },
  {
    "unit": 1,
    "topic": "Cloud fundamentals",
    "practical": 1,
    "q": "Explain shared responsibility using an EC2 example.",
    "a": "AWS protects facilities, physical hosts and underlying infrastructure. The customer configures the guest OS, updates, identities, network rules and application data. Managed services shift more operational tasks to the provider."
  },
  {
    "unit": 1,
    "topic": "AWS and Azure",
    "practical": 1,
    "q": "Name AWS and Azure counterparts for six services.",
    "a": "EC2 and Azure Virtual Machines provide compute. S3 and Blob Storage hold objects. VPC and VNet isolate networks. Lambda and Functions run event-driven code. EKS and AKS manage Kubernetes. CloudWatch and Azure Monitor provide telemetry. Their features differ."
  },
  {
    "unit": 1,
    "topic": "AWS and Azure",
    "practical": 1,
    "q": "When would you choose a managed database or a container service?",
    "a": "Use RDS or Azure SQL Database for managed relational operations. Use ECS, EKS or AKS for packaged workloads that need orchestration. Choose based on control, scaling requirements, maintenance and cost."
  },
  {
    "unit": 1,
    "topic": "AWS and Azure",
    "practical": 1,
    "q": "What are a Region, an Availability Zone and an edge location?",
    "a": "A Region is a geographic deployment area. An AZ is an isolated infrastructure location within it. An edge location serves content or network functions closer to users. Mumbai’s AWS Region code is ap-south-1."
  },
  {
    "unit": 1,
    "topic": "AWS and Azure",
    "practical": 1,
    "q": "What makes a subnet public and an EC2 site reachable?",
    "a": "A public subnet has a route to an internet gateway. Direct IPv4 access also requires a public address, permissive security and network ACL rules, and a service listening on the correct interface and port."
  },
  {
    "unit": 1,
    "topic": "AWS and Azure",
    "practical": 1,
    "q": "Compare a security group with a network ACL.",
    "a": "A security group is stateful, applies at a network interface and uses allow rules. A network ACL applies at the subnet boundary, is stateless and supports ordered allow and deny rules. Return traffic must be accounted for in the ACL."
  },
  {
    "unit": 1,
    "topic": "AWS and Azure",
    "practical": 1,
    "q": "Which ports and commands would you use for remote access?",
    "a": "SSH typically uses TCP 22 with ssh -i exam.pem ubuntu@PUBLIC_IP. Windows RDP uses TCP 3389 with a Remote Desktop client. Restrict management access to trusted sources. Web clients normally use HTTP 80 or HTTPS 443."
  },
  {
    "unit": 1,
    "topic": "AWS and Azure",
    "practical": 1,
    "q": "Why might curl localhost work but the public URL fail?",
    "a": "The server may listen only on loopback, the inbound HTTP rule may be missing or routing may be incomplete. Verify the listener, OS firewall, public address, subnet route and inbound rules in that order."
  },
  {
    "unit": 1,
    "topic": "Scaling and provisioning",
    "practical": 1,
    "q": "What is the difference between vertical and horizontal scaling?",
    "a": "Vertical scaling gives one machine more capacity. Horizontal scaling adds instances and distributes work. For horizontal scaling, move sessions and uploads out of individual hosts."
  },
  {
    "unit": 1,
    "topic": "Scaling and provisioning",
    "practical": 1,
    "q": "How are scalability, elasticity and high availability different?",
    "a": "Scalability is the ability to handle growth. Elasticity adjusts capacity as demand changes. High availability keeps service accessible through failures, often by spreading replicas across AZs."
  },
  {
    "unit": 1,
    "topic": "Scaling and provisioning",
    "practical": 1,
    "q": "How do load balancing and automatic scaling work together?",
    "a": "A load balancer routes traffic to healthy targets. A scaling policy changes the number of targets using signals such as requests per target, CPU or queue depth. Health checks and warm-up prevent sending traffic too soon."
  },
  {
    "unit": 1,
    "topic": "Scaling and provisioning",
    "practical": 1,
    "q": "What is the difference between a public gateway and a NAT gateway?",
    "a": "An internet gateway provides VPC internet connectivity for appropriately addressed resources. A public NAT gateway lets private IPv4 resources initiate outbound internet traffic while preventing unsolicited inbound sessions."
  },
  {
    "unit": 1,
    "topic": "Scaling and provisioning",
    "practical": 1,
    "q": "How would you provision and optimize a scalable application?",
    "a": "Estimate load, select a region, define networks and access, deploy repeatable infrastructure, then test and monitor. Use right-sizing, caching, autoscaling and scheduled shutdown based on real utilization and latency."
  },
  {
    "unit": 1,
    "topic": "Docker architecture",
    "practical": 4,
    "q": "What is the difference between a container and a VM?",
    "a": "A VM has its own guest kernel. A Linux container isolates processes while sharing the host Linux kernel. Containers often start faster, while VMs offer a separate OS boundary."
  },
  {
    "unit": 1,
    "topic": "Docker architecture",
    "practical": 4,
    "q": "Describe Docker architecture from CLI to runtime.",
    "a": "The CLI sends requests to the Docker daemon through an API. The daemon manages images, networks and containers, using containerd and a low-level runtime such as runc to start isolated processes."
  },
  {
    "unit": 1,
    "topic": "Docker architecture",
    "practical": 4,
    "q": "How do a Dockerfile, an image and a container relate?",
    "a": "The Dockerfile contains build instructions. An image is the layered template built from them. A container is an instance with a writable layer and a process started from the image."
  },
  {
    "unit": 1,
    "topic": "Docker architecture",
    "practical": 4,
    "q": "What does Docker Hub store? How do a tag and a digest differ?",
    "a": "Docker Hub is a registry for repositories of images. A tag like v1 names a version but can move. A digest identifies a particular manifest by its content."
  },
  {
    "unit": 1,
    "topic": "Docker architecture",
    "practical": 4,
    "q": "Explain the complete basic Docker command sequence.",
    "a": "docker build -t web:v1 . builds the image. docker run -d --name web -p 8082:80 web:v1 creates and starts a container. Use docker logs web, docker stop web, docker start web and, after stopping, docker rm web."
  },
  {
    "unit": 1,
    "topic": "Docker architecture",
    "practical": 4,
    "q": "Why can a container exit immediately after starting?",
    "a": "The main foreground process finished or crashed. Use docker ps -a, docker logs NAME and docker inspect NAME to check exit status, command and configuration. A web server must keep its main process running."
  },
  {
    "unit": 1,
    "topic": "Docker architecture",
    "practical": 4,
    "q": "How do EXPOSE and -p differ?",
    "a": "EXPOSE documents the intended container port. The run option -p 8082:80 maps host port 8082 to container port 80. A process still needs to listen inside the container."
  },
  {
    "unit": 1,
    "topic": "Docker architecture",
    "practical": 4,
    "q": "Why use a volume or a bind mount?",
    "a": "A named volume is storage managed by Docker. A bind mount exposes a selected host path. Both can retain data beyond a container’s lifetime. Use a read-only mount for static content when appropriate."
  },
  {
    "unit": 1,
    "topic": "Docker architecture",
    "practical": 4,
    "q": "What is the difference between RUN, CMD and ENTRYPOINT?",
    "a": "RUN executes while building an image. ENTRYPOINT sets the executable for container startup. CMD supplies a default command or default arguments that a user can override."
  },
  {
    "unit": 1,
    "topic": "Docker architecture",
    "practical": 4,
    "q": "How do you make an image smaller and reproducible?",
    "a": "Use a multi-stage build, copy only runtime artifacts, exclude unnecessary files with .dockerignore, use dependency lockfiles and pin reviewed base versions or digests. Rebuild deliberately for security updates."
  },
  {
    "unit": 1,
    "topic": "Scaling case studies",
    "practical": 1,
    "q": "What scaling idea can you explain using Netflix?",
    "a": "Netflix Open Connect delivers video content near viewers. Caching large media objects near demand reduces long-distance traffic and origin load. Popularity patterns and cache misses still matter."
  },
  {
    "unit": 1,
    "topic": "Scaling case studies",
    "practical": 1,
    "q": "What does Amazon Prime Day illustrate about scalable data stores?",
    "a": "Amazon uses DynamoDB for high-traffic workloads including Prime Day. Partitioning spreads work. A well-distributed partition key avoids concentrating requests on a few hot partitions during a spike."
  },
  {
    "unit": 1,
    "topic": "Scaling case studies",
    "practical": 1,
    "q": "How does Uber’s H3 illustrate scalable design?",
    "a": "H3 indexes locations using hierarchical geographic cells. A ride service can group demand by cell and inspect nearby cells for candidate drivers, reducing a global search to local candidates. Cell size trades precision against query cost."
  },
  {
    "unit": 2,
    "topic": "IaC foundations",
    "practical": 5,
    "q": "What is infrastructure as code?",
    "a": "Infrastructure as code describes infrastructure in versioned files that an automation tool can review and execute. The same configuration can be reused for development, testing and production."
  },
  {
    "unit": 2,
    "topic": "IaC foundations",
    "practical": 5,
    "q": "Why is IaC significant in DevOps?",
    "a": "A proposed change can go through a pull request, validation, security checks, a preview and an approved deployment. Version history explains who changed a resource and how to reproduce an environment."
  },
  {
    "unit": 2,
    "topic": "IaC foundations",
    "practical": 5,
    "q": "Compare declarative and imperative infrastructure automation.",
    "a": "Declarative configuration describes the desired outcome, such as three instances. An imperative script spells out actions to create or remove them. Repeating an imperative script safely requires explicit checks."
  },
  {
    "unit": 2,
    "topic": "IaC foundations",
    "practical": 5,
    "q": "What is idempotence? How would you demonstrate it?",
    "a": "Repeating the same desired configuration should converge to the same result. Apply successfully, keep the inputs unchanged and run terraform plan again. A zero-change plan is evidence for that run."
  },
  {
    "unit": 2,
    "topic": "IaC foundations",
    "practical": 5,
    "q": "What is configuration drift?",
    "a": "Drift is divergence between the desired configuration and the real resources, often after a manual change. Inspect a fresh plan and decide whether to codify the difference or restore the declared value."
  },
  {
    "unit": 2,
    "topic": "Terraform workflow",
    "practical": 5,
    "q": "What is HCL and what does the provider do?",
    "a": "HashiCorp Configuration Language expresses blocks, arguments and references. A provider implements API operations for a platform. The AWS provider translates supported resource operations into AWS API calls."
  },
  {
    "unit": 2,
    "topic": "Terraform workflow",
    "practical": 5,
    "q": "How are resource, data, variable and output blocks different?",
    "a": "A resource manages an object. A data source reads an existing object. A variable accepts input. An output exposes a result such as an instance ID or bucket name."
  },
  {
    "unit": 2,
    "topic": "Terraform workflow",
    "practical": 5,
    "q": "Explain init, fmt and validate in sequence.",
    "a": "terraform init sets up the backend and installs providers and modules. terraform fmt standardizes formatting. terraform validate checks syntax and internal consistency. It cannot guarantee live credentials or available capacity."
  },
  {
    "unit": 2,
    "topic": "Terraform workflow",
    "practical": 5,
    "q": "What does terraform plan actually do?",
    "a": "It reads the configuration and typically refreshes tracked remote objects before comparing desired and current state. It proposes changes. A plan may make read calls, while the proposed resource changes wait for apply."
  },
  {
    "unit": 2,
    "topic": "Terraform workflow",
    "practical": 5,
    "q": "What do +, ~, -, and -/+ mean in a Terraform plan?",
    "a": "They mean create, update in place, destroy, and destroy followed by replacement. Read which field forces replacement before approving it. A tag change often updates in place."
  },
  {
    "unit": 2,
    "topic": "Terraform workflow",
    "practical": 5,
    "q": "Why save a plan with -out?",
    "a": "terraform plan -out=review.tfplan captures a proposed action set. terraform show review.tfplan displays it and terraform apply review.tfplan executes it without a fresh approval prompt. Protect the artifact as sensitive."
  },
  {
    "unit": 2,
    "topic": "Terraform workflow",
    "practical": 5,
    "q": "How does Terraform know which resource comes first?",
    "a": "References form a dependency graph. Using aws_s3_bucket.logs.id makes the access block depend on the bucket. Use depends_on for a real dependency that cannot be inferred from an expression."
  },
  {
    "unit": 2,
    "topic": "Terraform workflow",
    "practical": 5,
    "q": "When do you use count versus for_each?",
    "a": "count suits identical numbered instances. for_each assigns stable keys such as service names. Removing a middle list item with count can shift identities, while removing one map key leaves the others stable."
  },
  {
    "unit": 2,
    "topic": "Terraform workflow",
    "practical": 5,
    "q": "Why use modules?",
    "a": "A module groups related resources into a reusable unit with defined inputs and outputs. A VPC module can standardize subnet routes and controls while taking a different CIDR per environment."
  },
  {
    "unit": 2,
    "topic": "Terraform workflow",
    "practical": 5,
    "q": "What does terraform destroy do?",
    "a": "It proposes and, after approval, removes managed resources in the selected state. Preview with terraform plan -destroy, check the account and workspace and make sure shared resources are excluded."
  },
  {
    "unit": 2,
    "topic": "State and recovery",
    "practical": 5,
    "q": "Why does Terraform need state?",
    "a": "State maps configuration addresses to remote object IDs and retains attributes and dependency information. Without the mapping, Terraform may plan another object instead of managing the existing one."
  },
  {
    "unit": 2,
    "topic": "State and recovery",
    "practical": 5,
    "q": "How do state and the dependency lock file differ?",
    "a": "terraform.tfstate tracks managed objects. .terraform.lock.hcl records provider versions and checksums. Keep state private and normally commit the dependency lock file."
  },
  {
    "unit": 2,
    "topic": "State and recovery",
    "practical": 5,
    "q": "What should a team do with state?",
    "a": "Use a secured remote backend with encryption, versioning, access controls and supported state locking. For a compatible Terraform S3 backend, use_lockfile enables S3 lock-file based locking."
  },
  {
    "unit": 2,
    "topic": "State and recovery",
    "practical": 5,
    "q": "Does sensitive = true encrypt Terraform state?",
    "a": "No. It primarily redacts certain CLI and UI displays. Sensitive values can still occur in state and saved plans. Restrict access and avoid storing secrets where possible."
  },
  {
    "unit": 2,
    "topic": "State and recovery",
    "practical": 5,
    "q": "How do you recover after a partial apply or stale lock?",
    "a": "Check whether another apply is active. Inspect the failure, state list and actual resources. Fix the cause and re-plan. Only clear a confirmed stale lock with the owner’s agreement."
  },
  {
    "unit": 2,
    "topic": "State and recovery",
    "practical": 5,
    "q": "How do you adopt an existing resource?",
    "a": "Define matching configuration and use an import block or terraform import ADDRESS ID. Review the next plan for unexpected differences. Import associates the object with state and does not by itself guarantee matching configuration."
  },
  {
    "unit": 2,
    "topic": "CloudFormation",
    "practical": 3,
    "q": "What are a template, stack and logical ID?",
    "a": "The template is a YAML or JSON definition. A stack groups the deployed resources. A logical ID names an object inside the template and maps to a physical object such as a generated bucket name."
  },
  {
    "unit": 2,
    "topic": "CloudFormation",
    "practical": 3,
    "q": "Which CloudFormation sections should you remember?",
    "a": "Resources defines what to create. Parameters accept inputs, Mappings implement lookups, Conditions control creation, and Outputs return values. In a normal resource template Resources is required."
  },
  {
    "unit": 2,
    "topic": "CloudFormation",
    "practical": 3,
    "q": "How do Ref, GetAtt and Sub differ?",
    "a": "Ref gets a parameter value or a resource-specific reference. GetAtt reads a named attribute such as an ARN. Sub interpolates variables into strings. Ref on an S3 bucket returns its bucket name."
  },
  {
    "unit": 2,
    "topic": "CloudFormation",
    "practical": 3,
    "q": "What is the purpose of validate-template and a change set?",
    "a": "Validation detects template structure problems. A change set previews proposed resource actions and potential replacements. Neither step guarantees successful deployment under actual runtime permissions and quotas."
  },
  {
    "unit": 2,
    "topic": "CloudFormation",
    "practical": 3,
    "q": "How would you show a safe stack update?",
    "a": "Save the baseline, edit a tag, validate, create an UPDATE change set and inspect Replacement. Execute the reviewed set and verify UPDATE_COMPLETE plus the new tag on the physical object."
  },
  {
    "unit": 2,
    "topic": "CloudFormation",
    "practical": 3,
    "q": "What happens when an update fails?",
    "a": "With normal rollback enabled, CloudFormation attempts to restore the previous working stack. Inspect Events for the first failure. UPDATE_ROLLBACK_COMPLETE means recovery succeeded. A stuck rollback may require fixing dependencies and continuing rollback."
  },
  {
    "unit": 2,
    "topic": "CloudFormation",
    "practical": 3,
    "q": "How does CloudFormation compare with Terraform?",
    "a": "CloudFormation uses AWS-managed stacks, templates and change sets. Terraform uses multiple providers, HCL, a chosen state backend and plans. Terraform can leave partial changes after an error. Choose based on provider needs and operational responsibility."
  },
  {
    "unit": 2,
    "topic": "Emerging IaC tools",
    "practical": 3,
    "q": "What are CDK, Pulumi and OpenTofu?",
    "a": "AWS CDK synthesizes CloudFormation from code. Pulumi expresses infrastructure using programming languages. OpenTofu is an open-source IaC engine with Terraform-style configuration. Check provider and state compatibility before migration."
  },
  {
    "unit": 2,
    "topic": "Emerging IaC tools",
    "practical": 3,
    "q": "How are GitOps, policy as code and platform engineering related to IaC?",
    "a": "GitOps reconciles deployed state with version-controlled intent. Policy as code blocks violations such as public storage before deployment. A platform team can package compliant modules as self-service templates with automated tests."
  },
  {
    "unit": 3,
    "topic": "Agile and scaling",
    "practical": 6,
    "q": "What makes development Agile?",
    "a": "Teams deliver small increments, get feedback and adjust priorities. A useful iteration produces a working outcome and evidence that the change helps a user."
  },
  {
    "unit": 3,
    "topic": "Agile and scaling",
    "practical": 6,
    "q": "What are the key Scrum accountabilities and artifacts?",
    "a": "The Product Owner maximizes value and orders work. The Scrum Master supports effectiveness. Developers build the increment. The Product Backlog, Sprint Backlog and Increment align with the Product Goal, Sprint Goal and Definition of Done."
  },
  {
    "unit": 3,
    "topic": "Agile and scaling",
    "practical": 6,
    "q": "How do Scrum and Kanban differ?",
    "a": "Scrum organizes work in time-boxed Sprints. Kanban visualizes flow and limits work in progress. A Scrum team can also use a Kanban board to control bottlenecks."
  },
  {
    "unit": 3,
    "topic": "Agile and scaling",
    "practical": 6,
    "q": "Why scale Agile across teams?",
    "a": "Several teams working on one product can duplicate effort or create incompatible changes. Shared product goals, dependency planning and frequent integration reduce those risks."
  },
  {
    "unit": 3,
    "topic": "Agile and scaling",
    "practical": 6,
    "q": "What is SAFe?",
    "a": "The Scaled Agile Framework coordinates multiple Agile teams and connects delivery to business strategy. It uses structures such as Agile Release Trains and shared planning and review events."
  },
  {
    "unit": 3,
    "topic": "Agile and scaling",
    "practical": 6,
    "q": "What are an Agile Release Train and PI Planning?",
    "a": "An Agile Release Train is a long-lived group of teams delivering value together. Planning Interval planning aligns objectives, capacity, dependencies and risks across those teams for the coming interval."
  },
  {
    "unit": 3,
    "topic": "Agile and scaling",
    "practical": 6,
    "q": "Explain LeSS.",
    "a": "Large-Scale Scrum extends Scrum for multiple feature teams on one product. It uses one Product Owner, one Product Backlog, a common Sprint and an integrated increment."
  },
  {
    "unit": 3,
    "topic": "Agile and scaling",
    "practical": 6,
    "q": "When would you favor LeSS over SAFe?",
    "a": "LeSS suits teams that want to retain a small set of Scrum structures around one product. SAFe provides more explicit coordination across programs and portfolios. The decision depends on organizational dependencies and needs."
  },
  {
    "unit": 3,
    "topic": "Agile and scaling",
    "practical": 6,
    "q": "How should a distributed team collaborate?",
    "a": "Document decisions, define ownership, keep pull requests small, agree on hand-off times and use automated checks. A shared Definition of Done keeps expectations consistent across time zones."
  },
  {
    "unit": 3,
    "topic": "TDD and BDD",
    "practical": 6,
    "q": "Explain the TDD cycle.",
    "a": "Red means write a failing test for the requirement. Green means implement enough code to pass. Refactor means improve the design while the test stays green."
  },
  {
    "unit": 3,
    "topic": "TDD and BDD",
    "practical": 6,
    "q": "Give a TDD example for the email scheduler.",
    "a": "Write a test that a past date is rejected. Run it before adding the validation, implement the time check, then refactor the validator. Add a boundary test for the current time using a controlled clock."
  },
  {
    "unit": 3,
    "topic": "TDD and BDD",
    "practical": 6,
    "q": "What is behavior-driven development?",
    "a": "BDD uses business examples to agree on expected behavior. Given an authenticated user, when they schedule a valid email, then the dashboard shows it as scheduled."
  },
  {
    "unit": 3,
    "topic": "TDD and BDD",
    "practical": 6,
    "q": "Compare TDD, BDD and acceptance criteria.",
    "a": "TDD guides implementation with tests. BDD develops shared behavior examples with stakeholders. Acceptance criteria define when the story is acceptable. BDD examples can become executable acceptance tests."
  },
  {
    "unit": 3,
    "topic": "TDD and BDD",
    "practical": 6,
    "q": "How do unit, integration and smoke tests differ?",
    "a": "A unit test checks an isolated function. An integration test checks components together, such as a worker and Redis. A smoke test confirms a deployed service can perform one essential action."
  },
  {
    "unit": 3,
    "topic": "Product decisions",
    "practical": 6,
    "q": "How does product strategy shape an Agile backlog?",
    "a": "Start with the target user and a measurable outcome. Rank stories by value, effort, risk and learning. For WanderWise, successful itinerary creation is a better outcome than the number of pages built."
  },
  {
    "unit": 3,
    "topic": "Product decisions",
    "practical": 6,
    "q": "What are an MVP and a user story?",
    "a": "An MVP is the smallest usable release that tests an important assumption. A user story explains a user, desired action and benefit. Add specific acceptance criteria to make it testable."
  },
  {
    "unit": 3,
    "topic": "Product decisions",
    "practical": 6,
    "q": "How would you run an A/B test?",
    "a": "State a hypothesis and primary metric in advance, randomly assign users to stable groups, change one factor, and compare results after the planned sample and time window. Monitor errors and latency as guardrails."
  },
  {
    "unit": 3,
    "topic": "Product decisions",
    "practical": 6,
    "q": "Conversion rises from 10% to 12%. What is the lift?",
    "a": "The absolute improvement is 2 percentage points. Relative lift is (12 − 10) / 10 = 20%. Sample size and uncertainty still matter before attributing the change to the experiment."
  },
  {
    "unit": 3,
    "topic": "Product decisions",
    "practical": 6,
    "q": "What is technical debt and how should it be managed?",
    "a": "A shortcut can raise future change costs. Record the affected component and impact, prioritize by risk and frequency, reserve time for remediation, and use tests to avoid a regression."
  },
  {
    "unit": 3,
    "topic": "CI/CD and Jenkins",
    "practical": 6,
    "q": "Explain continuous integration, continuous delivery and continuous deployment.",
    "a": "CI frequently merges changes and runs automated checks. Continuous delivery keeps a release ready with a possible manual production approval. Continuous deployment promotes each qualifying change automatically."
  },
  {
    "unit": 3,
    "topic": "CI/CD and Jenkins",
    "practical": 6,
    "q": "Describe the path from a Git push to a running page.",
    "a": "GitHub sends a webhook. Jenkins matches the repository, checks out the revision, builds and tests it, deploys on success and smoke tests the result. Link the commit SHA to the archived artifact."
  },
  {
    "unit": 3,
    "topic": "CI/CD and Jenkins",
    "practical": 6,
    "q": "What do the Jenkins controller, agent and executor do?",
    "a": "The controller manages scheduling and configuration. An agent supplies an execution environment. An executor is a slot on a node that can run a task. Agent labels choose suitable machines."
  },
  {
    "unit": 3,
    "topic": "CI/CD and Jenkins",
    "practical": 6,
    "q": "What do pipeline, agent, stages, stage, steps and post mean?",
    "a": "pipeline wraps the declarative file. agent selects the execution context. stages holds the phases. Each stage groups steps. post defines actions after execution, such as always archiving reports."
  },
  {
    "unit": 3,
    "topic": "CI/CD and Jenkins",
    "practical": 6,
    "q": "Why use a webhook instead of scheduling a poll?",
    "a": "A webhook delivers an event soon after a push and avoids repeated repository checks. Polling periodically checks the repository and can work when the CI system cannot receive inbound webhook requests."
  },
  {
    "unit": 3,
    "topic": "CI/CD and Jenkins",
    "practical": 6,
    "q": "What would you check if GitHub reports delivery but Jenkins does nothing?",
    "a": "Check the webhook response and /github-webhook/ endpoint, GitHub plugin, trigger registration, repository URL, branch filter, credentials and job queue. A 2xx response alone does not prove a matching job ran."
  },
  {
    "unit": 3,
    "topic": "CI/CD and Jenkins",
    "practical": 6,
    "q": "What prevents a failed test from deploying?",
    "a": "A shell step with a nonzero exit normally fails its stage and skips subsequent stages. Avoid swallowing the exit status. Put cleanup and evidence collection in post and keep release behind all checks."
  },
  {
    "unit": 3,
    "topic": "CI/CD and Jenkins",
    "practical": 6,
    "q": "Why archive a build artifact and record its fingerprint?",
    "a": "An archive preserves the output for later inspection or promotion. A fingerprint helps trace use across jobs. Deploying the same tested artifact avoids differences introduced by rebuilding it."
  },
  {
    "unit": 3,
    "topic": "CI/CD and Jenkins",
    "practical": 6,
    "q": "How would you resolve a Jenkins port conflict on Windows?",
    "a": "Use netstat -ano to identify the port owner and verify its process. If the Oracle listener is required, configure a free port such as 8081 for Jenkins, restart the service and update its URL and webhook route."
  },
  {
    "unit": 3,
    "topic": "CI/CD and Jenkins",
    "practical": 6,
    "q": "Compare rolling, blue-green and canary deployment.",
    "a": "Rolling replaces instances in batches. Blue-green switches traffic between two environments. Canary exposes a small share first and expands only if metrics are healthy. A/B testing focuses on product outcomes."
  },
  {
    "unit": 3,
    "topic": "CI/CD and Jenkins",
    "practical": 6,
    "q": "How do you roll back a bad release and measure delivery quality?",
    "a": "Pause rollout, restore the last known good artifact or traffic target and verify service health. Plan backward-compatible database changes. Track deployment frequency, change lead time, failed deployment recovery time and change failure rate."
  },
  {
    "unit": 4,
    "topic": "Monitoring and observability",
    "practical": 8,
    "q": "How do monitoring and observability differ?",
    "a": "Monitoring tracks known conditions such as disk fullness or failed requests. Observability lets you investigate unexpected behavior using the signals a system emits."
  },
  {
    "unit": 4,
    "topic": "Monitoring and observability",
    "practical": 8,
    "q": "Compare metrics, logs and traces.",
    "a": "Metrics are numeric time series suitable for rates and alerts. Logs capture individual events with context. Traces follow a request across services through linked spans."
  },
  {
    "unit": 4,
    "topic": "Monitoring and observability",
    "practical": 8,
    "q": "What are the four golden signals?",
    "a": "Latency, traffic, errors and saturation. For a chatbot measure p95 response time, requests per second, failure proportion and queue or CPU pressure."
  },
  {
    "unit": 4,
    "topic": "Monitoring and observability",
    "practical": 8,
    "q": "What are RED and USE?",
    "a": "RED tracks rate, errors and duration for services. USE tracks utilization, saturation and errors for resources. Pair them to connect a user-visible problem with a stressed resource."
  },
  {
    "unit": 4,
    "topic": "Monitoring and observability",
    "practical": 8,
    "q": "Define SLI, SLO, SLA and error budget.",
    "a": "An SLI is a measurement such as successful request fraction. An SLO is its target. An SLA is an agreement that can include consequences. The error budget is the allowed amount of failure relative to the objective."
  },
  {
    "unit": 4,
    "topic": "Monitoring and observability",
    "practical": 8,
    "q": "What downtime corresponds to 99.9% time-based availability over 30 days?",
    "a": "Thirty days contain 43,200 minutes. The allowed 0.1% is 43.2 minutes. A request-based objective would instead use the number of eligible requests."
  },
  {
    "unit": 4,
    "topic": "Prometheus collection",
    "practical": 8,
    "q": "Trace the monitoring stack from host to chart.",
    "a": "Node Exporter reads Linux statistics and exposes /metrics on 9100. Prometheus scrapes them into a time-series database and answers queries on 9090. Grafana queries Prometheus and serves dashboards, typically on 3000."
  },
  {
    "unit": 4,
    "topic": "Prometheus collection",
    "practical": 8,
    "q": "Compare pull and push monitoring.",
    "a": "In pull monitoring the collector scrapes known endpoints and can observe target health. Push is useful when producers must send data out. Prometheus Pushgateway can hold metrics for short-lived batch jobs but stale series require lifecycle management."
  },
  {
    "unit": 4,
    "topic": "Prometheus collection",
    "practical": 8,
    "q": "What identifies a Prometheus time series?",
    "a": "The metric name and complete label set define a series. For example, changing the instance or mode label on a CPU metric produces another series. Each sample has a timestamp and value."
  },
  {
    "unit": 4,
    "topic": "Prometheus collection",
    "practical": 8,
    "q": "What is high cardinality and why care?",
    "a": "An unbounded label such as a user ID creates many distinct series and increases memory, disk and query work. Use bounded route names for metrics and keep per-request IDs in logs or traces."
  },
  {
    "unit": 4,
    "topic": "Prometheus collection",
    "practical": 8,
    "q": "Compare a counter and a gauge.",
    "a": "A counter increases except when reset, such as total requests or received bytes. A gauge can rise or fall, such as available RAM. Use rate on counters and read gauges directly."
  },
  {
    "unit": 4,
    "topic": "Prometheus collection",
    "practical": 8,
    "q": "Compare histograms and summaries.",
    "a": "A classic histogram counts observations in configured buckets and supports aggregating buckets across instances to estimate quantiles. A summary can compute client-side quantiles, which cannot generally be averaged across replicas."
  },
  {
    "unit": 4,
    "topic": "Prometheus collection",
    "practical": 8,
    "q": "What does p95 latency mean?",
    "a": "About 95% of the measured requests finished within that duration. It shows the slower tail hidden by an average. Compare percentiles over equivalent windows and workloads."
  },
  {
    "unit": 4,
    "topic": "Prometheus collection",
    "practical": 8,
    "q": "How do scrape_interval and evaluation_interval differ?",
    "a": "The scrape interval sets how often data is collected. The evaluation interval sets how often rules run. A missed scrape may appear on the next rule evaluation."
  },
  {
    "unit": 4,
    "topic": "Prometheus collection",
    "practical": 8,
    "q": "What does up = 0 mean and how does it differ from an absent series?",
    "a": "A zero sample means a configured scrape failed. An absent series may mean the target vanished from discovery or the selector is incorrect. Use absent() for a known expected series when appropriate."
  },
  {
    "unit": 4,
    "topic": "Prometheus collection",
    "practical": 8,
    "q": "How do you validate Prometheus configuration?",
    "a": "Run promtool check config prometheus.yml and promtool check rules alerts.yml. Reload or restart the service after fixing syntax, then inspect Targets, Rules and a sample query."
  },
  {
    "unit": 4,
    "topic": "PromQL and dashboards",
    "practical": 9,
    "q": "Why use rate over a time range?",
    "a": "rate(counter[5m]) estimates per-second growth over the recent five minutes and accounts for counter resets. increase estimates the total increase over the range. Both need enough samples."
  },
  {
    "unit": 4,
    "topic": "PromQL and dashboards",
    "practical": 9,
    "q": "Why apply rate before summing multiple counters?",
    "a": "Independent instances can restart at different times. Applying rate per counter allows reset detection before aggregation. Use sum by (job) (rate(http_requests_total[5m]))."
  },
  {
    "unit": 4,
    "topic": "PromQL and dashboards",
    "practical": 9,
    "q": "How do you calculate overall CPU utilization per machine?",
    "a": "Compute the per-core rate of node_cpu_seconds_total in idle mode. Average by instance, subtract from one and multiply by 100. A mean idle rate of 0.30 gives 70% busy CPU."
  },
  {
    "unit": 4,
    "topic": "PromQL and dashboards",
    "practical": 9,
    "q": "How do you calculate used RAM?",
    "a": "Use 100 × (1 − MemAvailable / MemTotal). Available memory includes memory the system expects to reclaim, so it is usually more informative than simply subtracting free memory."
  },
  {
    "unit": 4,
    "topic": "PromQL and dashboards",
    "practical": 9,
    "q": "How do you calculate root disk utilization?",
    "a": "Select matching available and total filesystem bytes for mountpoint /. Divide available by total, subtract from one and multiply by 100. Check filesystem type and exclude irrelevant mounts."
  },
  {
    "unit": 4,
    "topic": "PromQL and dashboards",
    "practical": 9,
    "q": "How do you measure network throughput and link utilization?",
    "a": "Compute rates of receive and transmit byte counters per intended interface. Convert B/s to bit/s by multiplying by eight. Divide by the interface speed in bit/s and multiply by 100 for a percentage."
  },
  {
    "unit": 4,
    "topic": "PromQL and dashboards",
    "practical": 9,
    "q": "How does Grafana differ from Prometheus?",
    "a": "Prometheus collects, stores and queries metrics. Grafana connects to data sources and visualizes results. A panel with no data may indicate a bad query, time range or data source even while the target is healthy."
  },
  {
    "unit": 4,
    "topic": "PromQL and dashboards",
    "practical": 9,
    "q": "How would you build a reusable Grafana dashboard?",
    "a": "Connect a Prometheus data source, validate up in Explore, build labeled panels and choose correct units. Add an instance variable and use a regex matcher for multi-select. Set a suitable refresh interval and save the dashboard."
  },
  {
    "unit": 4,
    "topic": "Alerting and scale",
    "practical": 8,
    "q": "How does a Prometheus alert move between states?",
    "a": "An expression that returns a matching series becomes pending with a positive for duration. It fires after matching continuously for that duration. When the match disappears it normally clears. A configured keep_firing_for can delay resolution."
  },
  {
    "unit": 4,
    "topic": "Alerting and scale",
    "practical": 8,
    "q": "What does Alertmanager do?",
    "a": "It receives firing alerts and routes notifications to receivers. Grouping and deduplication reduce repeated pages, inhibition suppresses related symptoms and silences mute selected notifications temporarily."
  },
  {
    "unit": 4,
    "topic": "Alerting and scale",
    "practical": 8,
    "q": "How would you verify alert generation safely?",
    "a": "On a disposable host stop only the lab exporter, observe up change to zero, watch the pending and firing states, restart the exporter and confirm resolution. Verify receiver delivery separately if configured."
  },
  {
    "unit": 4,
    "topic": "Alerting and scale",
    "practical": 8,
    "q": "How do you scale monitoring?",
    "a": "Reduce unused series and cardinality, scope scrapes, precompute expensive queries with recording rules and shard targets by domain. Highly available replicas need deduplication. Remote storage can extend retention."
  },
  {
    "unit": 4,
    "topic": "Alerting and scale",
    "practical": 8,
    "q": "What are federation, service discovery and remote write?",
    "a": "Service discovery finds changing scrape targets. Federation lets one Prometheus server scrape selected series from another. Remote write sends samples to a compatible external storage endpoint."
  },
  {
    "unit": 4,
    "topic": "Alerting and scale",
    "practical": 8,
    "q": "How would you investigate a latency spike using advanced observability?",
    "a": "Compare p95 latency and error rate with recent deployments. Follow a slow trace to the dominant span, correlate logs with the trace ID and inspect resource metrics. OpenTelemetry can instrument and export these signals. Use sampling with care so rare failures remain visible."
  },
  {
    "unit": 5,
    "topic": "IAM and cloud security",
    "practical": 2,
    "q": "Explain confidentiality, integrity and availability.",
    "a": "Confidentiality limits disclosure, integrity protects against unauthorized changes and availability keeps systems usable. Encryption, verified artifact signatures and redundant deployments illustrate the three goals."
  },
  {
    "unit": 5,
    "topic": "IAM and cloud security",
    "practical": 2,
    "q": "What is the difference between authentication and authorization?",
    "a": "Authentication establishes identity using a login, MFA or session. Authorization evaluates whether that identity can perform a requested operation on a resource. A valid login can still receive AccessDenied."
  },
  {
    "unit": 5,
    "topic": "IAM and cloud security",
    "practical": 2,
    "q": "Explain an IAM user, group, role and policy.",
    "a": "A user is a named identity. A group attaches permissions to multiple users. A role is an assumable identity that issues temporary sessions. A policy defines allowed or denied actions and relevant conditions."
  },
  {
    "unit": 5,
    "topic": "IAM and cloud security",
    "practical": 2,
    "q": "What is RBAC and how does ABAC differ?",
    "a": "With role-based access control, permissions follow roles such as log reader or deployer. Attribute-based access control evaluates attributes such as project tags on identities and resources. Both can support least privilege."
  },
  {
    "unit": 5,
    "topic": "IAM and cloud security",
    "practical": 2,
    "q": "What is least privilege in your S3 example?",
    "a": "Permit only s3:GetObject on the app/* object ARN and, if listing is needed, s3:ListBucket on the bucket ARN with an app/ prefix condition. Exclude writes and unrelated objects."
  },
  {
    "unit": 5,
    "topic": "IAM and cloud security",
    "practical": 2,
    "q": "Why does MFA improve security?",
    "a": "It requires different factors, such as a password and an authenticator or security key. A stolen password alone is less useful. Protect recovery and avoid showing registration secrets in evidence."
  },
  {
    "unit": 5,
    "topic": "IAM and cloud security",
    "practical": 2,
    "q": "How do you enforce MFA on role assumption in this lab?",
    "a": "In the role trust policy use a Bool condition for aws:MultiFactorAuthPresent equal to true. The caller must establish an MFA-backed session. Check the exact identity flow because federated sessions may represent MFA differently."
  },
  {
    "unit": 5,
    "topic": "IAM and cloud security",
    "practical": 2,
    "q": "What is the difference between a trust policy and a permissions policy?",
    "a": "Trust names who may assume the role and under what conditions. The role permissions policy specifies actions the resulting session can take. In our account-delegation example, the group also allows sts:AssumeRole."
  },
  {
    "unit": 5,
    "topic": "IAM and cloud security",
    "practical": 2,
    "q": "What does AWS STS return?",
    "a": "Temporary access key ID, secret access key, session token and expiration. A supported SDK or CLI profile can manage them. Use aws sts get-caller-identity to verify the session ARN without printing credentials."
  },
  {
    "unit": 5,
    "topic": "IAM and cloud security",
    "practical": 2,
    "q": "How are IAM permissions evaluated?",
    "a": "Requests need an applicable allow. An applicable explicit deny overrides it. Boundaries, session policies and organization controls can restrict effective permissions. Inspect identity and resource policies together."
  },
  {
    "unit": 5,
    "topic": "IAM and cloud security",
    "practical": 2,
    "q": "Why might IAM allow GetObject but an object read still fail?",
    "a": "Check that the ARN names the object, not just the bucket. Inspect bucket policies, organization controls, session conditions and SSE-KMS key permissions. Confirm the active role before changing access."
  },
  {
    "unit": 5,
    "topic": "IAM and cloud security",
    "practical": 2,
    "q": "How do you secure root access and private network workloads?",
    "a": "Protect root with MFA and reserve it for tasks requiring it. Prefer federated short-lived sessions for routine work. Segment public and private subnets, restrict inbound sources and use private service endpoints where available."
  },
  {
    "unit": 5,
    "topic": "DevSecOps and pipelines",
    "practical": 7,
    "q": "What is DevSecOps and what does shift left mean?",
    "a": "Teams integrate security into design, coding, build, deployment and operation. Shift left runs checks early enough for developers to fix issues before release. Production monitoring remains necessary."
  },
  {
    "unit": 5,
    "topic": "DevSecOps and pipelines",
    "practical": 7,
    "q": "Compare SAST, DAST, SCA and image scanning.",
    "a": "SAST inspects source or compiled code without running the app. DAST examines a running application in an authorized test setting. SCA checks third-party components. Image scanning checks packages in the built container image."
  },
  {
    "unit": 5,
    "topic": "DevSecOps and pipelines",
    "practical": 7,
    "q": "Which security stages belong in a Jenkins pipeline?",
    "a": "Use a trusted checkout, secret and source checks, tests, dependency review, image build and scan, an enforced policy gate, signed artifact promotion and a deployment check. Preserve reports even after failure."
  },
  {
    "unit": 5,
    "topic": "DevSecOps and pipelines",
    "practical": 7,
    "q": "How does a Trivy result block a build?",
    "a": "The scan selects severity levels such as HIGH and CRITICAL and returns status 1 using --exit-code 1 for matching findings. Jenkins treats the failing shell step as a gate. Check scanner errors separately."
  },
  {
    "unit": 5,
    "topic": "DevSecOps and pipelines",
    "practical": 7,
    "q": "What should a security assessment report contain?",
    "a": "Include the commit and image digest, scanner and database versions, finding identifier, affected package or source line, severity, available fix, owner and retest evidence. Remove secrets and restrict report access."
  },
  {
    "unit": 5,
    "topic": "DevSecOps and pipelines",
    "practical": 7,
    "q": "How would you handle a high-severity issue with no patch?",
    "a": "Verify the affected component and exposure. Consider removing or isolating it, changing the base image and adding compensating controls. Require documented approval and an expiry for any exception, then rescan."
  },
  {
    "unit": 5,
    "topic": "DevSecOps and pipelines",
    "practical": 7,
    "q": "How should Jenkins handle application credentials?",
    "a": "Store them in a scoped credentials store. Bind them only within the required step, avoid logging values, use shell expansion rather than Groovy interpolation, isolate trusted agents and rotate exposed secrets."
  },
  {
    "unit": 5,
    "topic": "DevSecOps and pipelines",
    "practical": 7,
    "q": "What is a software bill of materials and why sign artifacts?",
    "a": "An SBOM inventories components and versions. A signature helps verify artifact origin and integrity. Provenance links an artifact to its source and build process. Verify evidence at promotion time."
  },
  {
    "unit": 5,
    "topic": "Secrets and key management",
    "practical": 7,
    "q": "Compare a secret manager and a key management service.",
    "a": "A secret manager stores and retrieves application secrets such as database passwords and can assist rotation. A key management service controls encryption keys, access policies and cryptographic operations. They are often used together."
  },
  {
    "unit": 5,
    "topic": "Secrets and key management",
    "practical": 7,
    "q": "Describe envelope encryption.",
    "a": "A data key protects the actual data. A separate key managed by a key service protects the data key. Store the encrypted data key with the ciphertext and tightly control permission to unwrap it."
  },
  {
    "unit": 5,
    "topic": "Secrets and key management",
    "practical": 7,
    "q": "How would you rotate a database credential?",
    "a": "Create a replacement, distribute it through the secret manager, switch clients, verify successful connections and then revoke the previous value. Audit usage and avoid embedding secrets in image layers or source control."
  },
  {
    "unit": 5,
    "topic": "Secrets and key management",
    "practical": 7,
    "q": "How can CI access cloud APIs without a long-lived secret?",
    "a": "Use workload identity federation with a trusted issuer and narrow audience, repository and branch conditions. Exchange the workload identity for a short-lived role session. Review what the role can actually do."
  },
  {
    "unit": 5,
    "topic": "Container and Kubernetes security",
    "practical": 7,
    "q": "How do you harden a container image and runtime?",
    "a": "Choose a small patched base, pin a reviewed version, scan it and run as a non-root user where supported. Limit capabilities, use a read-only root filesystem when possible and avoid privileged containers."
  },
  {
    "unit": 5,
    "topic": "Container and Kubernetes security",
    "practical": 7,
    "q": "Why are Docker daemon access and shared CI agents sensitive?",
    "a": "Controlling a privileged daemon can give broad host access. Keep untrusted jobs away from privileged agents, limit credentials, isolate builds and prefer disposable or rootless workers when possible."
  },
  {
    "unit": 5,
    "topic": "Container and Kubernetes security",
    "practical": 7,
    "q": "How do Kubernetes RBAC objects fit together?",
    "a": "A Role specifies namespaced permissions. A RoleBinding assigns permissions to subjects in that namespace. ClusterRole defines reusable or cluster-scoped rules. ClusterRoleBinding grants those rules across the cluster."
  },
  {
    "unit": 5,
    "topic": "Container and Kubernetes security",
    "practical": 7,
    "q": "How do a ServiceAccount, ConfigMap and Secret differ?",
    "a": "A ServiceAccount identifies a workload. A ConfigMap stores non-sensitive settings. A Secret holds sensitive data. Base64 encoding does not provide confidentiality. Use encryption at rest, narrow RBAC and controlled rotation."
  },
  {
    "unit": 5,
    "topic": "Container and Kubernetes security",
    "practical": 7,
    "q": "How would you isolate a Kubernetes workload?",
    "a": "Use a dedicated namespace and service account, default-deny NetworkPolicies with necessary exceptions, a supporting network plugin and restricted pod security settings. Disable privilege escalation, drop capabilities and apply appropriate seccomp profiles."
  },
  {
    "unit": 5,
    "topic": "Container and Kubernetes security",
    "practical": 7,
    "q": "Which emerging DevOps security practices would you discuss?",
    "a": "Policy as code checks deployments automatically. Admission controls can require signed images and approved registries. Short-lived identities, supply-chain attestations and runtime monitoring combine prevention with detection."
  },
  {
    "unit": 6,
    "topic": "Cloud-native design",
    "practical": 10,
    "q": "What makes an application cloud-native?",
    "a": "It is designed to exploit automated delivery, elastic infrastructure and failure recovery. Stateless services, external configuration, managed backing services, health checks and observability help it scale and change safely."
  },
  {
    "unit": 6,
    "topic": "Cloud-native design",
    "practical": 10,
    "q": "Compare a modular monolith, microservices and serverless functions.",
    "a": "A modular monolith deploys as one application. Microservices release independently but add network and coordination overhead. Functions react to events with managed scaling and execution limits. Choose the simplest model that satisfies requirements."
  },
  {
    "unit": 6,
    "topic": "Cloud-native design",
    "practical": 10,
    "q": "Name all twelve factors in order.",
    "a": "Codebase, dependencies, config, backing services, build-release-run, processes, port binding, concurrency, disposability, dev/prod parity, logs and admin processes."
  },
  {
    "unit": 6,
    "topic": "Cloud-native design",
    "practical": 10,
    "q": "Explain factors 1–3 using WanderWise.",
    "a": "Keep one tracked codebase with multiple deploys. Declare dependencies using a manifest and lockfile. Supply deploy-specific configuration externally, with credentials delivered by a secret manager rather than committed files."
  },
  {
    "unit": 6,
    "topic": "Cloud-native design",
    "practical": 10,
    "q": "Explain factors 4–6.",
    "a": "Treat the database or Redis as attached backing services. Build an artifact, combine it with configuration into a release, then run it. Keep processes stateless by putting session data and uploads in external storage."
  },
  {
    "unit": 6,
    "topic": "Cloud-native design",
    "practical": 10,
    "q": "Explain factors 7–9.",
    "a": "Export the service by listening on a port. Increase concurrency by running more process instances. Make instances disposable with fast startup and graceful shutdown, such as finishing an in-flight job on termination."
  },
  {
    "unit": 6,
    "topic": "Cloud-native design",
    "practical": 10,
    "q": "Explain factors 10–12.",
    "a": "Keep development, staging and production similar. Write logs as event streams for centralized collection. Run administration work such as migrations as one-off processes against the appropriate release."
  },
  {
    "unit": 6,
    "topic": "Cloud-native design",
    "practical": 10,
    "q": "Which twelve-factor rule does a local session file violate?",
    "a": "Processes should be stateless and share nothing. A replacement instance cannot rely on a previous instance’s filesystem. Store session data in a shared service such as Redis or a database."
  },
  {
    "unit": 6,
    "topic": "Lambda and API Gateway",
    "practical": 10,
    "q": "What is serverless computing?",
    "a": "The provider manages server provisioning, patching and scaling of the execution infrastructure. The developer still owns code, configuration, identities, event handling, observability and cost control."
  },
  {
    "unit": 6,
    "topic": "Lambda and API Gateway",
    "practical": 10,
    "q": "Explain the Lambda event, context and handler.",
    "a": "The handler is the callable entry point. The event carries input such as query parameters. Context provides runtime details such as the request ID and remaining execution time."
  },
  {
    "unit": 6,
    "topic": "Lambda and API Gateway",
    "practical": 10,
    "q": "How does API Gateway integrate with Lambda?",
    "a": "An HTTP route maps a method and path to the Lambda integration. API Gateway translates the request into an event, invokes the authorized function and maps the response into HTTP status, headers and body."
  },
  {
    "unit": 6,
    "topic": "Lambda and API Gateway",
    "practical": 10,
    "q": "How does the execution role differ from invocation permission?",
    "a": "The execution role grants the code access to services such as CloudWatch Logs. Invocation permission allows a caller such as API Gateway to call the function. Fix the one corresponding to the failed operation."
  },
  {
    "unit": 6,
    "topic": "Lambda and API Gateway",
    "practical": 10,
    "q": "What is a cold start and how can you reduce its impact?",
    "a": "A new execution environment must initialize the runtime and dependencies. Reduce unnecessary initialization, reuse safe clients across warm calls and consider paid provisioned concurrency when the latency objective justifies it."
  },
  {
    "unit": 6,
    "topic": "Lambda and API Gateway",
    "practical": 10,
    "q": "Compare synchronous and asynchronous invocation.",
    "a": "A synchronous caller waits for a result and manages response handling. Asynchronous invocation queues the event for later processing. Retries depend on the invocation mechanism. Use idempotency to handle duplicate delivery."
  },
  {
    "unit": 6,
    "topic": "Lambda and API Gateway",
    "practical": 10,
    "q": "How do you make a retried operation idempotent?",
    "a": "Assign an operation ID and use a conditional write or unique constraint to store processing status. On a duplicate, return the previous result or safely resume. This avoids sending a second email after a retry."
  },
  {
    "unit": 6,
    "topic": "Lambda and API Gateway",
    "practical": 10,
    "q": "What should you inspect in Lambda monitoring?",
    "a": "Compare Invocations, Errors, Throttles, Duration and ConcurrentExecutions. Find the request ID in the log stream and read the REPORT line. An HTTP error returned by valid handler code may not count as a Lambda function error."
  },
  {
    "unit": 6,
    "topic": "Cost and billing",
    "practical": 11,
    "q": "Compare on-demand pricing, commitments and Spot.",
    "a": "On-demand charges for actual usage without a term commitment. Savings Plans or eligible reservations trade commitment for discounts. Spot uses spare capacity that can be interrupted and fits resilient, restartable work."
  },
  {
    "unit": 6,
    "topic": "Cost and billing",
    "practical": 11,
    "q": "What costs can continue after you stop an EC2 instance?",
    "a": "Instance compute charges generally stop for a stopped on-demand instance. Retained disks, snapshots, allocated addresses and other services can still incur cost. Commitments may continue independently."
  },
  {
    "unit": 6,
    "topic": "Cost and billing",
    "practical": 11,
    "q": "What does Free Tier mean in a practical?",
    "a": "Eligibility, credits, duration and service limits depend on the account and plan. Check the actual Billing and Free Tier pages before using resources. A small instance, public IPv4 or an alert does not guarantee a zero bill."
  },
  {
    "unit": 6,
    "topic": "Cost and billing",
    "practical": 11,
    "q": "How do Bills, Cost Explorer, Budgets and cost reports differ?",
    "a": "Bills summarizes charges for a billing period. Cost Explorer filters and groups spending. Budgets compares spend or forecasts with thresholds. Detailed cost and usage exports support resource-level analysis where available."
  },
  {
    "unit": 6,
    "topic": "Cost and billing",
    "practical": 11,
    "q": "How do unblended and amortized costs differ?",
    "a": "Unblended cost reflects charges at their recorded rates and times. Amortized cost spreads eligible commitment fees over the covered period. Use a consistent basis when comparing trends."
  },
  {
    "unit": 6,
    "topic": "Cost and billing",
    "practical": 11,
    "q": "How do you identify an underused resource responsibly?",
    "a": "Review representative peak and average CPU, memory, network, storage and reliability. Check workload schedules and ownership. Test a smaller size, compare performance, then estimate net savings and monitor after the change."
  },
  {
    "unit": 6,
    "topic": "Cost and billing",
    "practical": 11,
    "q": "Compare actual and forecast budget alerts.",
    "a": "An actual alert checks recorded spend against a threshold. A forecast alert checks expected spend by period end. Forecasts need history. Both use delayed data and a notification alone cannot cap spending."
  },
  {
    "unit": 6,
    "topic": "Cost and billing",
    "practical": 11,
    "q": "How do you calculate savings and check whether they are real?",
    "a": "Subtract projected cost from baseline and divide by the baseline for the percentage. A fall from $100 to $76 saves 24%. Compare equivalent periods and usage levels and include migration, retrieval and transfer costs."
  },
  {
    "unit": 6,
    "topic": "Cost and billing",
    "practical": 11,
    "q": "How can storage, network and serverless costs be reduced?",
    "a": "Choose storage classes based on access frequency and recovery needs. Review cross-zone transfer, NAT traffic and cache hits. For functions compare duration, memory, request counts and log retention. Measure unit cost per successful request."
  },
  {
    "unit": 6,
    "topic": "Governance and compliance",
    "practical": 11,
    "q": "What is cloud governance?",
    "a": "It defines ownership, rules, accountability and guardrails for cloud use. Examples include separate accounts, approved regions, required tags, least privilege, spending reviews and auditable exception handling."
  },
  {
    "unit": 6,
    "topic": "Governance and compliance",
    "practical": 11,
    "q": "How do SCPs, IAM policies and tags serve governance?",
    "a": "An Organizations service control policy sets a permissions ceiling for affected member accounts. It grants no permission by itself. IAM grants allowed actions within the guardrails. Tags support ownership, allocation and conditional access."
  },
  {
    "unit": 6,
    "topic": "Governance and compliance",
    "practical": 11,
    "q": "Compare CloudTrail, AWS Config and CloudWatch.",
    "a": "CloudTrail records API activity such as who changed a security group. Config can track resource configuration history and evaluate rules. CloudWatch collects operational metrics, logs and alarms. Each answers a different investigation question."
  },
  {
    "unit": 6,
    "topic": "Governance and compliance",
    "practical": 11,
    "q": "Describe a compliance audit from start to finish.",
    "a": "Define the control and scope, collect policy and configuration evidence plus time-stamped activity, compare with the expected baseline, document exceptions and owners, remediate and retest. Protect audit records against unauthorized modification."
  },
  {
    "unit": 6,
    "topic": "Governance and compliance",
    "practical": 11,
    "q": "How would you design a secure and resilient cloud architecture?",
    "a": "Use a protected public entry point, private application and database tiers, narrow role and network rules, TLS and managed encryption. Distribute replicas across zones, centralize audit logs, back up data and test restoration against recovery time and data loss objectives."
  }
]
