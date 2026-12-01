/* Memory hooks + domain focus for the 10-day final review.
   Each card: one simple example per item, plus the trigger words that should make the answer jump out on the exam.
   Rows: [name, simple example, trigger words, Field Guide id (optional)]. */
window.HOOKS = [
/* ---------------- DOMAIN 1 · CLOUD CONCEPTS ---------------- */
{ id: 'adv', dom: 1, t: 'The 6 advantages of cloud', m: 'Say them as a story: "Pay as you go, buy in bulk, stop guessing, move fast, close the data center, go global."', r: [
  ['Trade fixed expense for variable expense', 'Rent servers by the hour instead of buying ₱2M of hardware up front', '"CapEx to OpEx", "pay as you go", "no upfront cost"'],
  ['Benefit from massive economies of scale', 'AWS buys millions of servers, so your price per hour is lower', '"lower variable cost", "economies of scale", "aggregated usage"'],
  ['Stop guessing capacity', 'Black Friday traffic? Add servers that day, remove them after', '"capacity planning", "over-provisioning", "idle resources"'],
  ['Increase speed and agility', 'A new test server in 2 minutes, not 2 weeks of purchasing', '"experiment", "minutes instead of weeks", "innovate faster"'],
  ['Stop spending money running data centers', 'No more aircon, power and rack maintenance; focus on your app', '"undifferentiated heavy lifting", "focus on customers"'],
  ['Go global in minutes', 'Launch the same app in Singapore and Frankfurt the same day', '"worldwide users", "low latency globally", "deploy in multiple Regions"']] },
{ id: 'econ', dom: 1, t: 'Cloud economics: CapEx, OpEx and TCO', m: 'CapEx = buy it before you use it. OpEx = pay while you use it. TCO = every cost, not just the server price.', r: [
  ['CapEx (capital expense)', 'Buying servers, racks and licenses for a data center', '"upfront investment", "purchase hardware", "depreciation"'],
  ['OpEx (operational expense)', 'Your monthly AWS bill', '"pay for what you use", "variable", "monthly"'],
  ['TCO (total cost of ownership)', 'Server + power + cooling + space + staff + licenses + downtime, compared with AWS', '"total cost of ownership", "compare on-premises with cloud", "business case"', 'evaluator'],
  ['Migration Evaluator', 'Builds the business case from your real on-premises usage', '"build a migration business case", "projected cost"', 'evaluator'],
  ['Pricing Calculator', 'Estimate the monthly cost of an architecture before you build it', '"estimate", "before migrating", "forecast a new workload"', 'pricingcalc']] },
{ id: 'qual', dom: 1, t: 'Scalability vs elasticity vs high availability vs fault tolerance', m: 'Scalable = CAN grow. Elastic = grows AND shrinks by itself. Highly available = quick recovery. Fault tolerant = no interruption at all.', r: [
  ['Scalability', 'The app can handle 10× more users if you add capacity', '"handle growth", "increase capacity"'],
  ['Elasticity', 'Auto Scaling adds servers at 9 AM and removes them at night', '"automatically", "match demand", "scale in and out", "unpredictable traffic"', 'autoscaling'],
  ['High availability', 'Web servers in 2 AZs: one AZ fails, the other keeps serving', '"minimize downtime", "multiple AZs", "recover quickly"'],
  ['Fault tolerance', 'Redundant parts so users never notice the failure', '"no downtime", "continue operating without interruption"'],
  ['Agility', 'Try a new idea today, delete it tomorrow if it fails', '"speed", "experiment", "reduce time to market"']] },
{ id: 'scale', dom: 1, t: 'Vertical vs horizontal scaling', m: 'Vertical = a BIGGER box (up). Horizontal = MORE boxes (out). The exam\'s favourite answer for growth and availability is horizontal.', r: [
  ['Vertical (scale up)', 't3.micro → m5.xlarge: stop the instance, change its type. One machine gets bigger, but it has a ceiling and a restart.', '"bigger instance", "more CPU or RAM", "resize", "change instance type"', 'ec2'],
  ['Horizontal (scale out)', '2 → 8 instances behind a load balancer in an Auto Scaling group', '"add instances", "distribute load", "Auto Scaling", "highly available"', 'autoscaling'],
  ['Elasticity', 'Scales out at 9 AM, and back in at night by itself', '"automatically", "unpredictable traffic", "pay only for what you need"', 'elb']] },
{ id: 'models', dom: 1, t: 'Service models and deployment models', m: 'IaaS = you manage the OS. PaaS = you manage only the code. SaaS = you just use it.', r: [
  ['IaaS (infrastructure)', 'EC2: you pick the OS, patch it, install software', '"full control", "manage the operating system"', 'ec2'],
  ['PaaS (platform)', 'Elastic Beanstalk: upload code, AWS runs the servers', '"focus on code", "no infrastructure management"', 'beanstalk'],
  ['SaaS (software)', 'Gmail, Salesforce, Amazon WorkMail: just log in and use it', '"finished product", "subscription software"'],
  ['Cloud (all-in)', 'A startup that runs everything on AWS', '"cloud-native", "all applications in the cloud"'],
  ['Hybrid', 'Database stays on-premises, web app runs on AWS', '"connect on-premises with the cloud", "some workloads remain on site"', 'outposts'],
  ['On-premises (private cloud)', 'Virtualised servers in your own data center', '"private cloud", "own data center"']] },
{ id: 'wa', dom: 1, t: 'Well-Architected: the 6 pillars', m: 'Mnemonic "CROPS + S": Cost, Reliability, Operational excellence, Performance, Security + Sustainability.', r: [
  ['Operational excellence', 'Everything in CloudFormation; small, reversible changes; runbooks', '"operations as code", "learn from failures", "frequent small changes"', 'cloudformation'],
  ['Security', 'Least-privilege IAM, encryption, CloudTrail on', '"protect data and systems", "least privilege", "traceability"', 'iam'],
  ['Reliability', 'Multi-AZ, automatic recovery, tested backups', '"recover from failure", "Multi-AZ", "test recovery procedures"', 'rds'],
  ['Performance efficiency', 'Use Lambda or the right instance type; CloudFront for global users', '"right resource type", "serverless", "go global in minutes", "experiment more often"', 'lambda'],
  ['Cost optimization', 'Right-size, Savings Plans, turn off idle dev servers at night', '"pay only for what you use", "right-size", "analyze spend"', 'costexplorer'],
  ['Sustainability', 'Graviton instances, high utilisation, delete unused data', '"environmental impact", "carbon footprint", "energy efficiency"']] },
{ id: 'caf', dom: 1, t: 'Cloud Adoption Framework (CAF): 6 perspectives', m: 'Business side: Business, People, Governance ("BPG"). Technical side: Platform, Security, Operations ("PSO"). Journey: Envision → Align → Launch → Scale.', r: [
  ['Business', 'Show how the cloud increases revenue and cuts cost', '"business case", "ROI", "business outcomes"'],
  ['People', 'Train staff and plan the culture change', '"training", "skills gap", "change management", "organization structure"'],
  ['Governance', 'Manage risk, budgets and the project portfolio', '"risk management", "program management", "align IT with business"'],
  ['Platform', 'Design and build the cloud architecture', '"architecture", "provision infrastructure", "modernize applications"'],
  ['Security', 'Identity, detection, data protection', '"confidentiality, integrity, availability", "compliance", "threat detection"'],
  ['Operations', 'Run and support workloads day to day', '"monitoring", "incident management", "service levels", "day-to-day operations"']] },
{ id: '7r', dom: 1, t: 'The 7 Rs of migration (least → most effort)', m: 'Retire, Retain, Rehost, Relocate, Replatform, Repurchase, Refactor: from "do nothing" to "rebuild".', r: [
  ['Retire', 'Turn off the old intranet nobody uses', '"no longer needed", "decommission"'],
  ['Retain', 'Keep the payroll system on-premises for now', '"not ready", "must stay on-premises", "revisit later"'],
  ['Rehost (lift-and-shift)', 'Copy a Windows server as-is onto EC2 with Application Migration Service', '"quickly", "no code changes", "lift and shift"', 'mgn'],
  ['Relocate', 'Move VMware VMs to VMware Cloud on AWS unchanged', '"VMware", "hypervisor", "no new hardware"'],
  ['Replatform (lift, tinker, shift)', 'Move a self-managed MySQL server to Amazon RDS', '"managed database", "small optimization", "without changing the architecture"', 'rds'],
  ['Repurchase (drop and shop)', 'Replace an in-house CRM with a SaaS product', '"SaaS", "buy a new product", "licensing"'],
  ['Refactor (re-architect)', 'Break a monolith into Lambda functions and microservices', '"cloud-native", "serverless", "most effort", "new features or scale"', 'lambda']] },

/* ---------------- DOMAIN 2 · SECURITY & COMPLIANCE ---------------- */
{ id: 'srm', dom: 2, t: 'Shared responsibility model', m: 'AWS = security OF the cloud (buildings, hardware, network, managed software). You = security IN the cloud (data, IAM, settings, your code).', r: [
  ['EC2 (IaaS)', 'YOU patch the guest OS, install software, set security groups', '"patch the operating system on EC2" → customer'],
  ['RDS (managed)', 'AWS patches the database engine and OS; YOU manage users, data and network access', '"patch the database engine" → AWS'],
  ['Lambda / S3 (serverless)', 'AWS runs everything underneath; YOU own code, data, permissions and encryption choices', '"who configures bucket policies" → customer'],
  ['Physical security', 'Guards, cameras and disk destruction in data centers', '"physical", "hardware disposal" → AWS'],
  ['Shared controls', 'Patching, configuration, awareness training: each side does its own layer', '"patch management", "configuration management", "training" → both']] },
{ id: 'iam', dom: 2, t: 'IAM building blocks and the root user', m: 'User = a person. Group = a team of users. Role = a temporary badge (for services or other accounts). Policy = the JSON rules.', r: [
  ['IAM user', 'Maria the developer, with her own sign-in', '"individual person", "long-term credentials"', 'iam'],
  ['IAM group', 'A "Developers" group with one policy for all developers', '"same permissions for many users" (groups can\'t contain groups)'],
  ['IAM role', 'An EC2 instance that needs to read S3; access from another account', '"temporary credentials", "EC2 needs access to S3", "cross-account"'],
  ['IAM policy', 'JSON: Allow s3:GetObject on one bucket', '"permissions document", "least privilege"'],
  ['Root user', 'Only for root tasks: close the account, change root email or password', '"enable MFA on root", "don\'t create root access keys", "lock it away"'],
  ['MFA', 'Password + code from a phone app or security key', '"extra layer of sign-in security"'],
  ['IAM Access Analyzer / credential report', 'Find resources shared outside the account; list users and key ages', '"unused access", "audit credentials"']] },
{ id: 'iam2', dom: 2, t: 'Many accounts and many users', m: 'Organizations = many accounts, one bill + guardrails (SCPs). Identity Center = one login for all of them. Cognito = logins for YOUR app\'s customers.', r: [
  ['AWS Organizations', 'Dev, Test and Prod accounts under one parent, one bill', '"multiple accounts", "consolidated billing", "central management"', 'organizations'],
  ['Service control policies (SCPs)', 'Block all Regions except Singapore for every account', '"restrict what accounts can do", "guardrails", "maximum permissions"', 'organizations'],
  ['IAM Identity Center', 'Staff sign in once and pick which account to open', '"single sign-on", "workforce identities", "multiple accounts"', 'identitycenter'],
  ['Amazon Cognito', 'Customers of your mobile app sign up and sign in', '"users of a web or mobile app", "social sign-in"', 'cognito'],
  ['AWS Control Tower', 'Sets up a secure multi-account landing zone for you', '"landing zone", "set up multi-account environment quickly"', 'controltower'],
  ['AWS RAM', 'Share a subnet or Transit Gateway with another account', '"share resources across accounts"', 'ram']] },
{ id: 'detect', dom: 2, t: 'Detection services: who finds what', m: 'GuardDuty DETECTS threats. Inspector SCANS for vulnerabilities. Macie FINDS personal data. Detective INVESTIGATES. Security Hub COLLECTS everything.', r: [
  ['Amazon GuardDuty', 'Alerts on crypto-mining or API calls from a malicious IP', '"threat detection", "malicious activity", "unusual API calls", "compromised"', 'guardduty'],
  ['Amazon Inspector', 'Finds a vulnerable package (CVE) on EC2 or in a container image', '"vulnerabilities", "CVE", "software scanning", "network exposure"', 'inspector'],
  ['Amazon Macie', 'Finds credit card and ID numbers stored in S3', '"PII", "sensitive data in S3", "data privacy"', 'macie'],
  ['Amazon Detective', 'Traces how an attacker moved after a GuardDuty alert', '"investigate", "root cause", "analyze security findings"', 'detective'],
  ['AWS Security Hub', 'One dashboard with findings from all services and a security score', '"single view", "aggregate findings", "security best-practice checks"', 'securityhub']] },
{ id: 'protect', dom: 2, t: 'Protection at the edge and in the network', m: 'Shield = DDoS. WAF = bad web requests (layer 7). Security group = door on the instance. NACL = gate on the subnet.', r: [
  ['Shield Standard', 'Free, automatic protection from common DDoS attacks', '"DDoS", "no extra cost", "automatic"', 'shield'],
  ['Shield Advanced', 'Paid: 24/7 DDoS response team and cost protection', '"DDoS response team", "cost protection during attacks"', 'shield'],
  ['AWS WAF', 'Block SQL injection, cross-site scripting or a country', '"SQL injection", "XSS", "layer 7", "block IP addresses", "rate limit"', 'waf'],
  ['Firewall Manager', 'Apply the same WAF rules across all accounts', '"manage firewall rules across accounts"', 'firewallmanager'],
  ['Security group', 'Allow port 443 to the web server; stateful, allow rules only', '"instance-level firewall", "stateful"', 'vpc'],
  ['Network ACL', 'Deny a bad IP range for a whole subnet; stateless, allow and deny', '"subnet-level", "stateless", "explicit deny"', 'vpc']] },
{ id: 'crypt', dom: 2, t: 'Encryption, keys and secrets', m: 'KMS = AWS-managed keys (most answers). CloudHSM = your own dedicated hardware. Secrets Manager = passwords that rotate. ACM = HTTPS certificates.', r: [
  ['AWS KMS', 'Encrypt S3, EBS and RDS at rest with managed keys', '"encryption at rest", "create and manage keys", "key rotation"', 'kms'],
  ['AWS CloudHSM', 'A bank needs keys in single-tenant hardware it alone controls', '"dedicated hardware security module", "FIPS 140-2 Level 3", "you control keys"', 'cloudhsm'],
  ['Secrets Manager', 'Database password rotated automatically every 30 days', '"rotate credentials automatically", "database passwords", "API keys"', 'secretsmanager'],
  ['Systems Manager Parameter Store', 'Store configuration values and simple secrets (no built-in rotation)', '"configuration data", "parameters"', 'ssm'],
  ['AWS Certificate Manager (ACM)', 'Free SSL/TLS certificate for your load balancer or CloudFront', '"SSL/TLS certificates", "HTTPS", "encryption in transit"', 'acm']] },
{ id: 'logs', dom: 2, t: 'Logging, auditing and compliance', m: 'CloudTrail = WHO did it. Config = WHAT changed. CloudWatch = HOW it\'s performing. Artifact = AWS\'s compliance REPORTS.', r: [
  ['AWS CloudTrail', 'Shows which user deleted the S3 bucket, and when', '"who made the API call", "audit trail", "account activity"', 'cloudtrail'],
  ['AWS Config', 'Shows a security group was changed yesterday; flags non-compliant resources', '"configuration history", "resource changes", "compliance rules"', 'config'],
  ['Amazon CloudWatch', 'CPU alarm at 80%, application logs, dashboards', '"metrics", "alarms", "logs", "monitor performance"', 'cloudwatch'],
  ['AWS Artifact', 'Download AWS\'s SOC 2 or ISO 27001 report for your auditor', '"compliance reports", "SOC", "PCI", "ISO", "agreements"', 'artifact'],
  ['AWS Audit Manager', 'Collects evidence for your own audit automatically', '"continuously audit", "collect evidence"', 'auditmanager'],
  ['Trusted Advisor (security checks)', 'Warns about open ports, root without MFA, public buckets', '"best-practice checks", "recommendations"', 'trustedadvisor']] },

/* ---------------- DOMAIN 3 · TECHNOLOGY & SERVICES ---------------- */
{ id: 'global', dom: 3, t: 'Global infrastructure', m: 'Picture a country: Regions are cities, AZs are separate districts in each city, edge locations are corner stores close to customers.', r: [
  ['Region', 'ap-southeast-1 (Singapore): pick by laws, latency, services and price', '"data residency", "compliance with local laws", "closest to users"'],
  ['Availability Zone', 'One or more data centers, separate power and network; Regions have 3+', '"high availability", "deploy across multiple AZs", "isolated"'],
  ['Edge location', 'CloudFront caches images near Manila users', '"cache content close to users", "lower latency", "CDN"', 'cloudfront'],
  ['Local Zone', 'AWS compute closer to a big city for single-digit-ms latency', '"single-digit millisecond latency", "near a metro area"'],
  ['AWS Outposts', 'AWS racks inside your own data center', '"run AWS services on premises", "low latency to on-premises"', 'outposts']] },
{ id: 'compute', dom: 3, t: 'Compute: which one runs my code?', m: 'Full control → EC2. No servers, short events → Lambda. Containers → ECS/EKS, serverless containers → Fargate. Just upload code → Beanstalk. Simple and cheap → Lightsail.', r: [
  ['Amazon EC2', 'A Windows server running legacy software', '"full control of the OS", "virtual server"', 'ec2'],
  ['AWS Lambda', 'Resize each photo uploaded to S3', '"serverless", "event-driven", "run code without provisioning servers", "up to 15 minutes"', 'lambda'],
  ['Amazon ECS / EKS', 'Run Docker microservices; EKS if you use Kubernetes', '"containers", "Docker", "Kubernetes"', 'ecs'],
  ['AWS Fargate', 'Run containers without managing any EC2', '"serverless containers", "no servers to manage"', 'fargate'],
  ['Elastic Beanstalk', 'Upload a Python web app; AWS handles servers, scaling and load balancing', '"deploy quickly", "developers just upload code", "PaaS"', 'beanstalk'],
  ['Amazon Lightsail', 'A small WordPress site at a fixed monthly price', '"simple", "predictable monthly price", "beginners"', 'lightsail'],
  ['AWS Batch', 'Thousands of overnight rendering jobs', '"batch processing", "job queue"', 'batch']] },
{ id: 'ec2types', dom: 3, t: 'EC2 instance families', m: 'General (balanced) · Compute (CPU) · Memory (RAM) · Storage (fast local disk) · Accelerated (GPU).', r: [
  ['General purpose (t, m)', 'Web servers, small databases, dev', '"balanced", "general workloads"'],
  ['Compute optimized (c)', 'Game servers, batch processing, scientific modelling', '"high-performance processors", "compute-intensive"'],
  ['Memory optimized (r, x)', 'In-memory databases, real-time big data', '"large data sets in memory"'],
  ['Storage optimized (i, d)', 'High-IOPS local storage for data warehousing', '"high sequential read/write", "IOPS"'],
  ['Accelerated computing (p, g)', 'Machine learning training, graphics', '"GPU", "machine learning", "hardware accelerators"']] },
{ id: 'elb', dom: 3, t: 'Load balancing and Auto Scaling', m: 'ELB spreads traffic. Auto Scaling changes how many servers there are. Together = elastic and highly available.', r: [
  ['Application Load Balancer', 'Send /api to one group of servers and /images to another', '"HTTP/HTTPS", "layer 7", "path-based routing"', 'elb'],
  ['Network Load Balancer', 'Millions of TCP connections with ultra-low latency, static IP', '"TCP/UDP", "layer 4", "extreme performance"', 'elb'],
  ['Gateway Load Balancer', 'Send traffic through third-party firewall appliances', '"virtual appliances", "inspection"', 'elb'],
  ['EC2 Auto Scaling', 'Keep CPU at 60% by adding or removing instances; replace unhealthy ones', '"automatically adjust capacity", "replace unhealthy instances"', 'autoscaling']] },
{ id: 'storage', dom: 3, t: 'Storage: object, block, file', m: 'S3 = objects (files via the web). EBS = a hard drive for ONE EC2. EFS = a shared drive for MANY Linux servers. FSx = Windows or high-performance file systems.', r: [
  ['Amazon S3', 'Store photos, backups, a static website', '"object storage", "unlimited", "11 nines durability", "static website"', 's3'],
  ['Amazon EBS', 'The boot disk of an EC2 instance (same AZ)', '"block storage", "attached to one EC2", "persistent volume"', 'ebs'],
  ['Instance store', 'Very fast scratch disk that is lost when the instance stops', '"temporary", "ephemeral", "cache, buffers"'],
  ['Amazon EFS', 'Many Linux web servers share one folder', '"shared file system", "multiple EC2 instances", "Linux", "NFS"', 'efs'],
  ['Amazon FSx', 'Windows file shares, or Lustre for HPC', '"Windows file server", "SMB", "high-performance computing"', 'fsx'],
  ['Storage Gateway', 'On-premises servers save files that land in S3', '"hybrid storage", "on-premises access to cloud storage"', 'storagegateway'],
  ['AWS Backup', 'One backup plan for EBS, RDS, DynamoDB and EFS', '"centralize backups", "backup policies"', 'backup']] },
{ id: 's3', dom: 3, t: 'The S3 storage class ladder', m: 'Hot → cold → frozen. The less you touch it, the cheaper it is to store and the slower or pricier it is to get back.', r: [
  ['S3 Standard', 'Website images opened every day', '"frequently accessed"', 's3'],
  ['S3 Intelligent-Tiering', 'Data with unknown or changing access patterns', '"unknown access patterns", "automatically move data"', 's3'],
  ['S3 Standard-IA', 'Monthly reports opened rarely, but needed fast', '"infrequently accessed", "rapid access when needed"', 's3'],
  ['S3 One Zone-IA', 'Copies you can recreate if one AZ is lost', '"infrequent", "re-creatable", "single AZ", "lower cost"', 's3'],
  ['Glacier Instant Retrieval', 'Medical images opened once a quarter, in milliseconds', '"archive", "milliseconds", "rarely accessed"', 'glacier'],
  ['Glacier Flexible Retrieval', 'Archives you can wait minutes to hours for', '"minutes to hours", "archive"', 'glacier'],
  ['Glacier Deep Archive', 'Records kept 7–10 years for compliance', '"lowest cost", "12 hours", "long-term retention"', 'glacier'],
  ['Lifecycle policy', 'Move logs to IA after 30 days, Glacier after 90, delete after a year', '"automatically transition", "expire objects"', 's3']] },
{ id: 'db', dom: 3, t: 'Databases: pick by the shape of the data', m: 'Tables + SQL → RDS/Aurora. Key-value at any scale → DynamoDB. Cache → ElastiCache. Analytics warehouse → Redshift. Relationships → Neptune.', r: [
  ['Amazon RDS', 'A managed MySQL or PostgreSQL for an online shop', '"relational", "SQL", "managed database", "backups and patching handled"', 'rds'],
  ['Amazon Aurora', 'High-performance MySQL/PostgreSQL-compatible database', '"MySQL or PostgreSQL compatible", "high performance", "5× faster"', 'aurora'],
  ['Amazon DynamoDB', 'Shopping carts or game scores, millions of requests per second', '"NoSQL", "key-value", "single-digit millisecond", "serverless"', 'dynamodb'],
  ['Amazon ElastiCache', 'Cache popular product pages to take load off the database', '"in-memory", "caching", "Redis", "Memcached", "reduce latency"', 'elasticache'],
  ['Amazon Redshift', 'Analyse years of sales data with SQL', '"data warehouse", "analytics", "OLAP", "petabyte"', 'redshift'],
  ['Amazon Neptune', 'Friend-of-a-friend recommendations', '"graph database", "relationships", "social network"', 'neptune'],
  ['Amazon DocumentDB', 'Move a MongoDB app to a managed service', '"MongoDB compatible", "JSON documents"', 'docdb'],
  ['RDS Multi-AZ vs read replica', 'Multi-AZ = standby for failover. Read replica = extra copies for reading.', '"failover / availability" → Multi-AZ; "read-heavy / performance" → read replica', 'rds']] },
{ id: 'net', dom: 3, t: 'Networking: inside the VPC', m: 'VPC = your private neighbourhood. Public subnet has a door to the internet (Internet Gateway). Private subnet goes out only through a NAT Gateway.', r: [
  ['Amazon VPC', 'Your own private network inside AWS', '"isolated network", "logically isolated section"', 'vpc'],
  ['Public subnet + Internet Gateway', 'Web servers reachable from the internet', '"internet access", "public-facing"', 'vpc'],
  ['Private subnet + NAT Gateway', 'Database servers that download updates but can\'t be reached from outside', '"outbound only", "private instances need internet updates"', 'vpc'],
  ['VPC peering', 'Connect two VPCs directly', '"connect two VPCs", "private connection"', 'vpc'],
  ['Transit Gateway', 'One hub connecting 50 VPCs and the office network', '"hub-and-spoke", "many VPCs", "simplify network"', 'transitgateway'],
  ['PrivateLink / VPC endpoints', 'Reach S3 or a partner service without the internet', '"private connectivity to services", "without traversing the internet"', 'privatelink']] },
{ id: 'connect', dom: 3, t: 'Connecting to AWS from outside', m: 'Direct Connect = a private fiber line (consistent, takes weeks). Site-to-Site VPN = encrypted tunnel over the internet (quick, cheap).', r: [
  ['AWS Direct Connect', 'A bank\'s data center linked to AWS by a dedicated line', '"dedicated private connection", "consistent network performance", "does not use the internet"', 'directconnect'],
  ['Site-to-Site VPN', 'Branch office connects over the internet, set up in an hour', '"encrypted over the internet", "quick to set up", "IPsec"', 'vpn'],
  ['Client VPN', 'Remote employees connect from laptops', '"remote users", "individual devices"', 'clientvpn']] },
{ id: 'edge', dom: 3, t: 'DNS and delivery at the edge', m: 'Route 53 = the phone book (DNS). CloudFront = copies near users (cache). Global Accelerator = the fast AWS highway with fixed IPs.', r: [
  ['Amazon Route 53', 'Register a domain; send users to the closest or healthy Region', '"DNS", "domain registration", "routing policies", "health checks", "failover"', 'route53'],
  ['Amazon CloudFront', 'Videos and images cached at edge locations worldwide', '"CDN", "cache", "edge locations", "reduce latency for static content"', 'cloudfront'],
  ['AWS Global Accelerator', 'A gaming app (UDP) gets two static IPs and the AWS backbone', '"static IP addresses", "TCP/UDP", "non-HTTP", "AWS global network"', 'globalaccelerator'],
  ['Amazon API Gateway', 'Publish a REST API in front of Lambda', '"create, publish and secure APIs"', 'apigateway']] },
{ id: 'integ', dom: 3, t: 'Application integration', m: 'SQS = a queue (one waits for another). SNS = a megaphone (one message to many). EventBridge = a router for events. Step Functions = a recipe of steps.', r: [
  ['Amazon SQS', 'Orders wait in a queue until the worker is ready', '"queue", "decouple", "buffer", "asynchronous"', 'sqs'],
  ['Amazon SNS', 'One alert sent to email, SMS and three apps at once', '"publish/subscribe", "fan-out", "notifications", "push"', 'sns'],
  ['Amazon EventBridge', 'When an order event happens, trigger 3 different services; run jobs on a schedule', '"event bus", "event-driven", "SaaS events", "schedule"', 'eventbridge'],
  ['AWS Step Functions', 'Approve → charge → ship → email, with retries', '"orchestrate", "workflow", "coordinate multiple steps"', 'stepfunctions']] },
{ id: 'analytics', dom: 3, t: 'Analytics', m: 'Athena = SQL on S3 files. Glue = prepare data (ETL). Kinesis = real-time streams. EMR = big data (Spark/Hadoop). Amazon Quick = dashboards.', r: [
  ['Amazon Athena', 'Query CSV logs in S3 with SQL, no servers', '"SQL queries on S3", "serverless", "ad hoc"', 'athena'],
  ['AWS Glue', 'Clean and transform data; build a data catalog', '"ETL", "extract, transform, load", "data catalog"', 'glue'],
  ['Amazon Kinesis', 'Clickstream or IoT data analysed in real time', '"real-time streaming", "ingest data streams"', 'kinesis'],
  ['Amazon EMR', 'Process petabytes with Apache Spark', '"Hadoop", "Spark", "big data framework"', 'emr'],
  ['Amazon Quick (was QuickSight)', 'Sales dashboard for managers', '"business intelligence", "dashboards", "visualizations"', 'quicksight'],
  ['Amazon OpenSearch Service', 'Search a product catalogue; analyse logs', '"search", "log analytics", "Elasticsearch"', 'opensearch']] },
{ id: 'ai', dom: 3, t: 'AI and machine learning', m: 'Build your own model → SageMaker AI. Use a foundation model / generative AI → Bedrock. Ready-made AI for one job → the named service.', r: [
  ['Amazon SageMaker AI', 'Data scientists build, train and deploy a custom model', '"build, train and deploy ML models", "data scientists"', 'sagemaker'],
  ['Amazon Bedrock', 'Add a chatbot using Claude or other foundation models through an API', '"generative AI", "foundation models", "LLM via API"', 'bedrock'],
  ['Amazon Q', 'An AI assistant for employees or developers', '"generative AI assistant", "answer questions about company data"', 'q'],
  ['Amazon Rekognition', 'Detect faces or objects in photos and video', '"image and video analysis", "facial recognition"', 'rekognition'],
  ['Amazon Textract', 'Pull fields out of scanned invoices and forms', '"extract text and data from documents", "OCR", "forms"', 'textract'],
  ['Amazon Comprehend', 'Find sentiment in customer reviews', '"natural language processing", "sentiment", "key phrases"', 'comprehend'],
  ['Transcribe / Polly / Translate', 'Speech → text / text → speech / one language → another', '"speech to text" / "text to speech" / "translate"', 'transcribe'],
  ['Amazon Lex / Kendra', 'A chatbot / intelligent search over company documents', '"conversational interface, chatbot" / "enterprise search"', 'lex']] },
{ id: 'mgmt', dom: 3, t: 'Ways to manage and deploy', m: 'Click → Console. Type → CLI. Code → SDK. Template → CloudFormation (or CDK). Fleet operations → Systems Manager.', r: [
  ['AWS Management Console', 'Click through the web interface', '"graphical", "browser"', 'console'],
  ['AWS CLI', 'aws s3 ls from a terminal or script', '"command line", "automate with scripts"', 'cli'],
  ['AWS SDKs', 'Your Python app calls S3 with boto3', '"programming language", "from application code"'],
  ['AWS CloudFormation', 'A YAML template creates the same VPC in 3 accounts', '"infrastructure as code", "templates", "repeatable"', 'cloudformation'],
  ['AWS CDK', 'Write infrastructure in Python or TypeScript', '"infrastructure as code using a programming language"', 'cdk'],
  ['AWS Systems Manager', 'Patch 200 servers; Session Manager instead of SSH', '"manage fleets", "patching", "run commands", "no SSH"', 'ssm'],
  ['CodePipeline / CodeBuild', 'Every git push builds, tests and deploys automatically', '"CI/CD", "build and test code"', 'codepipeline'],
  ['AWS Health Dashboard', 'Shows AWS events affecting YOUR resources', '"AWS service issues affecting my account", "scheduled maintenance"', 'health'],
  ['AWS X-Ray', 'Trace a slow request across microservices', '"trace requests", "debug distributed applications"', 'xray']] },
{ id: 'migtools', dom: 3, t: 'Migration and transfer tools', m: 'Servers → Application Migration Service. Databases → DMS (+ SCT if the engine changes). Huge data, slow internet → Snowball. Online file copy → DataSync.', r: [
  ['Application Migration Service', 'Lift-and-shift 50 servers to EC2', '"rehost", "lift-and-shift servers"', 'mgn'],
  ['Database Migration Service (DMS)', 'Move Oracle to RDS while the source keeps running', '"migrate databases", "minimal downtime"', 'dms'],
  ['Schema Conversion Tool (SCT)', 'Convert an Oracle schema to PostgreSQL', '"different database engines", "heterogeneous migration"', 'sct'],
  ['AWS Snow family (Snowball Edge)', 'Ship 80 TB on a device because the internet is too slow', '"terabytes to petabytes", "limited bandwidth", "offline transfer", "edge computing"', 'snow'],
  ['AWS DataSync', 'Copy a file server to S3/EFS over the network', '"online data transfer", "automate data movement"'],
  ['Migration Hub / Application Discovery Service', 'Track migrations; discover what servers you have', '"track migration progress" / "discover on-premises servers"', 'migrationhub']] },
{ id: 'dr', dom: 3, t: 'Disaster recovery strategies', m: 'Cheapest/slowest → most expensive/fastest: Backup & restore → Pilot light → Warm standby → Multi-site active-active. RPO = data you can lose. RTO = time you can be down.', r: [
  ['Backup and restore', 'Restore from snapshots in another Region; hours of downtime', '"lowest cost", "hours", "restore from backups"', 'backup'],
  ['Pilot light', 'Only the database is replicated; servers start when needed', '"core components running", "minimal"', 'drs'],
  ['Warm standby', 'A small, always-running copy that scales up in a disaster', '"scaled-down", "always running", "minutes"'],
  ['Multi-site active-active', 'Full copies in two Regions serving traffic', '"near-zero downtime", "most expensive", "active-active"'],
  ['RPO vs RTO', 'RPO 5 min = lose at most 5 min of data. RTO 1 h = back up within 1 hour.', '"how much data loss" → RPO; "how long to recover" → RTO']] },
{ id: 'enduser', dom: 3, t: 'End-user, front-end and business services', m: 'These are quick one-liners: match the noun in the question to the service.', r: [
  ['Amazon WorkSpaces', 'Virtual Windows desktops for remote staff', '"virtual desktop", "DaaS"', 'workspaces'],
  ['Amazon AppStream 2.0', 'Stream one desktop application to a browser', '"stream applications"', 'appstream'],
  ['Amazon Connect', 'A cloud contact center for customer calls', '"call center", "contact center"', 'connect'],
  ['Amazon SES', 'Send order-confirmation emails', '"send email", "marketing email"', 'ses'],
  ['AWS Amplify', 'Build and host a web or mobile front end quickly', '"full-stack web and mobile apps"', 'amplify'],
  ['AWS IoT Core', 'Connect millions of sensors', '"IoT devices", "connect devices"', 'iotcore']] },

/* ---------------- DOMAIN 4 · BILLING, PRICING & SUPPORT ---------------- */
{ id: 'price', dom: 4, t: 'EC2 pricing models', m: 'Short or unknown → On-Demand. Steady for years → Reserved / Savings Plans. Can be interrupted → Spot. Licensing or compliance per server → Dedicated Host.', r: [
  ['On-Demand', 'A 2-week test server', '"short-term", "unpredictable", "no commitment", "cannot be interrupted"', 'ec2'],
  ['Savings Plans', 'Commit to $X an hour for 1 or 3 years; Compute Savings Plans also cover Fargate and Lambda', '"commit to spend", "flexible", "Lambda/Fargate"', 'ec2'],
  ['Reserved Instances', 'A database that runs 24/7 for 3 years', '"steady state", "always on", "specific instance type"', 'ec2'],
  ['Spot Instances', 'Overnight video rendering that can restart', '"can be interrupted", "fault-tolerant", "batch", "up to 90% off"', 'ec2'],
  ['Dedicated Hosts', 'Server software licensed per CPU socket', '"bring your own license", "server-bound license", "compliance"', 'ec2'],
  ['Dedicated Instances', 'Your instances on hardware not shared with other customers', '"single-tenant hardware" (without host-level control)', 'ec2']] },
{ id: 'costtools', dom: 4, t: 'Cost management tools', m: 'BEFORE building → Pricing Calculator. WARN me → Budgets. LOOK BACK → Cost Explorer. EVERY line item → Cost and Usage Report. FIX waste → Trusted Advisor / Compute Optimizer.', r: [
  ['Pricing Calculator', 'Estimate the cost of a new architecture', '"estimate before migrating"', 'pricingcalc'],
  ['AWS Budgets', 'Email me when spend is forecast to pass $20', '"alert me when", "forecast exceeds", "threshold"', 'budgets'],
  ['Cost Explorer', 'Which service cost the most last month?', '"analyze past spend", "trends", "visualize costs"', 'costexplorer'],
  ['Cost and Usage Report', 'Hourly line items loaded into Athena', '"most detailed", "hourly line items", "granular billing data"', 'cur'],
  ['Trusted Advisor', 'Finds idle load balancers and underused instances', '"idle or underused resources", "recommendations"', 'trustedadvisor'],
  ['Compute Optimizer', 'Says your m5.2xlarge could be an m5.large', '"over-provisioned", "right-size"', 'computeoptimizer'],
  ['Cost allocation tags', 'Tag resources project=invoiceiq to see its cost', '"track costs by project or department"']] },
{ id: 'billing', dom: 4, t: 'Billing basics', m: 'Pay for compute, storage and data going OUT. Data coming IN is free. Organizations gives one bill and volume discounts.', r: [
  ['Data transfer', 'Uploading to AWS is free; downloads and cross-Region traffic cost money', '"data transfer in is free", "out to the internet costs"'],
  ['Consolidated billing (Organizations)', 'Five accounts, one bill, combined volume discounts, shared RIs', '"one bill for multiple accounts", "volume pricing discounts"', 'organizations'],
  ['Free Tier', 'Always free (e.g. Lambda requests), 12-month free, short trials', '"free tier", "no cost to try"'],
  ['AWS Marketplace', 'Buy a third-party firewall or software by the hour', '"third-party software", "buy and deploy software"', 'marketplace'],
  ['Service Quotas', 'Check or raise the limit of instances per Region', '"service limits", "increase quota"', 'servicequotas']] },
{ id: 'support', dom: 4, t: 'Support plans and help resources', m: 'Current plans: Basic, Business Support+, Enterprise Support, Unified Operations. Critical response 30 / 15 / 5 min. A TAM → Enterprise or above. Old questions may use Developer / Business / Enterprise On-Ramp.', r: [
  ['Basic (free)', 'Docs, re:Post forums, Health Dashboard, core Trusted Advisor checks; no technical cases', '"free", "no technical support cases"', 'support'],
  ['Business Support+', 'Technical help 24/7; critical cases answered in 30 minutes; full Trusted Advisor', '"production workloads", "24/7 technical support"', 'support'],
  ['Enterprise Support', 'A designated Technical Account Manager (TAM); critical in 15 minutes', '"TAM", "business-critical workloads"', 'support'],
  ['Unified Operations', 'A whole dedicated team; critical in 5 minutes', '"mission-critical", "dedicated team"', 'support'],
  ['Trusted Advisor', 'Checks cost, security, fault tolerance, performance, service limits (and operational excellence)', '"best-practice recommendations"', 'trustedadvisor'],
  ['AWS re:Post, Knowledge Center, docs', 'Community Q&A and official answers', '"community forum", "self-help"'],
  ['AWS Professional Services / Partner Network', 'Experts or partner companies who help you migrate or build', '"consulting", "find a partner", "AWS Partner"']] }
];

