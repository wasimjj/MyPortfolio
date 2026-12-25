// All facts and wording. Change text here, then run: node build.mjs
export const SITE = {
  name: 'Wasim Bashir',
  url: 'https://wasimjj.github.io/MyPortfolio/',
  email: 'wbashir8@gmail.com',
  // Address of a form service that accepts JSON (for example Formspree). While empty, the form opens the visitor's email app.
  contactEndpoint: '',
  linkedin: 'https://www.linkedin.com/in/wasimbashir',
  github: 'https://github.com/wasimjj',
  youtube: 'https://www.youtube.com/@DGS_Games',
  upwork: 'https://www.upwork.com/freelancers/~01a48c1d1a998f5cd3',
};

export const PROBLEMS = [
  { challenge: 'Customer support takes too much time', approach: 'An assistant answers the common questions from your own content. Anything it cannot support goes to a person with the conversation attached.', benefit: 'Customers get an answer at any hour, and your team spends its time on the difficult cases.', work: 'support' },
  { challenge: 'Repetitive tasks eat up the working day', approach: 'Requests are read, checked against your rules and turned into records. Important steps wait for approval.', benefit: 'Less retyping, fewer forgotten follow-ups, and a clear list of what still needs a decision.', work: 'workflow' },
  { challenge: 'Company data sits in too many places', approach: 'We collect data from each tool, check it on the way in and store one agreed version.', benefit: 'Everyone works from the same figures, and errors are caught before they reach a report.', work: 'data' },
  { challenge: 'You have the data, but not the answers', approach: 'Documents become searchable by question, and figures become a report that updates itself.', benefit: 'People find the answer and see where it came from, without asking a colleague.', work: 'knowledge' },
  { challenge: 'Your software cannot keep up with the business', approach: 'We connect what still works through its API and build only the part that is missing.', benefit: 'New requirements are met without replacing every system at once.', work: null },
];

export const SERVICES = [
  { id: 'ai-agents-automation', icon: 'agent', title: 'AI Agents & Intelligent Automation', short: 'Hand routine work to software that reads, decides within your rules and asks when unsure.',
    lead: 'Let software do the routine steps, and keep people in charge of the decisions.',
    uses: [['Order and request intake', 'Read incoming emails, pull out the details and mark what is missing.'], ['Sales follow-up', 'Turn each lead into a record with a draft reply that a person approves.'], ['Document processing', 'Fill in forms from invoices or applications, and flag unclear values.']],
    delivered: ['A map of the process and the steps worth automating', 'The working automation, connected to your tools', 'Approval steps for anything with a cost or a risk', 'Alerts and a log, so a failed step is never silent'],
    honest: 'Several agents working together are only worth it for some tasks. We start with one and add more when a test shows they help.', work: 'workflow' },
  { id: 'voice-conversational', icon: 'voice', title: 'AI Voice & Conversational Systems', short: 'Answer common questions by chat or voice, take requests and pass the rest to a person.',
    lead: 'Give every caller and visitor a useful reply, including outside office hours.',
    uses: [['Website assistant', 'Answers from your own pages and names its source.'], ['Booking by voice', 'Takes the request and leaves the confirmation to your team.'], ['Out-of-hours enquiries', 'Collects the question and contact details for the next morning.']],
    delivered: ['An assistant that answers only from content you approve', 'A handover route to a person', 'A set of test questions with the expected answers', 'A way to correct the content without a developer'],
    honest: 'The website assistant works today. Our voice demonstration runs in the browser and is not connected to a phone line yet.', work: 'voice' },
  { id: 'custom-ai-software', icon: 'software', title: 'Custom AI Software Development', short: 'Software built around the way you work, with AI only where it earns its place.',
    lead: 'When no product fits, build the one tool your team actually needs.',
    uses: [['Internal assistants', 'Ask questions about your own documents and see the source.'], ['AI inside an existing app', 'Add writing help, search or tutoring to a product you already run.'], ['Repairing AI features', 'Fix features that are slow, expensive or unreliable.']],
    delivered: ['A small first version you can test early', 'Backup providers and daily limits, so cost and downtime stay under control', 'Tests for wrong answers', 'Source code, instructions and a walkthrough'],
    honest: 'Some problems need a simple rule and not a language model. We will tell you when that is the case.', work: 'knowledge' },
  { id: 'data-engineering', icon: 'data', title: 'Data Engineering & Analytics', short: 'Bring scattered figures together, catch the errors and report from one version.',
    lead: 'Decide with figures that everyone agrees on.',
    uses: [['One sales figure', 'Combine shop, phone and spreadsheet orders without counting any twice.'], ['Automatic reports', 'Replace the weekly copy and paste.'], ['Data for AI', 'Prepare clean, structured content before a model uses it.']],
    delivered: ['Imports from files, databases and APIs', 'Checks that explain why a row was rejected', 'A database with one agreed version', 'A report or dashboard your team can read'],
    honest: 'The first week often shows that two sources disagree. You decide which one is right, and we write that rule down.', work: 'data' },
  { id: 'computer-vision', icon: 'vision', title: 'Computer Vision & AI Recognition', short: 'Let software look through images and send only the unclear ones to a person.',
    lead: 'Find out whether software can see what your team is checking by eye.',
    uses: [['Visual checks', 'Sort images of products or parts and mark the unclear ones.'], ['Counting and locating', 'Find objects in photos or video.'], ['Reading documents', 'Turn scanned pages into text and fields.']],
    delivered: ['A feasibility test on your own images', 'A clear report of what is recognised and what is missed', 'A review step for uncertain results', 'A decision with you on whether to continue'],
    honest: 'We have no finished computer vision project to show yet. That is why this service starts with a small test on your images, before any larger commitment.', work: null },
  { id: 'saas-backend', icon: 'backend', title: 'SaaS & Backend Engineering', short: 'Accounts, databases, APIs and live features that keep working when something fails.',
    lead: 'Launch a product on a foundation that can take real use.',
    uses: [['First version of a product', 'Accounts, database, hosting and the one feature that matters.'], ['System integration', 'Make two tools share data through their APIs.'], ['Live features', 'Updates that reach many connected people at once.']],
    delivered: ['An API with sign-in and permissions', 'A database with backups', 'Usage limits and error handling', 'Deployment instructions your team can follow'],
    honest: 'This is where our longest experience lies: 12+ years of software, much of it for online multiplayer systems.', work: null },
];

