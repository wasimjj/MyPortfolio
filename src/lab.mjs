// Facts and wording of the home page and of the project pages opened from it. Same rules as content.mjs: nothing invented.
const slack = 'https://play.google.com/store/apps/details?id=com.dgs.find.the.aliens';
export const PLAY = slack;

export const CASES = [
  {
    id: 'ai-team', title: 'AI team in Slack', status: ['live', 'My own system, in use'], type: 'Own system, not client work',
    lead: 'A task written in Slack is done by an AI agent, tested, and saved only after a person approves it.',
    problem: 'An AI agent can change files quickly, but a wrong change is just as quick. The useful part is everything around the agent: who may do what, how the result is checked, and who decides.',
    approach: 'n8n takes the message from Slack. An agent does the work in its own copy of the project, fixed checks test the result, and ClickUp shows the status. Nothing reaches the project until I press Approve.',
    img: ['ai-team.jpg', 1400, 653, 'Slack request, ClickUp card and approved replies from one real task'],
    caption: 'Real screens from my own workspace. This task took 80 seconds from request to approval.',
    features: ['Agents with separate roles and limited rights', 'Each task runs in its own Git copy', 'Automated checks before a person looks', 'One approval counts for one exact action'],
    tech: [['Automation', 'n8n, self-hosted'], ['Backend', 'Python, PostgreSQL'], ['AI', 'Claude agents'], ['Connected tools', 'Slack and ClickUp APIs, Git']],
    limits: 'It is still small: it runs on one PC and handles one task at a time.',
  },
  {
    id: 'crm-agents', title: 'CRM agents with an MCP server', status: ['live', 'Working demo'], type: 'Own demo with an invented company',
    lead: 'One agent scores an enquiry and checks for duplicates. A second drafts the reply. A person sends it.',
    problem: 'Giving an AI access to customer data is risky if it can also delete, send or confuse two people with the same name.',
    approach: 'The agents reach the CRM only through my own MCP server with four small tools. There is no tool to delete or to send, and the database connection refuses it too.',
    img: ['crm-agents.jpg', 1400, 860, 'Enquiry desk with a scored enquiry, a duplicate warning, a draft reply and a log of every step'],
    caption: 'The company, prices and people are invented.',
    features: ['Four tools, none of which can delete or send', 'Warns about contacts with the same name', 'Every step is logged, and a failed step can be repeated', 'Tested with 12 sample enquiries, including spam and an attempt to trick the AI'],
    tech: [['Backend', 'Python, FastAPI'], ['Agents', 'Claude Agent SDK'], ['Tools', 'Own MCP server'], ['Data', 'SQLite']],
    limits: 'The CRM is a local sample database and replies go to a test outbox. A real CRM would be connected through its API.',
  },
  {
    id: 'back-office', title: 'Back Office', status: ['live', 'Working demo'], type: 'Own demo, not client work',
    lead: 'A web app that turns messages, invoices and leads into checked records.',
    problem: 'Typing invoices and requests into a system takes time. Letting an AI do it alone means a wrong total can slip through.',
    approach: 'The AI fills in the record. Fixed rules check sums, duplicates and invented values. A person approves, and a follow-up task is created.',
    img: ['back-office.jpg', 1190, 635, 'Supplier invoice in Back Office with a warning that net plus tax does not match the total'],
    caption: 'The app noticed that net plus tax is not the total. The invoice is a sample.',
    features: ['Separate login, data and limits for each company', 'Warnings for wrong sums, duplicates and invented values', 'API for connecting other tools', '87 of 88 fields correct on 18 messages I wrote; the rules flagged the wrong one'],
    tech: [['Backend', 'Node.js, REST API'], ['Data', 'SQL'], ['AI', 'Any OpenAI-compatible model']],
    limits: 'It reads text only. PDF files, sending email and payments are not included.',
  },
  {
    id: 'multiplayer', title: 'Multiplayer and real-time systems', status: ['live', 'Professional experience'], type: 'Work for studios, plus my own mobile games',
    lead: '12+ years of games and real-time software in Unreal Engine and Unity.',
    problem: 'Players in different places must see the same world, although every message between them arrives late. The software has to hide that delay and survive lost connections.',
    approach: 'The server holds the truth and each player’s device fills the gaps smoothly. Try it below: raise the delay, then switch the smoothing off.',
    demo: 'netcode',
    features: ['MyWhoosh, indoor cycling platform (Unreal Engine): server and game communication, live data, several languages. I led the move to dedicated servers', 'StrayShot, battle royale (Unreal Engine): Battle Royale and Team Deathmatch modes, inventory, weapons, player data', 'Magic Media: real-time sessions for students and teachers, with reconnection', 'Université Marie et Louis Pasteur: visitor application with live weather and 360° images', `<a href="${slack}">Find the Aliens</a>, my own mobile game on Google Play (Unity)`],
    tech: [['Engines', 'Unreal Engine 4 and 5, Unity'], ['Languages', 'C++, C#'], ['Servers', 'Dedicated servers, AWS GameLift'], ['Also', 'Chaos physics, Pixel Streaming, tools for game designers']],
    limits: 'The studio titles were made by teams and belong to their studios. The demo on this page is my own code.',
  },
];