/* Domain focus: every topic of a domain, with every place you can study it. */
window.DOMAINS = [
  { n: 1, t: 'Cloud Concepts', pct: 24, days: 'Day 2', key: 'concepts', topics: [
    ['Benefits of cloud and cloud economics (CapEx/OpEx, TCO)', ['concepts'], '01', ['pricingcalc', 'evaluator'], ['adv', 'econ']],
    ['Scalability, elasticity, high availability; vertical vs horizontal', ['concepts', 'elb'], '01', ['autoscaling'], ['qual', 'scale']],
    ['Service models (IaaS, PaaS, SaaS) and deployment models', ['concepts'], '01', ['beanstalk', 'outposts'], ['models']],
    ['Well-Architected Framework: 6 pillars and design principles', ['design', 'best'], '04', ['watool'], ['wa']],
    ['Cloud Adoption Framework and the 7 Rs of migration', ['migrate'], '03', ['mgn', 'evaluator'], ['caf', '7r']]],
    deck: 'Core concepts', explorer: ['wellarchitected-explorer', 'Well-Architected Explorer'] },
  { n: 2, t: 'Security & Compliance', pct: 30, days: 'Days 3–4', key: 'security', topics: [
    ['Shared responsibility model', ['shared'], '05', [], ['srm']],
    ['IAM: users, groups, roles, policies, root user, MFA', ['iam'], '06', ['iam'], ['iam']],
    ['Many accounts: Organizations, SCPs, Identity Center, Cognito, Control Tower', ['iam'], '06', ['organizations', 'identitycenter', 'cognito'], ['iam2']],
    ['Threat detection: GuardDuty, Inspector, Macie, Detective, Security Hub', ['security'], '07', ['guardduty', 'inspector', 'macie'], ['detect']],
    ['Protection: Shield, WAF, Firewall Manager, security groups, NACLs', ['security', 'network'], '07', ['shield', 'waf'], ['protect']],
    ['Encryption and secrets: KMS, CloudHSM, Secrets Manager, ACM', ['security'], '07', ['kms', 'secretsmanager'], ['crypt']],
    ['Logging and compliance: CloudTrail, Config, CloudWatch, Artifact', ['monitoring', 'security'], '08', ['cloudtrail', 'config', 'artifact'], ['logs']]],
    deck: 'Security & identity', explorer: ['iam-explorer', 'IAM Explorer'] },
  { n: 3, t: 'Cloud Technology & Services', pct: 34, days: 'Days 5–7', key: 'tech', topics: [
    ['Global infrastructure: Regions, AZs, edge, Local Zones, Outposts', ['global'], '02', ['cloudfront', 'outposts'], ['global']],
    ['Compute and EC2 instance families', ['ec2', 'containers', 'serverless'], '09', ['ec2', 'lambda', 'fargate'], ['compute', 'ec2types']],
    ['Load balancing and Auto Scaling', ['elb'], '09', ['elb', 'autoscaling'], ['elb', 'scale']],
    ['Storage and S3 storage classes', ['storage'], '10', ['s3', 'ebs', 'efs'], ['storage', 's3']],
    ['Databases', ['databases'], '11', ['rds', 'dynamodb'], ['db']],
    ['Networking, connectivity, DNS and edge', ['network', 'route53'], '12', ['vpc', 'directconnect', 'route53'], ['net', 'connect', 'edge']],
    ['Application integration', ['serverless'], '13', ['sqs', 'sns', 'eventbridge'], ['integ']],
    ['Analytics and AI/ML', ['data'], '14', ['athena', 'bedrock', 'sagemaker'], ['analytics', 'ai']],
    ['Migration tools and disaster recovery', ['migrate', 'dr'], '03', ['dms', 'snow'], ['migtools', 'dr']],
    ['Management, monitoring, IaC and CI/CD; end-user services', ['monitoring', 'cicd', 'cli'], '15', ['cloudformation', 'ssm'], ['mgmt', 'enduser']]],
    deck: 'Compute, Storage, Database, Networking, Analytics & AI/ML', explorer: ['vpc-explorer', 'VPC Explorer'] },
  { n: 4, t: 'Billing, Pricing & Support', pct: 12, days: 'Day 8', key: 'billing', topics: [
    ['Pricing models: On-Demand, Savings Plans, RIs, Spot, Dedicated', ['billing'], '16', ['ec2'], ['price']],
    ['Cost tools: Pricing Calculator, Budgets, Cost Explorer, CUR, Trusted Advisor', ['billing'], '16', ['budgets', 'costexplorer', 'pricingcalc'], ['costtools']],
    ['Billing basics: data transfer, consolidated billing, Free Tier, Marketplace', ['billing'], '16', ['organizations', 'marketplace'], ['billing']],
    ['Support plans and help resources', ['billing'], '17', ['support', 'trustedadvisor'], ['support']]],
    deck: 'Billing, pricing & support', explorer: null }
];