const REC = (f, label, cap) => `<figure class="rec"><video class="loop" src="{r}media/${f}.mp4" poster="{r}media/${f}.jpg" width="760" height="800" muted loop playsinline controls preload="none" aria-label="${label}"></video><figcaption>${cap}</figcaption></figure>`;

export const WORK = [
  { id: 'support', lead: 'Common questions answered at any hour, with the source, and a person for the rest.', title: 'AI customer support automation', industry: 'Home services (sample company)', status: ['live', 'Working in-house system'],
    problem: 'Businesses answer the same questions again and again. A contact form gives no answer, and a scripted chatbot fails on the first unexpected question.',
    solution: 'An assistant that answers only from the company’s own content and names its source. When it finds no support for an answer, it says so and takes contact details.',
    visual: REC('answer', 'Recording: the assistant answers a price question and names its source', 'Real recording. Waiting time shortened.'),
    demoTitle: 'Watch the real system', demo: `<div class="pair">${REC('answer', 'Recording: the assistant answers a price question and names its source', 'It knows the answer and names the source.')}${REC('handover', 'Recording: the assistant does not know the answer and takes contact details', 'It does not know, so it takes contact details.')}</div>`,
    flow: [['Visitor', 'Asks in a chat window'], ['Server', 'Limits and checks requests'], ['Language model', 'Must name the section it used'], ['Answer check', 'Compares numbers with the source'], ['Reply', 'Answer and source']], branch: [3, 'No support found', 'Contact form for the team'],
    features: ['Answers from content that the business can edit', 'Shows the source of every answer', 'Blocks any price or number that the source does not contain', 'Saves contact requests when it cannot help', 'Works with local or hosted AI models'],
    tech: [['Node.js', 'server and rate limits'], ['JavaScript', 'chat window for any website'], ['Language models', 'local, or any OpenAI-compatible service']],
    outcome: 'It gave the expected response to all 40 of our written test questions. These are our own tests, not customer results.',
    next: 'Before business use: connect contact requests to a CRM or email, and add a search step for larger content.' },
  { id: 'voice', lead: 'Every caller gets a reply, a booking or a person.', title: 'Real-time voice agent', industry: 'Home services (sample company)', status: ['proto', 'Browser prototype'],
    problem: 'Calls arrive when nobody can answer. Simple questions block the line for people with urgent problems.',
    solution: 'A voice agent that listens, recognises the request, answers or takes a booking, and passes complaints straight to a person.',
    visual: `<div class="mini voice" aria-hidden="true"><div class="wave">${'<i></i>'.repeat(28)}</div><p class="said">“Can someone visit on Friday?”</p><p class="reply">I have requested a visit on Friday. A person will confirm the time.</p><p class="act">Booking request saved</p></div>`,
    demoTitle: 'Talk to it', demo: `<div class="demo" id="demo-voice"><div class="call"><ol class="chat" aria-live="polite"><li class="bot">Harbour Heating, how can I help?</li></ol><form class="say"><label for="say">Your sentence</label><div class="row"><input id="say" maxlength="200" autocomplete="off" required><button class="btn">Send</button><button class="btn ghost mic" type="button" hidden>Speak</button></div></form><div class="tries"><button type="button">How much is a boiler service?</button><button type="button">Can someone visit on Friday?</button><button type="button">I want to complain</button><button type="button">Do you sell bicycles?</button></div><label class="check"><input type="checkbox" class="aloud"> Read replies aloud</label></div><div class="trace"><h3>What the agent did</h3><dl><div><dt>Recognised as</dt><dd class="t-intent">Waiting</dd></div><div><dt>Action</dt><dd class="t-action">None yet</dd></div></dl></div></div><p class="fine">This prototype uses rules and word matching, not a language model, and has no phone line. If you press Speak, your browser may send the sound to its maker for speech recognition. Typing stays on your device.</p>`,
    flow: [['Caller', 'Speaks'], ['Speech to text', 'Turns sound into words'], ['Intent', 'Question, booking or complaint'], ['Action', 'Looks up or takes a request'], ['Text to speech', 'Speaks the reply']], branch: [2, 'Complaint or doubt', 'Person takes over, with the history'],
    features: ['Speech input in browsers that support it, typing everywhere', 'Answers only from the sample company’s content', 'Asks for a missing day before it saves a booking', 'Recognises complaints and stops trying to solve them'],
    tech: [['JavaScript', 'conversation logic'], ['Web Speech API', 'listening and speaking in the browser'], ['Planned for calls', 'WebSockets, a speech service, a language model and a phone provider']],
    outcome: 'The conversation rules pass automated tests for answers, bookings, handover and unknown questions. There are no call results, because it has not handled real calls.',
    next: 'Before business use: phone connection, a language model for free wording, interruption handling and tests with real callers.' },
  { id: 'workflow', lead: 'From a free-form email to a checked record, with a person’s approval.', title: 'Intelligent workflow automation', industry: 'Wholesale (sample requests)', status: ['proto', 'Browser prototype'],
    problem: 'Orders arrive as emails, all written differently. Somebody reads each one, types it into a system and has to notice what is missing.',
    solution: 'A workflow that reads the request, fills in the record, marks missing details and waits for a person before anything is saved.',
    visual: `<div class="mini flowmail" aria-hidden="true"><p class="mail">We need <mark>40 office chairs</mark> for our <mark>Lyon</mark> office. Can you send a quote?</p><dl><div><dt>Item</dt><dd>office chairs</dd></div><div><dt>Quantity</dt><dd>40</dd></div><div><dt>Deliver to</dt><dd>Lyon</dd></div><div class="gap"><dt>Needed by</dt><dd>Missing</dd></div></dl><p class="act">Waiting for a person</p></div>`,
    demoTitle: 'Process a request', demo: `<div class="demo" id="demo-workflow"><form><div class="tries"><button type="button" data-mail="complete">Complete email</button><button type="button" data-mail="incomplete">Email without a date</button></div><label for="mail">Incoming email</label><textarea id="mail" rows="10" maxlength="3000" required></textarea><button class="btn">Read this email</button></form><div class="record"><h3>Record</h3><p class="hint">Press “Read this email” to fill in the record.</p><form class="fields" hidden></form><p class="state" role="status"></p><div class="saved" hidden><h3>Approved records</h3><ul></ul></div></div></div><p class="fine">This prototype reads English emails with fixed rules, not a language model. Nothing leaves your device, and records disappear when you close the page.</p>`,
    flow: [['Email', 'Arrives in any wording'], ['Read', 'Details are extracted'], ['Rules', 'Missing items are marked'], ['Approval', 'A person confirms'], ['Record', 'Saved, follow-up ready']], branch: [2, 'Something is missing', 'Request pauses until it is completed'],
    features: ['Finds contact, item, quantity, place and date', 'Refuses to approve an incomplete record', 'Every value can be corrected by a person', 'Keeps a list of approved records'],
    tech: [['JavaScript', 'extraction rules and approval step'], ['Planned for business use', 'Python, FastAPI, webhooks, PostgreSQL and a language model']],
    outcome: 'Automated tests confirm that a complete email gives a complete record, and that a missing date is caught. No customer has used it yet.',
    next: 'Before business use: connect a mailbox and your order system, and measure corrections on your own past emails.' },
  { id: 'knowledge', lead: 'Ask a question and get the sentence that answers it, with its source.', title: 'AI knowledge assistant', industry: 'Internal documents, any industry', status: ['proto', 'Browser prototype'],
    problem: 'The answer is in a document somewhere. People search shared folders, give up and ask the same colleague again.',
    solution: 'An assistant that finds the passage which answers the question, shows it with its source, and says when the documents do not cover it.',
    visual: `<div class="mini doc" aria-hidden="true"><p class="said">“Can I work from home?”</p><div class="page"><b>Travel</b><i></i><i></i><b>Remote work</b><p><mark>You can work from home up to three days a week.</mark></p><b>Equipment</b><i></i><i></i></div><p class="act">Source: Remote work, passage 3</p></div>`,
    demoTitle: 'Ask your own document', demo: `<div class="demo" id="demo-knowledge"><div><label for="doc">Document (replace it with your own text)</label><textarea id="doc" rows="14" maxlength="60000"></textarea></div><div><form><label for="ask">Question</label><div class="row"><input id="ask" maxlength="200" autocomplete="off" required><button class="btn">Find answer</button></div></form><div class="tries"><button type="button">How many days of holiday do I get?</button><button type="button">Can I work from home?</button><button type="button">What is the salary of the CEO?</button></div><div class="found" aria-live="polite"><p class="hint">The answer and its source appear here.</p></div></div></div><p class="fine">This prototype finds passages by matching words. It does not use a language model, so it quotes and never rewrites. Your text stays on your device.</p>`,
    flow: [['Documents', 'Policies and guides'], ['Passages', 'Split and numbered'], ['Search', 'Best match for the question'], ['Check', 'Enough of the question covered?'], ['Answer', 'With source and passage']], branch: [3, 'Not covered', 'It says so and suggests a person'],
    features: ['Works with any text you paste', 'Quotes the exact sentence and names the passage', 'Declines questions that the document does not cover', 'Runs without sending your text anywhere'],
    tech: [['JavaScript', 'passage search and ranking'], ['Planned for business use', 'Python, FastAPI, PostgreSQL, search by meaning and a language model']],
    outcome: 'Automated tests confirm the right passage for four questions, and no answer for questions outside the document.',
    next: 'Before business use: PDF and Office files, access rights for each team, and search that understands different wording.' },
  { id: 'data', lead: 'Mixed order files in, one trusted total out.', title: 'Data intelligence platform', industry: 'Retail (sample orders)', status: ['proto', 'Browser prototype'],
    problem: 'Shop, phone and spreadsheet each show different figures. Every report starts with copying, and nobody is sure which total is right.',
    solution: 'A pipeline that collects the rows, rejects bad ones with a reason and reports from the version that passed.',
    visual: `<div class="mini table" aria-hidden="true"><table><tbody><tr><td>1041</td><td>Shop</td><td>$120.00</td></tr><tr class="gap"><td>1042</td><td>Spreadsheet</td><td>Duplicate</td></tr><tr class="gap"><td>1044</td><td>Email</td><td>Not a number</td></tr><tr><td>1047</td><td>Email</td><td>$310.00</td></tr></tbody></table><p class="act">2 rows rejected, with the reason</p></div>`,
    demoTitle: 'Check a file', demo: `<div class="demo" id="demo-data"><form><label for="csv">Orders as CSV (order, source, amount)</label><textarea id="csv" rows="13" maxlength="500000" spellcheck="false"></textarea><div class="row"><button class="btn">Check the data</button><label class="btn ghost file">Open a CSV file<input type="file" accept=".csv,text/csv"></label></div></form><div class="report" aria-live="polite"><p class="hint">Totals and rejected rows appear here.</p></div></div><p class="fine">Files are read on your device and are not uploaded. Amounts need a full stop as the decimal sign.</p>`,
    flow: [['Sources', 'Shop, phone, files'], ['Collect', 'All rows, one format'], ['Check', 'Duplicates and errors'], ['Store', 'One agreed version'], ['Report', 'Totals people can trust']], branch: [2, 'Row fails a check', 'Listed with the line and the reason'],
    features: ['Reads pasted text or a CSV file', 'Finds duplicates, missing values and amounts that are not numbers', 'Explains every rejected row', 'Shows totals by source from accepted rows only'],
    tech: [['JavaScript', 'import, checks and report'], ['Planned for business use', 'Python, SQL, PostgreSQL and scheduled imports from APIs']],
    outcome: 'Automated tests confirm the totals and all four rejected rows in the sample file. No customer data has been processed.',
    next: 'Before business use: scheduled imports, your own rules for conflicts and a dashboard with access rights.' },
];