export const FEATURED = [
  { id: 'ai-team', cat: 'AI Engineering', desc: 'Agents that take a task from Slack, do the work, test it and wait for approval.', points: ['Every task in its own Git copy', 'Checks run before a person looks', 'Limited rights for each agent'], stack: ['Claude', 'Python', 'n8n', 'PostgreSQL'] },
  { id: 'multiplayer', cat: 'Game Development', desc: 'Unreal Engine and Unity work, from battle royale to an indoor cycling platform.', points: ['Dedicated servers', 'Smooth movement on slow connections', 'Own game on Google Play'], stack: ['Unreal Engine', 'Unity', 'C++', 'C#'] },
  { id: 'back-office', cat: 'Web Engineering', desc: 'A SaaS app where AI fills in records, rules check them and a person approves.', points: ['Separate data for each company', 'Finds wrong sums and duplicates', 'API for other tools'], stack: ['Node.js', 'SQL', 'REST API', 'LLM'] },
];

// Skill -> tools -> where it was used. The proof keys are listed in PROOF.
export const SKILLS = [
  ['AI engineering', 'Answers with sources (RAG), test sets, checks on AI output', ['crm', 'support', 'office']],
  ['LLMs and agents', 'Claude, OpenAI API, MCP, tool calling, prompt design', ['team', 'crm', 'lingo']],
  ['Automation and APIs', 'n8n, Slack, ClickUp, REST', ['team', 'office']],
  ['Backend', 'Python, FastAPI, Node.js, PostgreSQL, Redis', ['team', 'office', 'lingo']],
  ['Unreal Engine', 'C++, UE4 and UE5, Chaos physics, Pixel Streaming', ['studio']],
  ['Unity', 'C#, mobile games, tools for designers', ['studio', 'aliens']],
  ['Multiplayer', 'Dedicated servers, reconnection, AWS GameLift, Socket.io', ['studio', 'quiz']],
  ['Full-stack web', 'JavaScript, Express, SQL, live updates', ['office', 'quiz', 'support']],
];
export const PROOF = {
  team: ['AI team in Slack', 'work/ai-team.html'], crm: ['CRM agents with MCP', 'work/crm-agents.html'], support: ['Website assistant', 'work/support.html'], office: ['Back Office', 'work/back-office.html'],
  lingo: ['LingoLingo app', 'projects.html#lingolingo'], quiz: ['Quizoot live quiz', 'projects.html#quizoot'], studio: ['MyWhoosh, StrayShot', 'work/multiplayer.html'], aliens: ['Find the Aliens', slack],
};

// Engineering drawing in the blueprint hero: the real parts of the AI team. x, y in a 720 x 440 box.
export const DRAWING = {
  nodes: {
    slack: [20, 40, 'Slack', 'request', 'A task arrives as a normal message.'],
    n8n: [270, 40, 'n8n', 'intake', 'Receives the message and tries again if a step fails.'],
    plan: [520, 40, 'Manager', 'Claude', 'Understands the task and picks who does it.'],
    agent: [520, 185, 'Agent', 'own Git copy', 'Does the work without touching the real project.'],
    checks: [270, 185, 'Checks', 'fixed tests', 'Failed work goes back to the agent.'],
    card: [20, 185, 'ClickUp', 'status', 'Shows where every task is.'],
    person: [270, 330, 'Person', 'approves', 'Nothing is saved without this step.'],
    project: [520, 330, 'Project', 'saved', 'The approved work becomes part of the project.'],
  },
  links: [['slack', 'n8n'], ['n8n', 'plan'], ['plan', 'agent'], ['agent', 'checks'], ['checks', 'card'], ['checks', 'person'], ['person', 'project']],
};
