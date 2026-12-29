// Reference builds with their own page, and the drawing of the home page. Same rules as content.mjs: nothing invented.
const slack = 'https://play.google.com/store/apps/details?id=com.dgs.find.the.aliens';
export const PLAY = slack;

export const CASES = [
  {
    id: 'crm-agents', title: 'CRM agents with an MCP server', status: ['live', 'Working demo'], type: 'Own demo with an invented company',
    lead: 'One agent scores an enquiry and checks for duplicates. A second drafts the reply. A person sends it.',
    problem: 'Giving an AI access to customer data is risky if it can also delete, send or confuse two people with the same name.',
    approach: 'The agents reach the CRM only through our own MCP server with four small tools. There is no tool to delete or to send, and the database connection refuses it too.',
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
    features: ['Separate login, data and limits for each company', 'Warnings for wrong sums, duplicates and invented values', 'API for connecting other tools', '87 of 88 fields correct on 18 messages we wrote; the rules flagged the wrong one'],
    tech: [['Backend', 'Node.js, REST API'], ['Data', 'SQL'], ['AI', 'Any OpenAI-compatible model']],
    limits: 'It reads text only. PDF files, sending email and payments are not included.',
  },
  {
    id: 'multiplayer', title: 'Multiplayer and real-time systems', status: ['live', 'Professional experience'], type: 'Work for studios, plus our own mobile games',
    lead: '12+ years of games and real-time software in Unreal Engine and Unity.',
    problem: 'Players in different places must see the same world, although every message between them arrives late. The software has to hide that delay and survive lost connections.',
    approach: 'The server holds the truth and each player’s device fills the gaps smoothly. Try it below: raise the delay, then switch the smoothing off.',
    demo: 'netcode',
    features: ['MyWhoosh, indoor cycling platform (Unreal Engine): server and game communication, live data, several languages. Wasim led the move to dedicated servers', 'StrayShot, battle royale (Unreal Engine): Battle Royale and Team Deathmatch modes, inventory, weapons, player data', 'Magic Media: real-time sessions for students and teachers, with reconnection', 'Université Marie et Louis Pasteur: visitor application with live weather and 360° images', `<a href="${slack}">Find the Aliens</a>, our own mobile game on Google Play (Unity)`],
    tech: [['Engines', 'Unreal Engine 4 and 5, Unity'], ['Languages', 'C++, C#'], ['Servers', 'Dedicated servers, AWS GameLift'], ['Also', 'Chaos physics, Pixel Streaming, tools for game designers']],
    limits: 'The studio titles were made by teams and belong to their studios. The demo on this page is our own code.',
  },
];

// Engineering drawing in the blueprint hero: a request moving through an AI-supported system. x, y in a 720 x 440 box.
export const DRAWING = {
  nodes: {
    slack: [20, 40, 'Request', 'chat, email, app', 'A task arrives as a normal message.'],
    n8n: [270, 40, 'Intake', 'queue', 'Receives the message and tries again if a step fails.'],
    plan: [520, 40, 'Orchestrator', 'AI and rules', 'Understands the task and picks who does it.'],
    agent: [520, 185, 'Agent', 'limited rights', 'Does the work with only the tools of its role.'],
    checks: [270, 185, 'Checks', 'business rules', 'Failed work goes back to the agent.'],
    card: [20, 185, 'Status', 'live board', 'Shows where every task is.'],
    person: [270, 330, 'Person', 'approves', 'Nothing is saved without this step.'],
    project: [520, 330, 'Your system', 'updated', 'The approved result is saved where you need it.'],
  },
  links: [['slack', 'n8n'], ['n8n', 'plan'], ['plan', 'agent'], ['agent', 'checks'], ['checks', 'card'], ['checks', 'person'], ['person', 'project']],
};