export const MORE = [
  { title: 'LingoLingo', status: 'In-house product, public code', text: 'A language app with accounts, synchronisation and an AI tutor. If one AI provider fails, the next one answers, and daily limits keep the cost predictable.', tech: 'Python, FastAPI, PostgreSQL, Redis, Kotlin', img: 'lingolingo.jpg', w: 1200, h: 750, alt: 'LingoLingo app: progress, AI tutor and conversation practice', link: ['https://github.com/wasimjj/LingoLingo', 'Read the code on GitHub'] },
  { title: 'Quizoot', status: 'In-house capability demonstration', text: 'Live quizzes in the browser. AI drafts the questions, players join with a PIN or QR code, and scores update for everyone at once.', tech: 'Node.js, Express, Socket.io, Claude API', img: 'quizoot.jpg', w: 1200, h: 438, alt: 'Quizoot player screen with a timer, a question and four answers' },
];

export const STEPS = [
  ['Discover', 'We learn how the work happens today, what it costs you and what must not go wrong.'],
  ['Engineer', 'We design the system and build a small first version that you can test.'],
  ['Integrate', 'We connect it to the tools you already use.'],
  ['Optimize', 'We test with your own examples, deploy, watch the errors and improve.'],
];

export const WHY = [
  ['Engineering first', 'Limits, tests and a plan for failure are part of the first version.'],
  ['Built around your problem', 'We start with the process, then choose the technology.'],
  ['Made for you', 'You receive the source code and the instructions.'],
  ['AI and software together', 'A model alone is not a product. We build the parts around it.'],
  ['Works with what you have', 'Existing systems stay where they still do their job.'],
  ['Room to grow', 'Start with one process and extend it once it proves useful.'],
];

export const TECH = [
  ['Understand and answer', 'Language models, prompt and answer checks, document search', 'Reads free text, answers from your content and shows its source.'],
  ['Serve and connect', 'Python, FastAPI, Node.js, Socket.io', 'Carries requests between your tools, with sign-in, limits and live updates.'],
  ['Store and check', 'PostgreSQL, Redis', 'Keeps one agreed version of the data and answers quickly.'],
  ['Run reliably', 'Docker, AWS GameLift', 'Makes the system start the same way everywhere and handle many connected people.'],
  ['Put it in people’s hands', 'JavaScript, Kotlin for Android, C# with Unity, C++ with Unreal Engine', 'Web pages, mobile apps and real-time 3D, whichever your users need.'],
];

export const QUOTES = [
  ['During the time that we worked together, I found him to be very efficient and helpful, I can always count on him.', 'Waqas Butt', 'Senior/Lead Game Engineer'],
  ['He has great Technical skills and a good grasp on all the next gen techniques. He also never stops improving, which is an invaluable trait in our industry.', 'Swastik Ranadive', 'Principal Engineer, Engine'],
  ['He is capable of handling multiple tasks under pressure very well.', 'Vishal Bajaj', 'Technical Artist and Lead Level Designer'],
];
