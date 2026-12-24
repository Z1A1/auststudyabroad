// Site copy and figures, taken from the Leoben Landing artifact.
// Every figure is from one student's 2026 research: confirm with OeAD / migration.gv.at before relying on it.
export const LAST_VERIFIED = '2026';

export const NAV = [
  { href: '/', label: 'Why Austria' },
  { href: '#timeline', label: 'Permit timeline' },
  { href: '#funds', label: 'Funds' },
  { href: '#work', label: 'Work' },
  { href: '#guides', label: 'Guides' },
  { href: '#templates', label: 'Templates' },
];

export const FACTS = [
  { label: 'Monthly proof of funds (2026)', value: '€1,308.39' },
  { label: 'Rent allowance before extra funds', value: '€386.43' },
  { label: 'Work cap during semester', value: '20 h / week' },
  { label: 'Tuition, non-EU, per semester', value: '€726.72' },
  { label: 'Leoben to Graz by train', value: 'about 45 min' },
];

export const FEATURES = [
  { title: 'Permit timing', body: 'See whether the district authority is likely to decide before your enrolment deadline.' },
  { title: 'Rent before arrival', body: 'Contracts can charge from the start date even while your visa is pending. Read the payment clause first.' },
  { title: 'Jobs at your German level', body: 'What is realistic at A1, A2, B1 and B2, and who applies for the work permit.' },
];

export const FUNDS = { base: 1308.39, rentThreshold: 386.43, insurance: 78.84, tuition: 726.72, oeh: 24.7 };

export const LEVELS = {
  A1: {
    heading: 'A1: jobs where English works',
    intro: 'Most customer-facing roles are out of reach in a small town like Leoben, where English is used less than in Vienna or Graz.',
    jobs: [
      ['Student assistant jobs at Montanuniversität', 'Social media, student advisor, marketing support, tutoring', true],
      ['English tutoring', 'About €15 to €20 an hour', true],
      ['Tech-facing roles with English-speaking teams', 'Companies such as AVL, AT&S, voestalpine, RHI Magnesita', false],
      ['Back-of-house and logistics', 'Parcel sorting, restocking, where language matters less', false],
      ['Remote freelance development', 'Confirm permit conditions first', false],
    ],
  },
  A2: {
    heading: 'A2: more hands-on work opens up',
    intro: 'Aim to reach A2 within your first three months. Everything from A1 still applies.',
    jobs: [
      ['Warehouse and logistics helper', 'Larger employers that already handle permits', true],
      ['Hospitality back-of-house', 'Kitchen and cleaning roles', false],
      ['Events and promotion work', 'Short, flexible shifts', false],
      ['Delivery and physical gig work', 'Check the permit rules for each platform', false],
      ['Student assistant jobs and tutoring', 'Still the best fit for your timetable', true],
    ],
  },
  B1: {
    heading: 'B1: local retail and care roles',
    intro: 'B1 is the realistic minimum for most local jobs. A common target is B1 by the end of the first year.',
    jobs: [
      ['Supermarket and shop floor', 'HOFER, SPAR, HERVIS, MediaMarkt, New Yorker', true],
      ['Care and support roles', 'For example Hilfswerk', false],
      ['Security and night work', 'Securitas-type roles, check hours against the 20 h cap', false],
      ['Working-student roles in industry', 'Werkstudent or internship at regional employers', true],
    ],
  },
  B2: {
    heading: 'B2: customer-facing roles',
    intro: 'Many customer-facing listings ask for B2 or higher. This level also helps with a Werkstudent job and, later, a career in Austria.',
    jobs: [
      ['Customer service and reception', 'Hotels, offices, public-facing teams', true],
      ['Skilled retail and sales', 'Advisory roles', true],
      ['Werkstudent in your field', 'Industrial data work at regional employers', true],
      ['Tutoring in German and English', 'Higher hourly rate with both languages', false],
    ],
  },
};

