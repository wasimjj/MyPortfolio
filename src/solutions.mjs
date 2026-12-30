// What we can build. Solutions are capabilities, not client projects: every page says so, and "shown" names what can be seen today.
export const SOLUTIONS = [
  {
    id: 'ai-teams', art: 'team', area: 'AI and automation', title: 'AI teams and workflow orchestration', about: 'AI Agents & Intelligent Automation',
    short: 'Specialised AI agents take requests from your people, work across your systems and stop where a person has to decide.',
    points: ['Requests in plain language, from chat, email or an app', 'Several agents with separate roles and rights', 'Start, pause, resume and follow every task'],
    stack: ['AI agents', 'Python', 'n8n', 'PostgreSQL', 'MCP'],
    lead: 'Your team writes what it needs. Specialised AI agents plan the work, use your business systems and report back, under rules that you set.',
    problem: 'Much of a working day goes into passing work along: copying a request into another tool, asking for the status, reminding someone, updating a list. A single chatbot does not solve this, because it can talk about the work but cannot do it.',
    build: 'An orchestration layer between your people and your systems. It understands a request, turns it into tasks, gives each task to the right agent and tracks it to the end. Slack is one possible entrance. Microsoft Teams, email, a web app or your own software can be others.',
    layers: [['People', ['Slack', 'Microsoft Teams', 'Email', 'Web or mobile app']], ['Orchestration', ['Understand the request', 'Plan and assign tasks', 'Task queue and state', 'Rules and approvals']], ['Specialised agents', ['Support', 'Finance', 'Operations', 'Development']], ['Connected systems', ['CRM and ERP', 'Databases', 'Project boards', 'Git and developer tools']], ['Foundation', ['Access rights', 'Activity log', 'Cost limits', 'Monitoring']]],
    decisions: [['Every task has a saved state', 'It can wait for a person, continue after a restart or be paused with a sentence.'], ['Rights belong to the agent, not to the prompt', 'An agent only receives the tools for its role, so it cannot do what it was never given.'], ['Fixed checks before human checks', 'Tests and business rules remove the obvious errors. People decide the rest.']],
    can: ['Turn a message into tasks with an owner, a status and a deadline', 'Let agents hand work to each other under defined rules', 'Change running work in plain language: pause, resume, cancel, reprioritise', 'Ask for approval before anything that costs money or cannot be undone', 'Keep a complete log of who asked, what was done and who approved'],
    value: ['Less time spent moving information between tools', 'Clear status without asking around', 'Routine work continues outside office hours', 'People keep control of important decisions'],
    fits: [['Agencies and software teams', 'Turn client messages into tickets, prepare changes and keep the project board current.'], ['Wholesale and logistics', 'Follow late orders, prepare customer updates and pause imports when data looks wrong.'], ['Finance and administration', 'Collect documents, compare them with orders and prepare entries for approval.']],
    shown: { text: 'We run a system like this for our own work. Requests arrive in Slack, agents work in isolated copies, automated checks test the result and a person approves it. It is an internal system on one machine, not a client installation.', img: ['ai-team.jpg', 1400, 653, 'Slack request, project card and approval from one real task in our own workspace'], links: [['CRM agents with restricted tools', 'work/crm-agents.html']] },
  },
  {
    id: 'knowledge-support', art: 'knowledge', area: 'AI and automation', title: 'Customer support and private knowledge assistants', about: 'AI Voice & Conversational Systems',
    short: 'Assistants that answer from your own content, show the source and hand over when they are not sure.',
    points: ['Answers with a visible source', 'Private or local AI models where needed', 'Handover to a person with the full history'],
    stack: ['RAG', 'LLMs', 'Node.js', 'Python', 'PostgreSQL'],
    lead: 'One assistant for your customers, one for your team, both answering from content you approve.',
    problem: 'The answer usually exists: in a manual, a contract, an old ticket or a colleague’s head. Customers wait for it and employees search for it. A general chatbot does not know your business, and it can sound certain while being wrong.',
    build: 'An assistant connected to your documents, help pages and business data. It searches by meaning and by exact words, respects access rights, names its source and says when it has no reliable answer.',
    flow: [['Sources', 'Documents, tickets, product data'], ['Index', 'Cleaned, split and access-tagged'], ['Search', 'By meaning and exact words'], ['Answer', 'Written only from the passages found'], ['Reply', 'With source and next step']], branch: [3, 'No reliable source', 'A person continues, with the conversation attached'],
    layers: [['Channels', ['Website chat', 'Internal search', 'Slack or Teams', 'Voice']], ['Assistant', ['Question understanding', 'Search and ranking', 'Answer generation', 'Source check']], ['Knowledge', ['Document import', 'Vector and text index', 'Access rights', 'Content versions']], ['Business systems', ['Help desk', 'CRM', 'Order status', 'Calendar']], ['Operation', ['Test questions', 'Quality report', 'Cost limits', 'Cloud or local models']]],
    decisions: [['Search before writing', 'The model only sees passages the user may read, so rights are enforced outside the prompt.'], ['Numbers are checked', 'Prices and dates in an answer must appear in the source, or the answer is blocked.'], ['Quality is measured', 'A fixed set of real questions runs before every change, so an improvement is visible and a step back is caught.']],
    can: ['Answer customers on the website and employees internally', 'Look up live data such as an order or an appointment', 'Work with a model on your own servers when data must stay inside', 'Collect unanswered questions, so you know which content is missing', 'Suggest replies to support staff'],
    value: ['Common questions get an answer at any hour', 'Support staff have more time for difficult cases', 'New employees find information without interrupting others', 'Sensitive documents can stay on your own infrastructure'],
    fits: [['Online shops', 'Delivery, returns and product advice, connected to order data.'], ['Professional services', 'Search contracts, policies and past projects by question.'], ['Industry and technical service', 'Find the right step in manuals while standing at the machine.']],
    shown: { text: 'Our website assistant works today with sample company content. It names its source, blocks unsupported numbers and hands over to a contact form.', links: [['Website assistant', 'work/support.html'], ['Document search prototype', 'work/knowledge.html'], ['Voice prototype', 'work/voice.html']] },
  },
  {
    id: 'document-processing', art: 'documents', area: 'AI and automation', title: 'Document processing and back-office automation', about: 'AI Agents & Intelligent Automation',
    short: 'Invoices, orders and forms become checked records in your systems, with people reviewing only the exceptions.',
    points: ['Reads emails, forms and documents', 'Business rules check every value', 'Exceptions wait in a review screen'],
    stack: ['LLMs', 'OCR', 'Node.js', 'FastAPI', 'SQL'],
    lead: 'Documents go in, checked records come out, and doubtful cases reach a person with the reason.',
    problem: 'Invoices, orders and applications arrive in every format. Someone reads them, types them into a system and hopes nothing was missed. The mistakes appear later, when they are expensive to correct.',
    build: 'A processing line from the inbox to your business system. AI reads the document, rules check it against your data, and a review screen shows only what needs attention.',
    flow: [['Intake', 'Email, upload, scan or API'], ['Read', 'Type and fields recognised'], ['Validate', 'Sums, duplicates, master data'], ['Review', 'Only the exceptions'], ['Post', 'Record created, document archived']], branch: [2, 'A value does not match', 'Shown to a person, with the reason'],
    layers: [['Intake', ['Mailbox', 'Upload portal', 'Scanner', 'Partner API']], ['Recognition', ['Document type', 'Text recognition', 'Field extraction', 'Confidence']], ['Business rules', ['Totals and tax', 'Duplicates', 'Supplier and order match', 'Approval limits']], ['Workspace', ['Review screen', 'Comments', 'Approval', 'Search']], ['Handover', ['Accounting or ERP', 'Document archive', 'Audit log', 'Reports']]],
    decisions: [['AI reads, rules decide', 'A sum is right or wrong. That is calculated and never left to a model.'], ['Each step can be repeated safely', 'If the accounting system is offline, the document waits and is not posted twice.'], ['Corrections are kept', 'They show which document types need better rules.']],
    can: ['Sort incoming documents by type and urgency', 'Extract header data and line items', 'Compare invoices with orders and delivery notes', 'Send approvals to the right person based on amount', 'Create follow-up tasks for missing information'],
    value: ['Less manual typing', 'Errors are found before posting', 'Every decision can be traced later', 'More documents do not automatically mean more administration'],
    fits: [['Accounting and purchasing', 'Supplier invoices, credit notes and order confirmations.'], ['Insurance and applications', 'Check that a file is complete before a specialist opens it.'], ['Logistics', 'Delivery notes, customs papers and transport orders.']],
    shown: { text: 'Back Office is our own working demo with sample data. It turns messages, invoices and leads into records and flags wrong totals. It reads text today. Scans and PDF files would be added for a real installation.', links: [['Back Office', 'work/back-office.html'], ['Email to record prototype', 'work/workflow.html']] },
  },
  {
    id: 'business-platforms', art: 'platform', area: 'Software platforms', title: 'Custom CRM, SaaS and business platforms', about: 'SaaS & Backend Engineering',
    short: 'Complete web and mobile applications with accounts, roles, APIs and AI features where they help.',
    points: ['Web app, mobile app and admin panel', 'Roles, permissions and separate customer data', 'APIs that connect the tools you keep'],
    stack: ['FastAPI', 'Node.js', '.NET', 'React', 'PostgreSQL'],
    lead: 'The system your business actually needs: from data model and API to the screens people use every day.',
    problem: 'Standard software fits until the business becomes special. Then come spreadsheets beside the system, double entry and features that are paid for but never used. Replacing everything at once is just as risky.',
    build: 'A platform around your process: customers, orders, projects, bookings or subscriptions. It can be an internal tool, a customer portal or a SaaS product you sell. Existing systems stay connected through APIs.',
    flow: [['Apps', 'Web, mobile and admin'], ['API', 'Sign-in, rights and limits'], ['Services', 'Your business rules'], ['Data', 'Database, cache and files'], ['Integrations', 'Payments, email, ERP, AI']], branch: [4, 'A partner system is down', 'The work is queued and tried again'],
    layers: [['Applications', ['Web app', 'Mobile app', 'Admin panel', 'Partner portal']], ['API layer', ['REST API', 'Live updates', 'Sign-in and roles', 'Usage limits']], ['Business services', ['Customers and sales', 'Orders and billing', 'Workflow', 'AI features']], ['Data', ['Relational database', 'Cache and queues', 'File storage', 'Backups']], ['Delivery', ['Containers', 'Automated tests', 'Staged releases', 'Monitoring']]],
    decisions: [['Start as one well-divided application', 'It is faster to build and easier to run. Services are separated when load or team size requires it.'], ['Customer data is separated by design', 'Every query is limited to one company, and tests check that border.'], ['The API comes first', 'Web, mobile and partners use the same rules, so logic is not written three times.']],
    can: ['Model your own process instead of a generic one', 'Move data from spreadsheets or an old system', 'Add AI functions such as drafting, scoring or search inside the product', 'Support subscriptions, plans and usage limits', 'Connect payment, email, calendar and accounting services'],
    value: ['One place for work that is spread over several tools', 'No licence for features nobody uses', 'You receive the source code and the documentation', 'A base that can grow feature by feature'],
    fits: [['Startups', 'A first version with the one feature that matters, on a base that can grow.'], ['Service companies', 'Customers, appointments, jobs and invoices in one system.'], ['Established companies', 'A modern portal in front of an existing system.']],
    shown: { text: 'LingoLingo shows a full product: Android app, API, accounts, database, cache and an AI tutor with a backup provider. The CRM agents and Back Office show business data with strict rights.', links: [['LingoLingo', 'projects.html#lingolingo'], ['CRM agents', 'work/crm-agents.html'], ['Back Office', 'work/back-office.html']] },
  },
  {
    id: 'data-commerce', art: 'data', area: 'Data', title: 'Data, analytics and commerce intelligence', about: 'Data Engineering & Analytics',
    short: 'Data from every tool is collected, checked and turned into reports, alerts and recommendations.',
    points: ['Scheduled imports from shops, files and APIs', 'One agreed version of each figure', 'Alerts and suggestions, not only charts'],
    stack: ['Python', 'SQL', 'PostgreSQL', 'ETL', 'Dashboards'],
    lead: 'From scattered figures to a dependable base for reports, alerts, search and recommendations.',
    problem: 'The shop, the marketplace, the warehouse and accounting each tell a different story. Reports are copied together by hand, and by the time a problem is visible, the week is over.',
    build: 'A data platform that collects from your tools, checks every row and keeps one agreed version. On top of it come dashboards, automatic alerts and AI that explains changes or prepares actions.',
    flow: [['Collect', 'Shops, files, databases, APIs'], ['Check', 'Duplicates, gaps, wrong values'], ['Model', 'Shared definitions for each figure'], ['Analyse', 'Reports, forecasts, comparisons'], ['Act', 'Alert, suggestion or task']], branch: [1, 'A row fails a check', 'Kept aside and listed with the reason'],
    layers: [['Sources', ['Online shop', 'Marketplaces', 'ERP and accounting', 'Files']], ['Pipeline', ['Scheduled imports', 'Validation', 'Transformation', 'Error handling']], ['Data store', ['Raw data', 'Agreed figures', 'History', 'Access rights']], ['Intelligence', ['Forecasts', 'Product search', 'Recommendations', 'Questions in plain language']], ['Output', ['Dashboards', 'Reports', 'Alerts', 'API for other tools']]],
    decisions: [['Raw data is never overwritten', 'When a rule changes, every figure can be calculated again.'], ['Bad rows are visible', 'They are listed with a reason and do not disappear quietly.'], ['AI explains, SQL calculates', 'Figures come from tested queries. The model only puts them into words.']],
    can: ['Combine sales from several channels without counting twice', 'Watch stock, prices and margins and report unusual changes', 'Write or improve product descriptions for a person to approve', 'Suggest related products or better search results', 'Answer questions such as “Which orders are late this week?”'],
    value: ['Decisions start from the same figures', 'Problems are noticed earlier', 'No weekly copy and paste', 'A clean base for later AI projects'],
    fits: [['E-commerce', 'Margins, stock, product content and customer questions across channels.'], ['Retail and wholesale', 'Sales by location, reorder suggestions and supplier comparison.'], ['SaaS companies', 'Usage, subscriptions and support in one view.']],
    shown: { text: 'Our browser prototype checks an order file, explains each rejected row and reports the totals. You can try it with your own CSV file, which stays on your device.', links: [['Data check prototype', 'work/data.html']] },
  },
  {
    id: 'real-time', art: 'net', area: 'Real-time software', title: 'Real-time, multiplayer and interactive systems', about: 'SaaS & Backend Engineering',
    short: 'Many people connected at once: live collaboration, communication, simulation, 3D and games.',
    points: ['Live updates between many users', 'Reconnection without losing the session', '3D, simulation and game technology'],
    stack: ['C++', 'C#', 'Unreal Engine', 'Unity', 'WebSockets'],
    lead: 'Software where everybody sees the same thing at the same moment, even on a bad connection.',
    problem: 'Live software fails in ways other software does not. Messages arrive late or twice, connections drop, and two people change the same thing. Users notice every one of these moments.',
    build: 'Shared workspaces, live dashboards, training sessions, simulations and multiplayer products. The server holds the truth, clients stay smooth, and a lost connection returns to the same place.',
    flow: [['Clients', 'Web, mobile, desktop or 3D'], ['Gateway', 'Sign-in and connection'], ['Session server', 'Holds the shared state'], ['Message bus', 'Links servers and events'], ['Storage', 'History and progress']], branch: [1, 'The connection drops', 'Rejoins the same session and catches up'],
    layers: [['Clients', ['Browser', 'Mobile app', 'Unity or Unreal', 'Desktop']], ['Connection', ['WebSockets', 'SignalR', 'UDP game networking', 'Reconnection']], ['Live services', ['Rooms and matchmaking', 'Shared state', 'Presence', 'Chat and events']], ['Data', ['Profiles', 'History', 'Leaderboards', 'Analytics']], ['Hosting', ['Dedicated servers', 'Scaling by session', 'Several regions', 'Monitoring']]],
    decisions: [['The server decides', 'Clients may predict, but only the server confirms. That prevents conflicts and cheating.'], ['Send differences, not everything', 'Small updates keep slow connections usable.'], ['Test with bad networks', 'Delay and lost messages are part of development and not a surprise after launch.']],
    can: ['Edit, play or present together in one session', 'Stream device or sensor values to a dashboard', 'Build training simulations and 3D product views', 'Run events with live questions and scores', 'Keep a session alive when servers or connections change'],
    value: ['Teams and customers can work together at a distance', 'Fewer support cases caused by lost connections', 'One codebase can serve several platforms', 'Complex products can be explained in 3D'],
    fits: [['Training and education', 'Live classes, simulations and shared exercises.'], ['Sport, events and entertainment', 'Multiplayer products, live scores and audience participation.'], ['Industry', 'Live machine data and 3D views for planning or service.']],
    shown: { text: 'This is our longest experience: 12+ years, including MyWhoosh and StrayShot as part of studio teams, plus our own mobile games. The delay simulation on this site is our own code.', links: [['Multiplayer experience and demo', 'work/multiplayer.html'], ['Quizoot live quiz', 'projects.html#quizoot']] },
  },
];