/* Field Guide service names for the ids used above */
window.FGN = {"artifact": "AWS Artifact", "athena": "Amazon Athena", "autoscaling": "AWS Auto Scaling", "beanstalk": "AWS Elastic Beanstalk", "bedrock": "Amazon Bedrock", "budgets": "AWS Budgets", "cli": "AWS CLI", "cloudformation": "AWS CloudFormation", "cloudfront": "Amazon CloudFront", "cloudtrail": "AWS CloudTrail", "cognito": "Amazon Cognito", "config": "AWS Config", "connect": "Amazon Connect", "costexplorer": "AWS Cost Explorer", "directconnect": "AWS Direct Connect", "dms": "AWS Database Migration Service", "dynamodb": "Amazon DynamoDB", "ebs": "Amazon EBS", "ec2": "Amazon EC2", "efs": "Amazon EFS", "elb": "Elastic Load Balancing", "evaluator": "Migration Evaluator", "eventbridge": "Amazon EventBridge", "fargate": "AWS Fargate", "guardduty": "Amazon GuardDuty", "iam": "AWS IAM", "identitycenter": "AWS IAM Identity Center", "inspector": "Amazon Inspector", "kms": "AWS KMS", "lambda": "AWS Lambda", "macie": "Amazon Macie", "marketplace": "AWS Marketplace", "mgn": "AWS Application Migration Service", "organizations": "AWS Organizations", "outposts": "AWS Outposts", "pricingcalc": "AWS Pricing Calculator", "rds": "Amazon RDS", "route53": "Amazon Route 53", "s3": "Amazon S3", "sagemaker": "Amazon SageMaker AI", "secretsmanager": "AWS Secrets Manager", "shield": "AWS Shield", "snow": "AWS Snow Family", "sns": "Amazon SNS", "sqs": "Amazon SQS", "ssm": "AWS Systems Manager", "support": "AWS Support plans", "trustedadvisor": "AWS Trusted Advisor", "vpc": "Amazon VPC", "waf": "AWS WAF", "watool": "AWS Well-Architected Tool"};
