// All website copy lives here, so text can be changed without touching layout code.

export const site = {
  name: 'Codon Labs',
  url: 'https://codonlabs.si',
  description:
    'AI consulting for pharma. We build GxP-ready AI and automation for regulatory, pharmacovigilance, quality, clinical and manufacturing teams, from roadmap to validation.',
  bookingUrl:
    'https://calendar.google.com/calendar/appointments/schedules/AcZssZ0c3WjtMjcgxMstVzrR0oe1ZozVC2Gj0uQ6HAtA62n8nMxkjn1zu4yggscYTqJ3lauzCvH8de_g?gv=true',
  formEndpoint:
    'https://script.google.com/macros/s/AKfycbymh8XM3kQ3lI2_7Y7tjkSxhN0lhxqMwpP_ooTNg9PEy6AR0Nq1HT7IKjSZyBPw6gqe/exec',
  email: 'connect@codonlabs.si',
};


export const nav = [
  { href: '/#work', label: 'What we do' },
  { href: '/#approach', label: 'How we work' },
  { href: '/#standards', label: 'Standards' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/research', label: 'Research' },
  { href: '/blog', label: 'Blog' },
];

export const hero = {
  title: ['AI your', 'quality team', 'can sign off.'],
  lede: 'We build AI for regulatory, safety, quality and clinical teams in pharma. Every statement links to its source, and a qualified person approves the result.',
};

// The sign-off example in the hero. Everything here is invented sample data.
export const example = {
  id: 'DEV-0147',
  name: 'Tablet coating, line 2',
  record: [
    { n: 1, time: '08:40', text: 'Coating started. Inlet air set to 60 °C. Limit 55 to 65 °C.' },
    { n: 2, time: '09:12', text: 'Inlet air reads 67.4 °C. Alarm raised.' },
    { n: 3, time: '09:18', text: 'Operator pauses spraying. Supervisor informed.' },
    { n: 4, time: '09:31', text: 'Inlet air back to 61.0 °C. Spraying restarted.' },
    { n: 5, time: '10:05', text: 'Ten tablets sampled. Appearance test passed.' },
  ],
  draft: [
    { text: 'At 09:12 the inlet air reached 67.4 °C, above the 65 °C limit.', sources: [1, 2] },
    { text: 'The operator paused spraying at 09:18 and informed the supervisor.', sources: [3] },
    { text: 'Spraying restarted at 09:31, 19 minutes after the alarm.', sources: [2, 4] },
    { text: 'The cause was a faulty temperature sensor.', sources: [] as number[] },
  ],
};

// Norstella-commissioned research with 100 senior pharma leaders, published by Evaluate on 14 December 2026
export const adoption = {
  done: 4,
  pilot: 17,
  plan: 56,
  source: 'https://www.evaluate.com/blog/how-to-choose-an-ai-vendor-for-pharma',
};

export const functions = [
  { name: 'Regulatory affairs', ai: 'Drafts protocols and regulatory content', human: 'Edits and approves the text' },
  { name: 'Clinical', ai: 'Assembles sections of the clinical study report', human: 'Checks the data and the conclusions' },
  { name: 'Pharmacovigilance', ai: 'Turns emails, forms and calls into structured cases, and screens literature', human: 'Assesses and confirms every case' },
  { name: 'Quality', ai: 'Sorts deviations and drafts the summary', human: 'Decides the cause and the action' },
  { name: 'Manufacturing', ai: 'Reads the batch record and lists the exceptions', human: 'Reviews the exceptions' },
  { name: 'Medical and commercial', ai: 'Drafts replies from approved responses, and pre-checks promotional material', human: 'Approves before anything is sent' },
  { name: 'General operations', ai: 'Drafts procedures, meeting notes and routine reports', human: 'Corrects and approves them' },
  { name: 'Company history', ai: 'Finds answers in past studies, submissions and deviations, with a link to each document', human: 'Decides what still applies' },
];

export const standards = [
  { name: 'FDA 21 CFR Part 11', text: 'Every electronic signature shows who signed, when and why.' },
  { name: 'EU GMP Annex 11', text: 'Changes to GMP data leave an audit trail that people can read and review.' },
  { name: 'EU GMP Annex 22 (draft)', text: 'Generative AI and language models stay out of critical GMP applications.' },
  { name: 'GAMP 5', text: 'The amount of testing matches the risk of the system.' },
  { name: 'EU AI Act', text: 'The duties on an AI system depend on its risk class.' },
];

export const annex22 =
  'https://health.ec.europa.eu/document/download/5f38a92d-bb8e-4264-8898-ea076e926db6_en?filename=mp_vol4_chap4_annex22_consultation_guideline_en.pdf';

export const services = [
  {
    title: 'AI readiness and roadmap',
    text: 'We assess your processes, data and governance, then rank every AI opportunity by value, risk and effort. You leave with a roadmap your quality team can sign off.',
    items: ['Process and data maturity map', 'Prioritised use-case portfolio', 'Business case per use case', '90-day implementation plan'],
  },
  {
    title: 'Automation and AI agents',
    text: 'We design and build the workflows and AI agents that take repetitive, document-heavy work off your experts’ desks, connected to the systems you already use.',
    items: ['Agentic workflows', 'Document drafting and review', 'Integration with QMS, RIM, safety and ERP', 'Human-in-the-loop controls'],
  },
  {
    title: 'GxP-ready AI and validation',
    text: 'AI an inspector can follow. Risk-based validation, audit trails and data integrity are built in from day one, aligned with GAMP 5, EU GMP Annex 11, draft Annex 22 and the EU AI Act.',
    items: ['AI risk classification', 'Risk-based validation strategy', 'AI governance framework', 'Inspection readiness'],
  },
  {
    title: 'Training and ownership',
    text: 'Tools only stick when people trust them. We train your teams, set clear ownership and measure results, so value keeps growing after we hand over.',
    items: ['AI literacy training', 'Centre of excellence set-up', 'KPI and value tracking', 'Change management'],
  },
];

export const approach = [
  {
    name: 'Read',
    text: 'We sit with your teams and map how work really flows. Then we pinpoint where time, money and accuracy leak, and which of those leaks AI can fix safely.',
    outputs: ['Process maps', 'Opportunity scorecard', 'Data and risk assessment'],
  },
  {
    name: 'Translate',
    text: 'We turn what we find into a clear plan: what to automate first, what it is worth, which tools fit, and how it stays compliant in your quality system.',
    outputs: ['Prioritised roadmap', 'Solution design', 'Validation approach'],
  },
  {
    name: 'Express',
    text: 'We build and launch alongside your people, validate the system, and train the teams who will run it, so the change lasts long after we leave.',
    outputs: ['Working, validated solution', 'Trained owners', 'Measured results'],
  },
];

export const engagements = [
  {
    name: 'Discovery sprint',
    text: 'Map one function, find the highest-value opportunities and leave with a costed roadmap.',
    tag: 'Start here',
  },
  {
    name: 'Pilot',
    text: 'Build one high-value use case end to end: validated, adopted and measured in your environment.',
    tag: 'Prove it',
  },
  {
    name: 'Scale partnership',
    text: 'Roll out across functions, set up governance and grow your own in-house AI capability.',
    tag: 'Grow it',
  },
];

// Same twelve questions as a typical consultancy FAQ, answered for Codon Labs' services and use cases.
// Cost and timeline answers are deliberately not numeric: edit them here once you want to publish ranges.
export const faqs: { q: string; a: string }[] = [
  {
    q: 'What is Codon Labs and what services do you offer?',
    a: 'Codon Labs is an AI-first consultancy for the pharmaceutical industry. We offer four services: AI readiness and roadmap, automation and AI agents, GxP-ready AI and validation, and training and ownership. In short, we find where your processes lag and build AI that does the preparation while your experts check it and sign it off.',
  },
  {
    q: 'How is Codon Labs different from large consultancies and generic AI vendors?',
    a: 'We work only in pharma, so validation, audit trails and data integrity are designed in from day one rather than added at the end. We are vendor-neutral, choosing tools on fit and building so you are never locked in. And we stay with the work from the first process map to a validated, adopted system, with every project starting from a baseline and ending in measured results.',
  },
  {
    q: 'Which pharma functions do you work with?',
    a: 'We work across R&D and clinical, regulatory affairs, pharmacovigilance, quality and compliance, manufacturing and supply, commercial and medical, and general operations. If a process in your organisation is document-heavy, repetitive or hard to scale, we can usually map it and tell you honestly whether AI is the right fix.',
  },
  {
    q: 'Can you help with AI implementation and digital transformation in a regulated GxP environment?',
    a: 'Yes, that is our focus. We assess your processes, data and governance, rank the opportunities by value, risk and effort, then build and validate the solutions with your quality team. Our approach is aligned with GAMP 5, EU GMP Annex 11, draft Annex 22, the EU AI Act and FDA 21 CFR Part 11, so what we deliver is something an inspector can follow.',
  },
  {
    q: 'What AI and automation solutions do you build?',
    a: 'Agentic workflows and AI agents for document-heavy work: drafting protocols and regulatory content, assembling clinical study report sections, triaging deviations and adverse-event cases, reviewing batch records by exception, and pre-reviewing promotional material. We connect them to the systems you already use, such as QMS, RIM, safety and ERP, with human-in-the-loop controls at every review and sign-off point.',
  },
  {
    q: 'How much does an engagement cost?',
    a: 'It depends on scope, so we do not quote a one-size-fits-all price. Most clients start with a discovery sprint, a fixed-scope piece of work that maps one function and ends with a costed roadmap. After that, a pilot and a scale partnership are scoped around the use cases you choose. We agree the price in writing before any work begins.',
  },
  {
    q: 'What is the typical project timeline?',
    a: 'A discovery sprint is short and focused on a single function. A pilot builds one high-value use case end to end, validated and measured in your environment. A scale partnership runs longer, across functions. We set the timeline with you up front, and our readiness work always includes a 90-day implementation plan so you can see what happens and when.',
  },
  {
    q: 'Do you provide support after the system goes live?',
    a: 'Every project ends with trained owners, clear ownership and a KPI plan, so your team can run and grow the system without us. If you want us involved after go-live, a scale partnership covers new use cases, governance and value tracking, and helps you build your own in-house AI capability.',
  },
  {
    q: 'Can you build AI assistants for medical information and pharmacovigilance?',
    a: 'Yes. For medical information, we draft answers to healthcare professional enquiries from your approved standard responses. For pharmacovigilance, we extract adverse-event data from emails, forms and calls into structured cases, draft case narratives and screen literature. In both, AI prepares the work and your qualified experts review and decide.',
  },
  {
    q: 'Do you offer AI consulting and strategy services?',
    a: 'Yes. Our AI readiness and roadmap service covers process and data maturity, a prioritised use-case portfolio, a business case for each use case, and a 90-day implementation plan. We also set up AI governance frameworks, including AI risk classification, so your quality team can sign off the roadmap.',
  },
  {
    q: 'What technologies and standards do you work with?',
    a: 'We choose technology per project, based on fit, security and your existing landscape, and we design around your data-residency rules and keep your data out of public model training. On the compliance side we work to GAMP 5, EU GMP Annex 11, draft Annex 22, the EU AI Act and FDA 21 CFR Part 11.',
  },
  {
    q: 'How do I get started with Codon Labs?',
    a: 'Book a 30-minute call and tell us where your teams lose the most time. We will show you where AI can help first and suggest the right starting point, usually a discovery sprint. You can also write to us at connect@codonlabs.si.',
  },
];