// Every kind of system we offer, and the page that explains it.
export const RANGE = [
  ['Business automation platforms', 'Connect tools and move routine work forward by rule.', 'ai-teams'],
  ['AI agent teams', 'Specialised agents for operational workflows.', 'ai-teams'],
  ['AI customer support', 'Answers, order status and handover to your team.', 'knowledge-support'],
  ['Private AI assistants', 'Company knowledge, on your own servers if needed.', 'knowledge-support'],
  ['Intelligent search', 'Find by meaning, with access rights respected.', 'knowledge-support'],
  ['Document processing', 'From invoice, form or email to a checked record.', 'document-processing'],
  ['CRM and business management', 'Customers, jobs and billing around your process.', 'business-platforms'],
  ['Custom SaaS platforms', 'Accounts, plans, admin tools and an API.', 'business-platforms'],
  ['Web and mobile applications', 'With AI functions inside the product.', 'business-platforms'],
  ['Backend and API platforms', 'The dependable part behind your apps and partners.', 'business-platforms'],
  ['Analytics and reporting', 'Checked data, dashboards and automatic reports.', 'data-commerce'],
  ['E-commerce intelligence', 'Stock, margins, content and recommendations.', 'data-commerce'],
  ['Real-time collaboration', 'Live sessions, shared state and communication.', 'real-time'],
];