export const WORK_RULES = [
  ['20 h / week', 'maximum during the semester'],
  ['Employer applies', 'for a Beschäftigungsbewilligung through the AMS, and many are unfamiliar with it'],
  ['Freelance', 'check how it fits your permit with the international office first'],
];

export const JOB_SITES = [
  ['Start here', 'Montanuniversität job board', 'Student assistant, teaching, counselling and social media roles on campus.', 'https://www.unileoben.ac.at/en/jobs', 'unileoben.ac.at/en/jobs'],
  ['Permit', 'AMS, public employment service', 'Your employer applies here for your work permit.', 'https://www.ams.at', 'ams.at'],
  ['Big board', 'karriere.at', 'Large Austrian job board. Filter by Leoben and Teilzeit.', 'https://www.karriere.at', 'karriere.at'],
  ['Students', 'StudentJob', 'Jobs aimed at students, including short and flexible work.', 'https://www.studentjob.at', 'studentjob.at'],
  ['Widest search', 'Indeed Austria', 'Most listings, with many repeats. Retail, hospitality and logistics.', 'https://at.indeed.com', 'at.indeed.com'],
  ['Industry', 'StepStone', 'Working-student and internship roles at larger employers.', 'https://www.stepstone.at', 'stepstone.at'],
];

export const GUIDES = [
  ['Residence permit', 'Student permit step by step, from embassy to district authority.', ['Book the embassy appointment early', 'Bring a countersigned housing contract, not a preview', 'The authority has about 90 days to decide', 'Register at the Meldeamt on arrival']],
  ['German roadmap', 'A1 now, A2 by arrival, B1 by the end of year one.', ['Free: Nicos Weg, Easy German, Anki', 'Free evening course run by the city with Caritas Akademie, needs a Meldezettel', 'University language centre and the student union tandem programme', 'Book an ÖSD or Goethe exam around mid-2027']],
  ['Visa interview prep', 'What the officer asks and how to answer with specifics.', ['Why this university and programme', 'Career plan and how the degree supports it', 'Funds, housing, German preparation', 'What you know about the town']],
  ['Costs and money', 'Tuition, fees, living costs and moving money from India.', ['Tuition €726.72 plus ÖH €24.70 per semester', 'About €900 a month living costs', 'Keep €7,000 to €8,000 accessible for the first semester', 'Check card limits, or use a forex card or a bank transfer']],
  ['Life in Leoben', 'A small industrial town of about 25,000 people.', ['Graz is about 45 minutes by train', 'Build your circle through student union events and tandem partners', 'English is less common than in the big cities', 'Strong ties to mining, materials and industry']],
  ['Working while you study', 'Rules and realistic jobs by German level.', ['20 hours a week during the semester', 'Employer applies for the work permit', 'Campus jobs first, then industry roles', 'See the work reality check above']],
];

export const HOUSING_TRAPS = [
  ['Rent can start on the contract date, not the day you arrive', 'One contract required payment from day one, even though the student visa was still pending. Read the payment clause before you sign, and ask in writing for a clause that moves the start date if your visa is delayed.'],
  ['A preview contract will not work for your permit', 'Use the final, countersigned version. It must show your name, the term (at least three months) and the monthly fee.'],
  ['Upfront payments can exceed your card limit', 'An upfront payment of about €1,068 needs roughly ₹1.2 lakh, more than a typical domestic card limit of ₹75,000. Raise the international limit, use a forex card loaded in euros, or ask for bank transfer details.'],
  ['Know your notice period', 'In one contract, ordinary notice was three months, or one month with a documented good reason such as finishing your studies or moving. Check yours before you sign.'],
];

export const CHECKLIST = [
  'Countersigned housing contract with your name, dates and rent',
  'Admission letter and enrolment confirmation',
  'Proof of funds for the full year',
  'Student health insurance arranged',
  'Embassy filing receipt kept safe',
  'Card international limit raised, or forex plan ready',
  'Register at the Meldeamt after arrival',
  'Apply for the free German course',
];
