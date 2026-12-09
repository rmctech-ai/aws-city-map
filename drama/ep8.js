/* AWS Exam Drama · Episode 8 · Hanapin ang Clue: every in-scope service (exam guide v1.3), its best use and clue words, plus how to beat reworded questions and distractors. Original content. */
(function () {
  /* service rows: [service, best use, clue words, Tagalog best use] -> one screen row + one spoken line each */
  const svc = (h, intro, rows, introTl, link) => ({
    v: { t: 'list', h, r: rows.map(r => [r[0], r[1] + ' · 🔑 ' + r[2]]) }, link,
    l: [['NAR', intro, introTl]].concat(rows.map(r => ['MIGS', `${r[0]}: ${r[1]}. Clue words: ${r[2]}.`, `${r[0]}: ${r[3]}.`]))
  });
  const Q = (q, a, ask, askTl, ans, ansTl) => ({ v: { t: 'question', q, a }, l: [['ROSA', ask, askTl]], a: [['MIGS', ans, ansTl]] });

  const S = [
    { v: { t: 'title', e: '🔍', h: 'Episode 8', s: 'Hanapin ang Clue' }, l: [
      ['NAR', 'Welcome to the bonus episode of AWS Exam Drama: Find the Clue.', 'Maligayang pagdating sa bonus episode ng AWS Exam Drama: Hanapin ang Clue.'],
      ['NAR', 'First, you will learn how every exam question is built, and the six traps the wrong answers use. Then we go through all one hundred and eleven in-scope services from exam guide version one point three, each with its best use and its clue words.', 'Una, matututunan mo kung paano binubuo ang bawat tanong sa exam, at ang anim na patibong ng mga maling sagot. Saka natin dadaanan ang lahat ng isandaan at labing-isang in-scope services mula sa exam guide version one point three, kasama ang pinakamainam na gamit at clue words ng bawat isa.']] },

    { v: { t: 'big', e: '😟', h: 'Migs is nervous', s: '"What if they ask it differently?"' }, l: [
      ['MIGS', 'Tita, I know the services. But what if the exam asks the same thing in a completely different way?', 'Tita, alam ko ang mga serbisyo. Pero paano kung tanungin ng exam ang parehong bagay sa ibang paraan?'],
      ['ROSA', 'Migs, my customers never ask the same way twice. One says "something sweet for my lola", another says "a dessert that lasts the trip home". I still know they both want ube halaya.', 'Migs, hindi kailanman pareho ang tanong ng mga customer ko. Sabi ng isa, "matamis para sa lola ko", sabi ng iba, "dessert na tatagal hanggang makauwi". Alam ko pa rin na ube halaya ang gusto nila pareho.'],
      ['NAR', 'That is the secret. The words change, but the need does not. Find the need, and the answer follows.', 'Iyan ang sikreto. Nagbabago ang mga salita, pero hindi ang pangangailangan. Hanapin ang pangangailangan, at susunod ang sagot.']] },

    { v: { t: 'list', h: 'How every question is built', r: [['The story', 'Names, industries, numbers: mostly decoration'], ['The goal', '"wants to", "needs to": this picks the answer'], ['The must', '"must", "cannot", "without": this ELIMINATES options first'], ['The qualifier', '"MOST cost-effective", "LEAST overhead", "MOST secure": breaks the tie'], ['The ask', '"Which service…?" "Which TWO…?": read this line first']] }, l: [
      ['NAR', 'Every question has five parts. The story: names, industries and numbers. Most of it is decoration, so do not let it scare you.', 'Lima ang bahagi ng bawat tanong. Ang kuwento: mga pangalan, industriya at numero. Kadalasan, palamuti lang ito, kaya huwag kang matakot.'],
      ['NAR', 'The goal, with words like wants to or needs to. This is what picks the answer.', 'Ang layunin, na may mga salitang wants to o needs to. Ito ang pumipili ng sagot.'],
      ['NAR', 'The must, with words like must, cannot or without. This eliminates options before anything else. If an option breaks a must, cross it out, no matter how good it sounds.', 'Ang dapat, na may mga salitang must, cannot o without. Ito ang nag-aalis ng mga opsyon bago ang lahat. Kapag lumabag ang opsyon sa dapat, ekisan ito, gaano man kaganda ang dating.'],
      ['NAR', 'The qualifier, like most cost-effective, least operational overhead or most secure. It breaks the tie between two good answers.', 'Ang qualifier, tulad ng most cost-effective, least operational overhead o most secure. Ito ang nagpapasya sa pagitan ng dalawang magandang sagot.'],
      ['NAR', 'And the ask: which service, or which two. Read this line first, so you know what you are hunting for before you read the story.', 'At ang tanong mismo: which service, o which two. Basahin muna ang linyang ito, para alam mo ang hinahanap mo bago basahin ang kuwento.']] },

    { v: { t: 'list', h: 'Decode the qualifier words', r: [['"least operational overhead"', 'Managed or serverless (RDS, Lambda, Fargate, DynamoDB)'], ['"most cost-effective"', 'The cheapest option that still meets EVERY must'], ['"most secure"', 'IAM role, least privilege, encryption, private subnet'], ['"highly available"', 'Multiple Availability Zones'], ['"fault tolerant"', 'No interruption at all, redundant everything'], ['"automatically" + "demand"', 'Auto Scaling / elasticity'], ['"global users", "low latency"', 'CloudFront, Global Accelerator, more Regions'], ['"without managing servers"', 'Serverless: Lambda, Fargate, DynamoDB, Athena, S3']] }, l: [
      ['NAR', 'Learn what the qualifier words really mean. Least operational overhead means managed or serverless: RDS, Lambda, Fargate, DynamoDB.', 'Alamin ang tunay na kahulugan ng qualifier words. Least operational overhead: managed o serverless, tulad ng RDS, Lambda, Fargate, DynamoDB.'],
      ['NAR', 'Most cost-effective means the cheapest option that still meets every must. Not simply the cheapest.', 'Most cost-effective: ang pinakamurang opsyon na pasado pa rin sa lahat ng dapat. Hindi basta pinakamura.'],
      ['NAR', 'Most secure means an IAM role, least privilege, encryption, or a private subnet. Highly available means multiple Availability Zones. Fault tolerant means no interruption at all.', 'Most secure: IAM role, least privilege, encryption, o private subnet. Highly available: maraming Availability Zone. Fault tolerant: walang anumang abala.'],
      ['NAR', 'Automatically with demand means Auto Scaling and elasticity. Global users and low latency mean CloudFront, Global Accelerator or more Regions. And without managing servers means serverless: Lambda, Fargate, DynamoDB, Athena and S3.', 'Automatically with demand: Auto Scaling at elasticity. Global users at low latency: CloudFront, Global Accelerator o mas maraming Region. At without managing servers: serverless, tulad ng Lambda, Fargate, DynamoDB, Athena at S3.']] },

    { v: { t: 'list', h: 'The six traps wrong answers use', r: [['1 · The wrong question', 'True and sensible, but it answers something nobody asked'], ['2 · The overkill', 'It works, but costs more or takes more effort than needed'], ['3 · The wrong cousin', 'Same family of services, different job'], ['4 · The absolute', '"always", "never", "all", "eliminates", "unlimited", "guaranteed"'], ['5 · The name twin', 'Sounds like the right service: read the WHOLE name'], ['6 · The half fix', 'The question has two needs; this fixes only one']] }, l: [
      ['NAR', 'Now the six traps. Wrong answers on this exam are not random. They reuse the same shapes.', 'Ngayon, ang anim na patibong. Hindi basta-basta ang mga maling sagot sa exam na ito. Paulit-ulit ang hugis nila.'],
      ['NAR', 'Trap one, the wrong question. The option is true and sensible, but it answers something nobody asked. For example, the question asks how to track who deleted a file, and an option says turn on encryption. Good idea, wrong question.', 'Patibong one, ang maling tanong. Totoo at makatwiran ang opsyon, pero sinasagot nito ang tanong na walang nagtanong. Halimbawa, tinatanong kung paano malalaman kung sino ang nagbura ng file, at sinasabi ng opsyon na i-on ang encryption. Magandang ideya, maling tanong.'],
      ['NAR', 'Trap two, the overkill. It works, but it costs more or takes more effort than needed. It loses whenever the question says most cost-effective or least overhead.', 'Patibong two, ang sobra. Gumagana ito, pero mas mahal o mas mabigat kaysa kailangan. Talo ito tuwing sinasabi ng tanong ang most cost-effective o least overhead.'],
      ['NAR', 'Trap three, the wrong cousin. A service from the same family, with a different job, like Inspector when the question needs GuardDuty.', 'Patibong three, ang maling pinsan. Serbisyo mula sa parehong pamilya, pero iba ang trabaho, tulad ng Inspector kapag GuardDuty ang kailangan ng tanong.'],
      ['NAR', 'Trap four, the absolute. Words like always, never, all, eliminates, unlimited or guaranteed. The cloud reduces cost, it does not eliminate it. These options are almost always wrong.', 'Patibong four, ang absoluto. Mga salitang always, never, all, eliminates, unlimited o guaranteed. Binabawasan ng cloud ang gastos, hindi inaalis. Halos laging mali ang mga opsyong ito.'],
      ['NAR', 'Trap five, the name twin. It sounds like the right service, like CloudWatch and CloudTrail. Read the whole name, slowly.', 'Patibong five, ang kambal na pangalan. Kahawig ng tamang serbisyo ang tunog, tulad ng CloudWatch at CloudTrail. Basahin ang buong pangalan, dahan-dahan.'],
      ['NAR', 'Trap six, the half fix. The question has two needs, and the option fixes only one. Always check that your answer covers every need.', 'Patibong six, ang kalahating lunas. Dalawa ang pangangailangan sa tanong, at isa lang ang naaayos ng opsyon. Laging tiyakin na sakop ng sagot mo ang bawat pangangailangan.']] },

    { v: { t: 'list', h: 'Same clue, different words', r: [['"grows and shrinks with demand"', 'Elasticity'], ['"pay only for the capacity used as traffic changes"', 'Elasticity'], ['"capacity follows the Friday spike, then scales back"', 'Elasticity'], ['"a new idea tested in days, not months"', 'Agility (speed)'], ['"developers get resources in minutes"', 'Agility (speed)'], ['"experiment quickly and cheaply"', 'Agility (speed)']] }, link: '../reviewer/#hk-qual', l: [
      ['MIGS', 'Here is the proof, Tita. Grows and shrinks with demand. Pay only for the capacity used as traffic changes. Capacity follows the Friday spike, then scales back. Three different sentences, one answer: elasticity.', 'Ito ang patunay, Tita. Grows and shrinks with demand. Pay only for the capacity used as traffic changes. Capacity follows the Friday spike, then scales back. Tatlong magkaibang pangungusap, iisang sagot: elasticity.'],
      ['MIGS', 'Now: a new idea tested in days, not months. Developers get resources in minutes. Experiment quickly and cheaply. Three sentences, one answer: agility.', 'Ngayon: a new idea tested in days, not months. Developers get resources in minutes. Experiment quickly and cheaply. Tatlong pangungusap, iisang sagot: agility.'],
      ['ROSA', 'So elasticity is about how much, and agility is about how fast.', 'Kaya ang elasticity ay tungkol sa gaano karami, at ang agility ay tungkol sa gaano kabilis.'],
      ['NAR', 'Exactly. Elasticity is capacity following demand. Agility is speed of trying something new. Ask yourself: is the story about size, or about speed?', 'Tama. Ang elasticity ay kapasidad na sumusunod sa demand. Ang agility ay bilis ng pagsubok ng bago. Itanong sa sarili: tungkol ba sa laki ang kuwento, o sa bilis?']] },

    Q('"A startup used to wait six weeks for hardware. Now new environments are ready the same day." Which benefit?', 'Agility (speed and agility)', 'Quick question, Migs. A startup used to wait six weeks for hardware. Now new environments are ready the same day. Which benefit is that?', 'Mabilis na tanong, Migs. Dati, anim na linggo naghihintay ng hardware ang isang startup. Ngayon, handa na ang bagong environment sa parehong araw. Aling benepisyo iyan?', 'Agility, speed and agility. The story is about speed, not size. Elasticity would be the wrong cousin.', 'Agility, speed and agility. Tungkol sa bilis ang kuwento, hindi sa laki. Ang elasticity ang maling pinsan dito.'),

    { v: { t: 'big', e: '🗂️', h: 'Part 2 · All 111 in-scope services', s: 'Best use + 🔑 clue words, by category' }, l: [
      ['NAR', 'Part two. All one hundred and eleven in-scope services, by category. For each one, Migs gives its best use and its clue words. When you hear a clue word in a question, that service should light up in your head.', 'Part two. Lahat ng isandaan at labing-isang in-scope services, ayon sa kategorya. Sa bawat isa, ibibigay ni Migs ang pinakamainam na gamit at clue words nito. Kapag narinig mo ang clue word sa tanong, dapat lumiwanag ang serbisyong iyon sa isip mo.']] },

    svc('Analytics', 'Analytics: turning data into answers.', [
      ['Amazon Athena', 'SQL queries directly on files in S3, serverless', 'query S3, ad hoc, pay per query', 'SQL mismo sa files sa S3, serverless'],
      ['Amazon EMR', 'big data processing with Spark and Hadoop', 'Hadoop, Spark, big data cluster', 'big data gamit ang Spark at Hadoop'],
      ['AWS Glue', 'prepares and transforms data, and keeps a data catalog', 'ETL, extract transform load, data catalog', 'naghahanda at nagbabago ng data, may data catalog'],
      ['Amazon Kinesis', 'collects and analyzes streaming data in real time', 'real time, streaming, clickstream, telemetry', 'streaming data nang real time'],
      ['Amazon OpenSearch Service', 'search and log analytics', 'full-text search, log analytics', 'search at log analytics'],
      ['Amazon Quick', 'business intelligence dashboards, formerly QuickSight', 'dashboards, visualize, BI', 'business intelligence dashboards'],
      ['Amazon Redshift', 'data warehouse for fast SQL analytics on huge data', 'data warehouse, petabytes, analytics', 'data warehouse para sa malaking analytics']], 'Analytics: ginagawang sagot ang data.', '../reviewer/#hk-analytics'),

    svc('Application integration and business apps', 'Application integration and business apps: connecting the parts.', [
      ['Amazon EventBridge', 'routes events between services, and runs schedules', 'event bus, when X happens, SaaS events, cron', 'nagro-route ng events, at nagpapatakbo ng iskedyul'],
      ['Amazon SNS', 'pushes one message to many subscribers', 'notify, fan out, publish and subscribe, SMS', 'nagpapadala ng isang mensahe sa marami'],
      ['Amazon SQS', 'a queue where messages wait until a worker is ready', 'decouple, buffer, queue', 'pila kung saan naghihintay ang mensahe'],
      ['AWS Step Functions', 'coordinates the steps of a workflow', 'orchestrate, workflow, state machine, retries', 'nag-aayos ng mga hakbang ng workflow'],
      ['Amazon Connect', 'a cloud contact center', 'call center, customer phone calls', 'cloud contact center'],
      ['Amazon SES', 'sends emails', 'send email, transactional email, newsletters', 'nagpapadala ng email']], 'Application integration at business apps: pagdudugtong ng mga bahagi.', '../reviewer/#hk-integ'),

    svc('Compute and serverless', 'Compute and serverless: where your code runs.', [
      ['Amazon EC2', 'virtual servers you fully control', 'virtual server, instance, full control of the OS', 'virtual servers na buo mong kontrolado'],
      ['AWS Lambda', 'runs code when an event happens, up to fifteen minutes', 'event-driven, serverless, pay per request', 'nagpapatakbo ng code kapag may event'],
      ['AWS Fargate', 'runs containers without managing servers', 'serverless containers, no EC2 to manage', 'containers na walang server na aasikasuhin'],
      ['AWS Elastic Beanstalk', 'upload code, and AWS builds the environment', 'PaaS, just upload code, quickly deploy a web app', 'i-upload ang code, AWS ang bubuo'],
      ['Amazon Lightsail', 'simple servers for a fixed monthly price', 'simple, small website, predictable monthly price', 'simpleng server sa nakapirming buwanang presyo'],
      ['AWS Batch', 'runs large numbers of batch jobs', 'batch jobs, thousands of jobs, scheduling compute', 'napakaraming batch jobs'],
      ['AWS Outposts', 'AWS racks inside your own data center', 'on-premises, same AWS APIs locally, low latency to local systems', 'AWS racks sa sarili mong data center']], 'Compute at serverless: kung saan tumatakbo ang code mo.', '../reviewer/#hk-compute'),

    svc('Containers and developer tools', 'Containers and developer tools.', [
      ['Amazon ECS', 'AWS\'s own container orchestration', 'run containers, Docker, AWS-native', 'sariling container orchestration ng AWS'],
      ['Amazon EKS', 'managed Kubernetes', 'Kubernetes, K8s', 'managed Kubernetes'],
      ['Amazon ECR', 'stores container images', 'container registry, images', 'nag-iimbak ng container images'],
      ['AWS CLI', 'manage AWS with commands in a terminal', 'command line, scripts, terminal', 'pamamahala sa AWS gamit ang commands'],
      ['AWS CodeBuild', 'compiles code and runs tests', 'build, compile, run tests', 'nagko-compile at nagte-test ng code'],
      ['AWS CodePipeline', 'automates release pipelines', 'CI/CD, release pipeline, every change deployed', 'nag-a-automate ng release pipeline'],
      ['AWS X-Ray', 'traces requests to find slow parts', 'trace, debug, bottleneck, microservices', 'sinusundan ang request para mahanap ang mabagal']], 'Containers at developer tools.', '../reviewer/#hk-compute'),

    svc('Databases', 'Databases: the ledgers.', [
      ['Amazon RDS', 'managed relational databases like MySQL and PostgreSQL', 'relational, SQL, managed, transactions', 'managed relational databases'],
      ['Amazon Aurora', 'AWS-built relational database, MySQL and PostgreSQL compatible', 'high performance relational, six copies, three AZs', 'relational database na gawa ng AWS'],
      ['Amazon DynamoDB', 'serverless key-value NoSQL at any scale', 'key-value, single-digit milliseconds, serverless NoSQL', 'serverless key-value NoSQL'],
      ['Amazon ElastiCache', 'in-memory cache in front of a database', 'cache, in-memory, sub-millisecond, reduce database load', 'in-memory cache sa harap ng database'],
      ['Amazon DocumentDB', 'document database compatible with MongoDB', 'MongoDB, JSON documents', 'document database na compatible sa MongoDB'],
      ['Amazon Neptune', 'graph database', 'graph, relationships, social network, recommendations, fraud', 'graph database']], 'Databases: ang mga ledger.', '../reviewer/#hk-db'),

    svc('Machine learning, part 1', 'Machine learning, part one.', [
      ['Amazon SageMaker AI', 'build, train and deploy your own machine learning models', 'build, train, deploy, custom model, data scientists', 'bumuo, magsanay at mag-deploy ng sariling ML model'],
      ['Amazon Q', 'a generative AI assistant for employees and developers', 'generative AI assistant, ask questions about company data, code help', 'generative AI assistant'],
      ['Amazon Rekognition', 'analyzes images and video', 'images, video, faces, objects, content moderation', 'sinusuri ang images at video'],
      ['Amazon Textract', 'extracts text and data from documents', 'scanned documents, forms, invoices, OCR', 'kinukuha ang text at data mula sa documents'],
      ['Amazon Comprehend', 'understands the meaning of text', 'sentiment, key phrases, natural language processing', 'nauunawaan ang kahulugan ng text']], 'Machine learning, part one.', '../reviewer/#hk-ai'),

    svc('Machine learning, part 2 · IoT · front end', 'Machine learning, part two, plus IoT and front end.', [
      ['Amazon Lex', 'builds chatbots', 'chatbot, conversational interface, voice and text bot', 'gumagawa ng chatbots'],
      ['Amazon Polly', 'turns text into speech', 'text to speech, lifelike voice', 'ginagawang boses ang text'],
      ['Amazon Transcribe', 'turns speech into text', 'speech to text, call recordings, captions', 'ginagawang text ang boses'],
      ['Amazon Translate', 'translates text between languages', 'translate, multiple languages, localization', 'nagsasalin ng wika'],
      ['AWS IoT Core', 'connects devices and sensors to the cloud', 'IoT, devices, sensors, MQTT', 'nagkokonekta ng devices at sensors'],
      ['AWS Amplify', 'builds and hosts web and mobile front ends', 'front end, mobile app, full-stack quickly', 'bumubuo at nagho-host ng web at mobile front ends']], 'Machine learning, part two, at IoT at front end.', '../reviewer/#hk-ai'),

    svc('End-user computing and AWS Support', 'End-user computing, and AWS Support.', [
      ['Amazon WorkSpaces', 'virtual desktops for staff', 'virtual desktop, remote employees, VDI', 'virtual desktops para sa staff'],
      ['Amazon AppStream 2.0', 'streams one desktop application to a browser', 'stream an application, no install', 'nag-i-stream ng isang app sa browser'],
      ['Amazon WorkSpaces Secure Browser', 'secure browser access to internal websites', 'secure browser, internal web apps, contractors', 'ligtas na browser access sa internal websites'],
      ['AWS Support', 'the support plans, from Basic to Unified Operations', 'TAM, response time, support plan', 'ang mga support plan']], 'End-user computing, at AWS Support.', '../reviewer/#hk-enduser'),

    svc('Management and governance, part 1', 'Management and governance, part one.', [
      ['AWS Management Console', 'the website to manage AWS', 'web console, point and click', 'ang website para pamahalaan ang AWS'],
      ['AWS CloudFormation', 'builds infrastructure from templates', 'infrastructure as code, template, repeatable', 'bumubuo ng infrastructure mula sa template'],
      ['AWS Systems Manager', 'operates a fleet of servers', 'patch, run command, Session Manager, Parameter Store', 'nagpapatakbo ng maraming server'],
      ['AWS Auto Scaling', 'adjusts capacity automatically', 'scale with demand, add and remove capacity', 'awtomatikong nag-aayos ng kapasidad'],
      ['Amazon CloudWatch', 'metrics, logs and alarms', 'monitor, metrics, alarm, CPU, logs', 'metrics, logs at alarms'],
      ['AWS CloudTrail', 'records every API call', 'who did what, when, audit trail, API activity', 'itinatala ang bawat API call'],
      ['AWS Config', 'records configuration changes and checks rules', 'what changed, configuration history, compliance rules', 'itinatala ang pagbabago ng configuration'],
      ['AWS Health Dashboard', 'AWS events affecting your resources', 'AWS outage, scheduled maintenance affecting me', 'AWS events na tumatama sa resources mo']], 'Management at governance, part one.', '../reviewer/#hk-mgmt'),

    svc('Management and governance, part 2', 'Management and governance, part two.', [
      ['AWS Organizations', 'manages many accounts, with SCPs and one bill', 'multiple accounts, SCP, consolidated billing', 'namamahala ng maraming account'],
      ['AWS Control Tower', 'sets up a governed multi-account environment', 'landing zone, guardrails, new accounts quickly', 'nagse-setup ng pinamamahalaang multi-account environment'],
      ['AWS Service Catalog', 'lets staff launch only approved products', 'approved products, standardized, self-service', 'aprubadong produkto lang ang mailulunsad'],
      ['AWS License Manager', 'tracks software licenses', 'license tracking, license limits', 'sinusubaybayan ang software licenses'],
      ['Service Quotas', 'shows and raises resource limits', 'limits, quota increase', 'ipinapakita at itinataas ang limitasyon'],
      ['AWS Trusted Advisor', 'best-practice checks', 'recommendations: cost, security, fault tolerance, performance, limits', 'best-practice checks'],
      ['AWS Compute Optimizer', 'right-sizing recommendations for compute', 'right-size, over-provisioned instances', 'payo sa tamang laki ng compute'],
      ['AWS Well-Architected Tool', 'reviews a workload against the six pillars', 'workload review, pillars, high-risk issues', 'sinusuri ang workload ayon sa anim na haligi']], 'Management at governance, part two.', '../reviewer/#hk-mgmt'),

    svc('Migration and transfer', 'Migration and transfer.', [
      ['AWS Application Discovery Service', 'finds out what servers you have', 'discover, inventory on-premises servers, dependencies', 'inaalam kung anong servers ang meron ka'],
      ['Migration Evaluator', 'builds the business case', 'business case, TCO, projected cost', 'gumagawa ng business case'],
      ['AWS Application Migration Service', 'moves servers to AWS', 'rehost, lift and shift servers', 'naglilipat ng servers sa AWS'],
      ['AWS DMS', 'migrates databases with minimal downtime', 'database migration, continuous replication, minimal downtime', 'naglilipat ng databases, halos walang downtime'],
      ['AWS SCT', 'converts the database schema to a new engine', 'schema conversion, Oracle to PostgreSQL, heterogeneous', 'kino-convert ang schema sa bagong engine'],
      ['AWS Migration Hub', 'tracks the whole migration in one place', 'track migration progress, single place', 'sinusubaybayan ang buong migration']], 'Migration at transfer.', '../reviewer/#hk-migtools'),

    svc('Networking, part 1', 'Networking, part one.', [
      ['Amazon VPC', 'your own isolated network in AWS', 'isolated network, subnets, route tables', 'sarili mong hiwalay na network sa AWS'],
      ['Amazon Route 53', 'DNS, domain names and routing policies', 'DNS, domain, latency or failover routing, health check', 'DNS at domain names'],
      ['Amazon CloudFront', 'caches content at edge locations', 'CDN, cache, edge locations, global users', 'nag-iimbak ng kopya sa edge locations'],
      ['AWS Global Accelerator', 'a faster path over the AWS network with static IPs', 'static IP addresses, global network, TCP and UDP', 'mas mabilis na daan na may static IPs'],
      ['Amazon API Gateway', 'creates, publishes and secures APIs', 'API, REST, front door for Lambda', 'gumagawa at nagpoprotekta ng APIs']], 'Networking, part one.', '../reviewer/#hk-net'),

    svc('Networking, part 2', 'Networking, part two.', [
      ['AWS Direct Connect', 'a dedicated private line to AWS', 'dedicated, private, consistent performance, bypass internet', 'dedicated private line papuntang AWS'],
      ['AWS Site-to-Site VPN', 'an encrypted tunnel from an office to a VPC', 'encrypted, over the internet, quick setup, office', 'encrypted tunnel mula opisina papuntang VPC'],
      ['AWS Client VPN', 'encrypted access for individual users', 'remote employees, laptops, user VPN', 'encrypted access para sa bawat user'],
      ['AWS Transit Gateway', 'a hub connecting many VPCs and networks', 'hub, many VPCs, simplify connections', 'hub na nagkokonekta ng maraming VPC'],
      ['AWS PrivateLink', 'private access to services without the internet', 'private connectivity, VPC endpoint, no internet', 'pribadong access nang walang internet']], 'Networking, part two.', '../reviewer/#hk-connect'),

    svc('Security, part 1 · identity and keys', 'Security, part one: identity and keys.', [
      ['AWS IAM', 'users, groups, roles and policies', 'permissions, least privilege, role, policy', 'users, groups, roles at policies'],
      ['AWS IAM Identity Center', 'single sign-on for staff across accounts', 'workforce single sign-on, multiple accounts', 'single sign-on para sa staff'],
      ['Amazon Cognito', 'sign-up and sign-in for app customers', 'customer login, mobile app users, social login', 'sign-up at sign-in ng customers ng app'],
      ['AWS Directory Service', 'managed Microsoft Active Directory', 'Active Directory, Microsoft AD', 'managed Microsoft Active Directory'],
      ['AWS RAM', 'shares resources with other accounts', 'share subnets, share resources across accounts', 'nagbabahagi ng resources sa ibang account'],
      ['AWS Secrets Manager', 'stores and rotates secrets', 'rotate database credentials, API keys', 'nag-iimbak at nagpapalit ng secrets'],
      ['AWS KMS', 'creates and manages encryption keys', 'encryption keys, encrypt at rest, managed keys', 'gumagawa at namamahala ng encryption keys'],
      ['AWS CloudHSM', 'dedicated hardware for your own keys', 'dedicated HSM, single tenant, strict compliance', 'dedicated hardware para sa keys mo']], 'Security, part one: identity at keys.', '../reviewer/#hk-iam'),

    svc('Security, part 2 · protect and detect', 'Security, part two: protect and detect.', [
      ['AWS Certificate Manager', 'free SSL and TLS certificates', 'HTTPS, TLS certificate, encrypt in transit', 'libreng SSL at TLS certificates'],
      ['AWS WAF', 'blocks web attacks', 'SQL injection, cross-site scripting, block IPs or countries', 'humaharang ng web attacks'],
      ['AWS Shield', 'DDoS protection', 'DDoS, flood of traffic, Standard free, Advanced response team', 'proteksyon laban sa DDoS'],
      ['AWS Firewall Manager', 'central firewall rules across accounts', 'centrally manage WAF and security groups, organization', 'sentral na firewall rules'],
      ['Amazon GuardDuty', 'detects threats from logs and activity', 'threat detection, unusual API calls, compromised instance', 'nagde-detect ng banta mula sa logs'],
      ['Amazon Inspector', 'scans for software vulnerabilities', 'vulnerability scan, CVE, EC2 and container images', 'nag-i-scan ng vulnerabilities'],
      ['Amazon Macie', 'finds personal data in S3', 'PII, sensitive data, S3 buckets', 'hinahanap ang personal data sa S3'],
      ['Amazon Detective', 'investigates the root cause', 'investigate, root cause, security findings', 'iniimbestigahan ang ugat ng problema']], 'Security, part two: protect at detect.', '../reviewer/#hk-detect'),

    svc('Compliance and cost', 'Compliance, and cloud financial management.', [
      ['AWS Security Hub', 'collects security findings in one place', 'single view, aggregate findings, security posture', 'tinitipon ang security findings'],
      ['AWS Artifact', 'downloads AWS compliance reports and agreements', 'SOC report, PCI, ISO, compliance documents', 'nagda-download ng compliance reports ng AWS'],
      ['AWS Budgets', 'alerts when cost or usage passes a limit', 'alert, threshold, forecast, budget', 'nag-aalerto kapag lumampas sa limitasyon'],
      ['AWS Cost Explorer', 'charts and forecasts of spending', 'visualize past spend, trends, forecast', 'charts at forecast ng gastos'],
      ['AWS Cost and Usage Reports', 'the most detailed billing data', 'most granular, line items, hourly detail', 'pinakadetalyadong billing data'],
      ['AWS Marketplace', 'buys third-party software for AWS', 'third-party software, vendor products, ISV', 'bumibili ng third-party software']], 'Compliance, at cloud financial management.', '../reviewer/#hk-costtools'),

    svc('Storage', 'Storage: the warehouse.', [
      ['Amazon S3', 'object storage with eleven nines of durability', 'objects, unlimited, static website, durability', 'object storage na sobrang tibay'],
      ['Amazon S3 Glacier', 'low-cost archive storage classes', 'archive, long-term retention, rarely accessed', 'murang archive storage'],
      ['Amazon EBS', 'block storage for one EC2 instance', 'volume, boot disk, block storage, one instance', 'block storage para sa isang instance'],
      ['Amazon EFS', 'shared Linux file system across AZs', 'shared file system, NFS, many Linux instances', 'shared Linux file system'],
      ['Amazon FSx', 'managed Windows, NetApp and ZFS file systems', 'Windows file server, SMB, NetApp ONTAP', 'managed Windows, NetApp at ZFS file systems'],
      ['AWS Storage Gateway', 'connects on-premises apps to cloud storage', 'hybrid storage, on-premises to S3, tape backup', 'nagkokonekta ng on-premises apps sa cloud storage'],
      ['AWS Backup', 'central backups across services', 'centralized backup, backup policy, many services', 'sentral na backups'],
      ['AWS Elastic Disaster Recovery', 'replicates servers for fast recovery', 'disaster recovery, failover servers, low RPO', 'kinokopya ang servers para mabilis makabawi']], 'Storage: ang bodega.', '../reviewer/#hk-storage'),

    { v: { t: 'list', h: 'Twins and cousins: the one deciding word', r: [['Elasticity vs Agility', 'how MUCH (shrinks) · how FAST (days not months)'], ['Scalability vs Elasticity', 'CAN grow · grows AND shrinks automatically'], ['High availability vs Fault tolerance', 'little downtime · NO interruption'], ['CloudTrail vs CloudWatch vs Config', 'WHO did it · HOW it performs · WHAT changed'], ['GuardDuty vs Inspector vs Macie', 'threats · vulnerabilities · personal data'], ['Shield vs WAF', 'DDoS flood · SQL injection'], ['Security group vs NACL', 'instance, allow only · subnet, deny'], ['Artifact vs Audit Manager', 'AWS\'s reports · YOUR audit evidence']] }, l: [
      ['NAR', 'Now the twins and cousins, each with the one word that decides. Elasticity versus agility: how much, versus how fast. Scalability versus elasticity: can grow, versus grows and shrinks automatically.', 'Ngayon, ang mga kambal at pinsan, bawat isa may iisang salitang nagpapasya. Elasticity laban sa agility: gaano karami, laban sa gaano kabilis. Scalability laban sa elasticity: kayang lumaki, laban sa kusang lumalaki at lumiliit.'],
      ['NAR', 'High availability versus fault tolerance: a little downtime, versus no interruption. CloudTrail, CloudWatch and Config: who did it, how it performs, and what changed.', 'High availability laban sa fault tolerance: kaunting downtime, laban sa walang abala. CloudTrail, CloudWatch at Config: sino ang gumawa, paano tumatakbo, at ano ang nagbago.'],
      ['NAR', 'GuardDuty, Inspector and Macie: threats, vulnerabilities, and personal data. Shield versus WAF: a DDoS flood, versus SQL injection.', 'GuardDuty, Inspector at Macie: banta, vulnerabilities, at personal data. Shield laban sa WAF: DDoS flood, laban sa SQL injection.'],
      ['NAR', 'Security group versus network ACL: instance and allow only, versus subnet and deny. Artifact versus Audit Manager: AWS\'s own reports, versus evidence for your audit.', 'Security group laban sa network ACL: instance at allow lang, laban sa subnet at deny. Artifact laban sa Audit Manager: sariling reports ng AWS, laban sa ebidensya para sa audit mo.']] },

    { v: { t: 'list', h: 'More twins: the one deciding word', r: [['Cognito vs IAM Identity Center', 'CUSTOMERS · STAFF'], ['Budgets vs Cost Explorer', 'warn about the FUTURE · charts of the PAST'], ['Multi-AZ vs read replicas', 'availability · read performance'], ['CloudFront vs Global Accelerator', 'caches content · static IPs, no caching'], ['SQS vs SNS', 'queue, one worker pulls · push to many'], ['EBS vs EFS', 'one instance · shared by many'], ['Organizations vs Control Tower', 'manage accounts · set up governed accounts with guardrails'], ['Trusted Advisor vs Compute Optimizer', 'many best-practice checks · right-size compute only']] }, l: [
      ['NAR', 'More twins. Cognito versus IAM Identity Center: customers, versus staff. Budgets versus Cost Explorer: a warning about the future, versus charts of the past.', 'Iba pang kambal. Cognito laban sa IAM Identity Center: customers, laban sa staff. Budgets laban sa Cost Explorer: babala tungkol sa hinaharap, laban sa charts ng nakaraan.'],
      ['NAR', 'Multi-AZ versus read replicas: availability, versus read performance. CloudFront versus Global Accelerator: caching content, versus static IPs with no caching.', 'Multi-AZ laban sa read replicas: availability, laban sa read performance. CloudFront laban sa Global Accelerator: caching ng content, laban sa static IPs na walang caching.'],
      ['NAR', 'SQS versus SNS: a queue where one worker pulls, versus a push to many. EBS versus EFS: one instance, versus shared by many.', 'SQS laban sa SNS: pila kung saan isang worker ang kumukuha, laban sa pagpapadala sa marami. EBS laban sa EFS: isang instance, laban sa pinagsasaluhan ng marami.'],
      ['NAR', 'Organizations versus Control Tower: managing accounts, versus setting up governed accounts with guardrails. Trusted Advisor versus Compute Optimizer: many best-practice checks, versus right-sizing compute only.', 'Organizations laban sa Control Tower: pamamahala ng accounts, laban sa pag-setup ng pinamamahalaang accounts na may guardrails. Trusted Advisor laban sa Compute Optimizer: maraming best-practice checks, laban sa pagtatama ng laki ng compute lang.']] },

    { v: { t: 'big', e: '🎯', h: 'Part 3 · Practice the hunt', s: 'Rosa rewords; Migs finds the clue and names the trap' }, l: [
      ['NAR', 'Part three. Rosa asks questions in tricky new ways. Answer out loud, then listen for the clue Migs found and the trap he avoided.', 'Part three. Magtatanong si Rosa sa mga bagong mapanlinlang na paraan. Sumagot nang malakas, saka pakinggan ang clue na nahanap ni Migs at ang patibong na iniwasan niya.']] },

    Q('A company must reduce costs and must NOT manage any servers for occasional SQL reports on data in S3. Which service?', 'Amazon Athena', 'We must cut costs, and we must not manage any servers. We only run SQL reports on our S3 data now and then. Which service?', 'Kailangan nating magtipid, at hindi tayo dapat mamahala ng server. Paminsan-minsan lang tayong nagpapatakbo ng SQL reports sa S3 data natin. Aling serbisyo?', 'Amazon Athena. The clues are: must not manage servers, SQL, S3, and now and then. Redshift is the overkill trap: a whole data warehouse for occasional reports.', 'Amazon Athena. Ang mga clue: must not manage servers, SQL, S3, at paminsan-minsan. Ang Redshift ang patibong na sobra: buong data warehouse para sa paminsan-minsang reports.'),
    Q('"Which statement about moving to AWS is TRUE? A: It eliminates all IT costs. B: It trades fixed costs for variable costs."', 'B: trade fixed costs for variable costs', 'Which statement about moving to AWS is true? A: it eliminates all IT costs. B: it trades fixed costs for variable costs.', 'Aling pahayag tungkol sa paglipat sa AWS ang totoo? A: inaalis nito ang lahat ng IT costs. B: pinapalitan nito ang fixed costs ng variable costs.', 'B. Option A is the absolute trap: eliminates all. The cloud changes the shape of the cost; it does not remove it.', 'B. Ang option A ang patibong na absoluto: eliminates all. Binabago ng cloud ang hugis ng gastos; hindi nito inaalis.'),
    Q('Auditors need proof of which IAM user stopped a production instance last Tuesday. What should the company check?', 'AWS CloudTrail', 'Our auditors need proof of which IAM user stopped a production instance last Tuesday. What do we check?', 'Kailangan ng auditors natin ng patunay kung aling IAM user ang nagpahinto ng production instance noong Martes. Ano ang titingnan natin?', 'AWS CloudTrail. The clue is which user, and when. CloudWatch is the name twin: it shows that the instance stopped, but not who stopped it.', 'AWS CloudTrail. Ang clue ay aling user, at kailan. Ang CloudWatch ang kambal na pangalan: ipinapakita nitong huminto ang instance, pero hindi kung sino ang nagpahinto.'),
    Q('The database must stay available if an AZ fails AND reads must get faster. What do you need?', 'BOTH Multi-AZ and read replicas', 'The database must stay available if an Availability Zone fails, and our reads must get faster. What do we need?', 'Dapat manatiling available ang database kapag bumagsak ang isang Availability Zone, at dapat bumilis ang pagbasa. Ano ang kailangan natin?', 'Both: Multi-AZ for the failure, and read replicas for the speed. Any option with only one of them is the half-fix trap.', 'Pareho: Multi-AZ para sa pagbagsak, at read replicas para sa bilis. Ang opsyon na isa lang ang meron ay ang patibong na kalahating lunas.'),
    Q('A firm wants the LEAST operational overhead to run a containerized app. Options: ECS on EC2, Fargate, EC2 with Docker, Lightsail. Which?', 'AWS Fargate', 'We want the least operational overhead to run our containerized app. ECS on EC2, Fargate, EC2 with Docker, or Lightsail?', 'Gusto namin ang pinakamagaang operational overhead para patakbuhin ang containerized app namin. ECS on EC2, Fargate, EC2 with Docker, o Lightsail?', 'AWS Fargate. Least overhead means serverless: no instances to patch or scale. ECS on EC2 works too, but it is the overkill trap: more servers to manage.', 'AWS Fargate. Ang least overhead ay serverless: walang instance na ipa-patch o palalakihin. Gumagana rin ang ECS on EC2, pero ito ang patibong na sobra: mas maraming server na aasikasuhin.'),
    Q('A security team wants a single place to see findings from GuardDuty, Inspector and Macie. Which service?', 'AWS Security Hub', 'The security team wants one place to see the findings from GuardDuty, Inspector and Macie. Which service?', 'Gusto ng security team ng iisang lugar para makita ang findings mula sa GuardDuty, Inspector at Macie. Aling serbisyo?', 'AWS Security Hub: it collects. Amazon Detective is the wrong cousin: it investigates one finding, it does not collect them all.', 'AWS Security Hub: nangangalap ito. Ang Amazon Detective ang maling pinsan: iniimbestigahan nito ang isang finding, hindi tinitipon ang lahat.'),
    Q('A company wants to know which instances are larger than they need to be. Which service gives right-sizing recommendations?', 'AWS Compute Optimizer', 'We want to know which of our instances are bigger than they need to be. Which service gives right-sizing recommendations?', 'Gusto naming malaman kung aling instances ang mas malaki kaysa kailangan. Aling serbisyo ang nagbibigay ng right-sizing recommendations?', 'AWS Compute Optimizer. Clue: right-size compute. Trusted Advisor also flags idle instances, but Compute Optimizer is the one built for sizing recommendations.', 'AWS Compute Optimizer. Clue: right-size compute. Nagpa-flag din ng idle instances ang Trusted Advisor, pero ang Compute Optimizer ang ginawa para sa sizing recommendations.'),
    Q('Encrypt data in transit between customers\' browsers and the website. Which service provides the certificate?', 'AWS Certificate Manager (ACM)', 'We must encrypt data in transit between our customers\' browsers and the website. Which service gives us the certificate?', 'Dapat naming i-encrypt ang data in transit sa pagitan ng browser ng customers at ng website. Aling serbisyo ang magbibigay ng certificate?', 'AWS Certificate Manager. In transit means HTTPS and TLS. AWS KMS is the wrong cousin: it is for keys that encrypt data at rest.', 'AWS Certificate Manager. Ang in transit ay HTTPS at TLS. Ang AWS KMS ang maling pinsan: para ito sa keys na nag-e-encrypt ng data at rest.'),

    { v: { t: 'list', h: 'Your 5-step hunt for every question', r: [['1', 'Read the ask line first'], ['2', 'Underline the goal and every must'], ['3', 'Cross out options that break a must, or use absolute words'], ['4', 'Between the last two: which covers EVERY need with the qualifier?'], ['5', 'Name the trap you avoided; if unsure, flag and move on']] }, l: [
      ['NAR', 'Here is your hunt for every question. One: read the ask line first. Two: underline the goal and every must.', 'Ito ang paghahanap mo sa bawat tanong. Isa: basahin muna ang linya ng tanong. Dalawa: salungguhitan ang layunin at bawat dapat.'],
      ['NAR', 'Three: cross out options that break a must, or that use absolute words. Four: between the last two, choose the one that covers every need and matches the qualifier.', 'Tatlo: ekisan ang mga opsyon na lumalabag sa dapat, o gumagamit ng absolutong salita. Apat: sa huling dalawa, piliin ang sumasaklaw sa lahat ng pangangailangan at tugma sa qualifier.'],
      ['NAR', 'Five: name the trap you avoided. If you are still unsure, flag it and move on. Never leave a blank.', 'Lima: pangalanan ang patibong na iniwasan mo. Kung hindi ka pa rin sigurado, i-flag at magpatuloy. Huwag mag-iwan ng blangko.'],
      ['ROSA', 'Like choosing the right pasalubong: first ask who it is for, then cross out what they cannot eat, then pick the one that travels best.', 'Parang pagpili ng tamang pasalubong: alamin muna kung para kanino, ekisan ang hindi nila puwedeng kainin, saka piliin ang pinakatatagal sa biyahe.']] },

    { v: { t: 'big', e: '🏆', h: 'The words change. The clue does not.', s: 'Good luck on December 15!' }, l: [
      ['MIGS', 'Thank you, Tita. Now I am not afraid of new wording. I look for the need, the must, and the trap.', 'Salamat, Tita. Hindi na ako takot sa bagong pananalita. Hinahanap ko ang pangangailangan, ang dapat, at ang patibong.'],
      ['NAR', 'The words change. The clue does not. Take the forty-question clue check below the video. Good luck on your exam.', 'Nagbabago ang mga salita. Hindi ang clue. Sagutin ang apatnapung tanong na clue check sa ibaba ng video. Good luck sa exam mo.']] }
  ];

  window.EPISODES = window.EPISODES || [];
  window.EPISODES.push({
    id: 'ep8', n: 8, dom: 'all', title: ['Hanapin ang Clue', 'Find the Clue'], sub: 'Bonus · all 111 services, clue words and distractor traps',
    scenes: S,
    quiz: [
      { q: 'A retailer\'s traffic triples every weekend, and its fleet must grow for the weekend and shrink on Monday without anyone acting. Which concept?', o: ['Elasticity', 'Agility', 'Fault tolerance', 'Durability'], a: 0, why: 'Capacity follows demand, both ways, automatically → elasticity.' },
      { q: 'A team can now launch a test environment in minutes instead of waiting weeks. Which cloud benefit is this?', o: ['Increase speed and agility', 'Elasticity', 'Economies of scale', 'High availability'], a: 0, why: 'The story is about speed of doing something new → agility.' },
      { q: 'Which statement about the AWS Cloud is TRUE?', o: ['It trades upfront capital expense for variable expense', 'It eliminates all infrastructure costs', 'It guarantees 100% uptime for every service', 'It removes all customer security responsibility'], a: 0, why: 'Absolute words (eliminates all, guarantees, removes all) are the trap.' },
      { q: 'A company wants to run occasional SQL queries on log files in S3 with no servers and the lowest cost. Which service?', o: ['Amazon Athena', 'Amazon Redshift', 'Amazon EMR', 'Amazon RDS'], a: 0, why: 'Redshift and EMR work but are the overkill trap for occasional queries.' },
      { q: 'Which service shows WHO changed a security group, and WHEN?', o: ['AWS CloudTrail', 'Amazon CloudWatch', 'AWS Trusted Advisor', 'Amazon Inspector'], a: 0, why: 'Who + when → CloudTrail. CloudWatch is the name twin.' },
      { q: 'A company needs to see how a resource was configured last month and whether it met internal rules. Which service?', o: ['AWS Config', 'AWS CloudTrail', 'AWS Artifact', 'AWS Health Dashboard'], a: 0, why: 'Configuration history + rules → Config.' },
      { q: 'A database must survive an Availability Zone failure AND serve more read traffic. Which combination?', o: ['Multi-AZ deployment and read replicas', 'Read replicas only', 'Multi-AZ deployment only', 'A larger instance only'], a: 0, why: 'Two needs; options with one fix are the half-fix trap.' },
      { q: 'With the LEAST operational overhead, how should a company run containers?', o: ['AWS Fargate', 'Amazon ECS on self-managed EC2 instances', 'Docker installed on Amazon EC2', 'Amazon Lightsail with Docker'], a: 0, why: 'Least overhead → serverless containers.' },
      { q: 'Which service collects security findings from many AWS services into one view?', o: ['AWS Security Hub', 'Amazon Detective', 'Amazon GuardDuty', 'AWS Config'], a: 0, why: 'Collects → Security Hub. Detective investigates.' },
      { q: 'Which service provides certificates to encrypt traffic between browsers and a website?', o: ['AWS Certificate Manager', 'AWS KMS', 'AWS CloudHSM', 'AWS Secrets Manager'], a: 0, why: 'In transit, HTTPS → ACM. KMS is the cousin for keys at rest.' },
      { q: 'Customers of a mobile game must sign up and sign in, including with social logins. Which service?', o: ['Amazon Cognito', 'AWS IAM Identity Center', 'AWS IAM', 'AWS Directory Service'], a: 0, why: 'Customers → Cognito. Staff → Identity Center.' },
      { q: 'An administrator wants an email when monthly spend is FORECAST to exceed $500. Which service?', o: ['AWS Budgets', 'AWS Cost Explorer', 'AWS Cost and Usage Reports', 'AWS Pricing Calculator'], a: 0, why: 'Future + alert → Budgets.' },
      { q: 'Which service gives the most granular, line-item billing data?', o: ['AWS Cost and Usage Reports', 'AWS Cost Explorer', 'AWS Budgets', 'AWS Trusted Advisor'], a: 0, why: 'Most granular → Cost and Usage Reports.' },
      { q: 'Which service detects threats such as unusual API calls from a malicious IP address?', o: ['Amazon GuardDuty', 'Amazon Inspector', 'Amazon Macie', 'AWS Shield'], a: 0, why: 'Threat detection from activity → GuardDuty.' },
      { q: 'Which service scans container images and EC2 instances for known vulnerabilities (CVEs)?', o: ['Amazon Inspector', 'Amazon GuardDuty', 'AWS Security Hub', 'Amazon Detective'], a: 0, why: 'Vulnerability scanning → Inspector.' },
      { q: 'Which service discovers personally identifiable information stored in S3 buckets?', o: ['Amazon Macie', 'Amazon Inspector', 'AWS Config', 'AWS Artifact'], a: 0, why: 'PII in S3 → Macie.' },
      { q: 'Which service blocks SQL injection attempts against a web application?', o: ['AWS WAF', 'AWS Shield Standard', 'Network ACLs', 'Amazon GuardDuty'], a: 0, why: 'Web attacks → WAF. Shield = DDoS.' },
      { q: 'A company needs a hub to connect 40 VPCs and two on-premises networks. Which service?', o: ['AWS Transit Gateway', 'VPC peering', 'AWS PrivateLink', 'Amazon Route 53'], a: 0, why: 'Many networks through one hub → Transit Gateway.' },
      { q: 'Remote employees need encrypted access to a VPC from their own laptops. Which service?', o: ['AWS Client VPN', 'AWS Site-to-Site VPN', 'AWS Direct Connect', 'AWS Transit Gateway'], a: 0, why: 'Individual users → Client VPN.' },
      { q: 'A global gaming app using UDP needs static IP addresses and better performance over the AWS network. Which service?', o: ['AWS Global Accelerator', 'Amazon CloudFront', 'Amazon Route 53', 'Elastic Load Balancing'], a: 0, why: 'Static IPs + UDP + global network → Global Accelerator.' },
      { q: 'Which service creates, publishes and secures APIs that invoke AWS Lambda functions?', o: ['Amazon API Gateway', 'AWS Step Functions', 'Amazon EventBridge', 'Amazon SQS'], a: 0, why: 'Front door for APIs → API Gateway.' },
      { q: 'Which service coordinates a multi-step order process with retries if a step fails?', o: ['AWS Step Functions', 'Amazon SQS', 'Amazon SNS', 'AWS Batch'], a: 0, why: 'Orchestrate steps → Step Functions.' },
      { q: 'One order event must notify email subscribers, an SMS list and three applications at once. Which service?', o: ['Amazon SNS', 'Amazon SQS', 'Amazon SES', 'Amazon Connect'], a: 0, why: 'Push to many (fan-out) → SNS.' },
      { q: 'Two application tiers must be decoupled so that messages wait if the back end is busy. Which service?', o: ['Amazon SQS', 'Amazon SNS', 'Amazon EventBridge', 'AWS Step Functions'], a: 0, why: 'Queue and buffer → SQS.' },
      { q: 'Which service extracts text and tables from scanned invoices?', o: ['Amazon Textract', 'Amazon Rekognition', 'Amazon Comprehend', 'Amazon Transcribe'], a: 0, why: 'Documents → Textract.' },
      { q: 'Which service identifies whether product reviews are positive or negative?', o: ['Amazon Comprehend', 'Amazon Lex', 'Amazon Translate', 'Amazon Rekognition'], a: 0, why: 'Sentiment → Comprehend.' },
      { q: 'Which service creates subtitles from recorded video speech?', o: ['Amazon Transcribe', 'Amazon Polly', 'Amazon Translate', 'Amazon Textract'], a: 0, why: 'Speech → text = Transcribe.' },
      { q: 'Data scientists want a managed service to build, train and deploy custom models. Which service?', o: ['Amazon SageMaker AI', 'Amazon Q', 'Amazon Comprehend', 'AWS Glue'], a: 0, why: 'Build your own model → SageMaker AI.' },
      { q: 'Which service prepares and transforms data for analytics and keeps a data catalog?', o: ['AWS Glue', 'Amazon Kinesis', 'Amazon Quick', 'Amazon Athena'], a: 0, why: 'ETL + catalog → Glue.' },
      { q: 'Which service ingests website clickstream data in real time?', o: ['Amazon Kinesis', 'AWS Glue', 'Amazon Redshift', 'AWS Batch'], a: 0, why: 'Real-time streaming → Kinesis.' },
      { q: 'Which database is best for a recommendation engine based on relationships between customers and products?', o: ['Amazon Neptune', 'Amazon DynamoDB', 'Amazon RDS', 'Amazon ElastiCache'], a: 0, why: 'Relationships → graph → Neptune.' },
      { q: 'Which service reduces database load by caching frequently read data in memory?', o: ['Amazon ElastiCache', 'Amazon DynamoDB', 'Amazon CloudFront', 'Amazon EBS'], a: 0, why: 'In-memory cache in front of a DB → ElastiCache. CloudFront caches web content.' },
      { q: 'Which storage is shared by many Linux EC2 instances at the same time across AZs?', o: ['Amazon EFS', 'Amazon EBS', 'Instance store', 'Amazon S3 Glacier'], a: 0, why: 'Shared by many → EFS. One instance → EBS.' },
      { q: 'An on-premises application must store backups in AWS while still using local storage protocols. Which service?', o: ['AWS Storage Gateway', 'AWS Backup', 'Amazon EFS', 'AWS Elastic Disaster Recovery'], a: 0, why: 'Hybrid bridge from on-premises → Storage Gateway.' },
      { q: 'A company must convert an Oracle database schema to PostgreSQL during migration. Which tool?', o: ['AWS Schema Conversion Tool (AWS SCT)', 'AWS Application Migration Service', 'Migration Evaluator', 'AWS Migration Hub'], a: 0, why: 'Change of engine → SCT (with DMS to move the data).' },
      { q: 'Which service gives a central place to set up new governed accounts with guardrails quickly?', o: ['AWS Control Tower', 'AWS Service Catalog', 'AWS License Manager', 'AWS Config'], a: 0, why: 'Landing zone + guardrails → Control Tower.' },
      { q: 'Employees must only launch pre-approved, standardized infrastructure products. Which service?', o: ['AWS Service Catalog', 'AWS Marketplace', 'AWS Control Tower', 'AWS CloudFormation'], a: 0, why: 'Approved catalog → Service Catalog.' },
      { q: 'Which service shows scheduled AWS maintenance that will affect the company\'s EC2 instances?', o: ['AWS Health Dashboard', 'Amazon CloudWatch', 'AWS Trusted Advisor', 'AWS Config'], a: 0, why: 'AWS events affecting YOU → Health Dashboard.' },
      { q: 'A company needs to raise the maximum number of EC2 instances it can run in a Region. Where?', o: ['Service Quotas', 'AWS Budgets', 'AWS Organizations', 'AWS License Manager'], a: 0, why: 'Limits → Service Quotas.' },
      { q: 'A question asks how to "track who deleted a file". Which option is the "wrong question" trap?', o: ['Enable encryption on the bucket', 'Review AWS CloudTrail logs', 'Check CloudTrail data events for S3', 'Look up the DeleteObject event'], a: 0, why: 'Encryption is a good idea that answers a question nobody asked.' }
    ]
  });
})();