const PROOF = { lingo: 'projects.html#lingolingo', quiz: 'projects.html#quizoot', studio: 'work/multiplayer.html', crm: 'work/crm-agents.html', office: 'work/back-office.html', support: 'work/support.html', team: 'solutions/ai-teams.html#shown', data: 'work/data.html' };
const NAMES = { lingo: 'LingoLingo', quiz: 'Quizoot', studio: 'games and multiplayer work', crm: 'CRM agents', office: 'Back Office', support: 'website assistant', team: 'our AI team system', data: 'data prototype' };
const item = ([name, key]) => ({ name, href: key && PROOF[key], where: key && NAMES[key] });
// [technology, project that shows it]. Without a project it is offered, and the page draws it as an outline. Never add a project that does not use it.
export const STACK = [
  ['AI and intelligent systems', 'Models, agents and the controls around them', [['LLM applications', 'support'], ['AI agents and multi-agent systems', 'team'], ['RAG and knowledge AI', 'support'], ['Workflow orchestration', 'team'], ['MCP and connected tools', 'crm'], ['Local and private AI', 'support'], ['Generative AI integrations', 'quiz'], ['Computer vision']]],
  ['Backend and APIs', 'Business rules, access and communication', [['FastAPI', 'lingo'], ['Node.js', 'office'], ['REST APIs', 'office'], ['WebSockets', 'quiz'], ['Authentication and authorization', 'lingo'], ['ASP.NET Core / .NET'], ['SignalR'], ['Distributed services']]],
  ['Programming languages', 'Chosen for the job', [['Python', 'lingo'], ['C#', 'studio'], ['C++', 'studio'], ['JavaScript', 'office'], ['SQL', 'office'], ['Kotlin', 'lingo'], ['TypeScript']]],
  ['Databases and data engineering', 'Storage, pipelines and one agreed version', [['PostgreSQL', 'lingo'], ['Redis', 'lingo'], ['SQLite', 'crm'], ['Database design', 'office'], ['ETL and data checks', 'data'], ['MySQL'], ['MongoDB'], ['Vector databases'], ['Query optimization']]],
  ['Infrastructure and deployment', 'From one server to the cloud', [['Docker', 'lingo'], ['Docker Compose', 'lingo'], ['Linux servers', 'lingo'], ['Windows environments', 'team'], ['Self-hosted systems', 'team'], ['AWS GameLift', 'studio'], ['CI/CD'], ['Kubernetes'], ['Scalable cloud architecture']]],
  ['Frontend and applications', 'What your people and customers use', [['Responsive web apps', 'office'], ['Dashboards and admin panels', 'office'], ['Android apps', 'lingo'], ['React'], ['Next.js'], ['Flutter']]],
  ['Software engineering', 'How the parts become one dependable system', [['System architecture', 'team'], ['Real-time applications', 'quiz'], ['Multiplayer and networking', 'studio'], ['Event-driven workflows', 'team'], ['Business tool integrations', 'team'], ['Physics and simulation', 'studio'], ['Game development', 'studio'], ['Unreal Engine', 'studio'], ['Unity', 'studio'], ['Cross-platform apps', 'studio'], ['Microservices']]],
].map(([name, note, list]) => ({ name, note, items: list.map(item) }));

// Home page: four areas. Each names the solutions that belong to it.
export const AREAS = [
  { art: 'team', name: 'AI engineering and automation', text: 'Take routine work off your team and keep people in charge of the decisions.', links: ['ai-teams', 'knowledge-support', 'document-processing'] },
  { art: 'platform', name: 'Custom software and SaaS', text: 'Replace spreadsheets and workarounds with one system that follows your process.', links: ['business-platforms'] },
  { art: 'data', name: 'Data and integration', text: 'Connect your tools and work from one agreed set of figures.', links: ['data-commerce'] },
  { art: 'live', name: 'Real-time and interactive systems', text: 'Specialist work for live collaboration, simulation, 3D and games.', links: ['real-time'] },
];

// Home page: things that exist and can be inspected. "works" and "not" must stay true, check them before every change.
export const EVIDENCE = [
  { title: 'An AI team we use ourselves', kind: 'Internal system, in use', img: ['img/ai-team.jpg', 1400, 653, 'A real task in our workspace: the request in Slack, its card in ClickUp and the approval'],
    problem: 'AI can change files quickly, but a wrong change is just as quick.', built: 'Requests arrive in Slack. An agent works in a separate copy, automated checks test the result, and a person approves it.',
    works: 'Slack, ClickUp, automated checks and approval, with real tasks.', not: 'Not a client installation. It runs on one computer.', stack: ['Python', 'n8n', 'PostgreSQL', 'Claude'], links: [['See how it is built', 'solutions/ai-teams.html#shown']] },
  { title: 'A support assistant that names its source', kind: 'Working system, sample company', video: ['answer', 'Recording: the assistant answers a price question and names its source'],
    problem: 'Chatbots sound certain, even when they are wrong.', built: 'The assistant answers only from approved content. Prices that are not in the source are blocked, and open questions go to a person.',
    works: 'Answers with a source, blocked numbers and handover to a contact form.', not: 'The company in the recording is invented.', stack: ['Node.js', 'JavaScript', 'Local or hosted AI'], links: [['Watch both recordings', 'work/support.html']] },
  { title: 'A complete app with an AI tutor', kind: 'Own product, public code', img: ['img/lingolingo.jpg', 1200, 750, 'LingoLingo: learning progress, AI tutor and conversation practice'],
    problem: 'An AI feature must stay available and affordable for every user.', built: 'An Android app with accounts and synchronisation, an API, a database and an AI tutor. If one AI provider fails, the next one answers.',
    works: 'App, API, accounts and tutor. You can read the code.', not: 'Our own product, not client work.', stack: ['FastAPI', 'PostgreSQL', 'Redis', 'Kotlin'], links: [['Read the code on GitHub', 'https://github.com/wasimjj/LingoLingo']] },
];

// From the CV and LinkedIn. Only technologies that one of them names for that job.
export const EXPERIENCE = [
  { when: 'Since 2023', where: 'Xctuality', place: 'Singapore, remote', did: 'Moved the farming game MetaFarms from Unreal Engine 4.27 to 5, built gameplay and interface features, and managed the Android and iOS test builds.', tech: ['Unreal Engine 5', 'C++', 'Blueprints', 'Android', 'iOS'], link: ['Xctuality website', 'https://xctuality.com'] },
  { when: '2024 to 2025', where: 'Université Marie et Louis Pasteur', place: 'France', did: 'Built a visitor simulation of the chapel Notre-Dame du Haut with changing weather and 360° images, on a new software architecture.', tech: ['Unreal Engine', 'Software architecture', '3D performance'] },
  { when: '2024', where: 'iBLOXX Studios', place: 'United Arab Emirates', did: 'StrayShot: built the Battle Royale and Team Deathmatch modes, the database systems for inventory and progress, and matchmaking on cloud servers.', tech: ['Unreal Engine', 'C++', 'AWS GameLift', 'Database design', 'Chaos physics'], link: ['StrayShot website', 'https://www.strayshot.game'] },
  { when: '2023 to 2024', where: 'Magic Media', place: 'Remote', did: 'Real-time sessions for students and teachers that survive a lost connection.', tech: ['Client and server communication', 'Reconnection'] },
  { when: '2020 to 2023', where: 'Avrioc', place: 'United Arab Emirates', did: 'MyWhoosh cycling platform: live data, communication between server and game, and several languages. Led the move to dedicated servers.', tech: ['Unreal Engine', 'C++', 'Dedicated servers', 'Live data'], link: ['MyWhoosh website', 'https://mywhoosh.com'] },
  { when: '2017 to 2019', where: 'Big Wolf Games / Nybble Tech', place: 'Pakistan', did: 'Gameplay programming for mobile games, including Wiz Khalifa’s Weed Farm.', tech: ['Unity', 'Mobile games'], link: ['Weed Farm on the App Store', 'https://apps.apple.com/us/app/wiz-khalifas-weed-farm/id1207493846'] },
  { when: '2012 to 2017', where: 'Black Sprite', place: 'Pakistan', did: 'Mobile and 3D games, including Traffic Simulator 3D.', tech: ['Unity', '3D games'] },
];

export const NEXT = [
  ['You write a few lines', 'What happens today, which tools are involved and what goes wrong. No specification needed.'],
  ['We talk about it', 'We ask questions and say openly if software is not the answer.'],
  ['You get a written plan', 'What we would build first, what it includes and what it costs. Then you decide.'],
  ['You test a small first version', 'With your own examples. We extend it once it proves useful.'],
];

// Our own mobile games. Clips are cut from our own recordings, without sound. [clip, name, what the player does, Google Play id]
export const GAMES = [
  ['aliens', 'Find & Catch Alien', 'Scan the crowd, find the hidden aliens', 'com.dgs.find.the.aliens'],
  ['shift', 'Smart Shape Shifting', 'Change shape to fit the road ahead', 'com.blg.shapeshifting'],
  ['bus', 'Bus Jam Puzzle 3D', 'Send passengers to the right bus', 'com.blg.rcm.match'],
  ['parking', 'Parking Jam 3D', 'Clear the car park in the right order', 'com.blg.parking.jam'],
  ['cake', 'Cake Stack 3D', 'Collect, bake and decorate on the run', 'com.dgs.bakery.stack'],
];

// Studio titles. The videos stay on the companies' YouTube channels and are embedded from there, never copied.
export const STUDIO = [
  { video: '3-nVBPrmsC4', name: 'MetaFarms', when: 'Xctuality', role: 'Move from Unreal Engine 4.27 to 5, gameplay in C++, Android and iOS test builds.', film: 'MetaFarms trailer, 2022, by the co-founder of Xctuality', site: 'https://xctuality.com', link: 'Xctuality website' },
  { video: 'Q4kNVen-4tU', name: 'StrayShot', when: '2024, iBLOXX Studios', role: 'Battle Royale and Team Deathmatch modes, and the database design for inventory and progress.', film: 'Official “Urban Ruins” teaser by StrayShot', site: 'https://www.strayshot.game' },
  { video: 'HJhwfn1ZuLo', name: 'MyWhoosh', when: '2020 to 2023, Avrioc', role: 'Live data, communication between server and game, and several languages.', film: 'Official “Arabia World” film by MyWhoosh', site: 'https://mywhoosh.com' },
  { video: 'Z02uj7-P8pI', name: 'Wiz Khalifa’s Weed Farm', when: '2017 to 2019, Big Wolf Games', role: 'Gameplay programming in Unity. The game is published by Metamoki.', film: 'Official trailer by Wiz Khalifa, 2019', site: 'https://apps.apple.com/us/app/wiz-khalifas-weed-farm/id1207493846', link: 'Weed Farm on the App Store' },
];
