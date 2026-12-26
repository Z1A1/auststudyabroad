// Copy and figures for the "Why Austria" landing page.
// \u00a0 is a non-breaking space: it keeps an amount and its unit on one line.
// Every figure comes from the official source linked beside it. Recheck each January, when most amounts change.
import { UNIVERSITIES } from './universities.js';

export const CHECKED = '23 December 2026';

export const WHY_NAV = UNIVERSITIES.map((u) => ({ href: `/${u.id}.html`, label: u.menu }));

export const SOURCES = {
  leobenProgrammes: ['Leoben: master’s programmes', 'https://www.unileoben.ac.at/en/studying/graduate-studies/'],
  leobenDates: ['Leoben: dates and deadlines', 'https://ssc.unileoben.ac.at/en/dates-deadlines'],
  leobenVfs: ['Leoben: competence check', 'https://ssc.unileoben.ac.at/en/international-students/competence-check-at-vfs-education-services'],
  tuGrazProgrammes: ['TU Graz: master’s programmes', 'https://www.tugraz.at/en/studying-and-teaching/degree-and-certificate-programmes/masters-degree-programmes/overview-masters-degree-programmes'],
  tuGrazCs: ['TU Graz: Computer Science admission', 'https://www.tugraz.at/en/studying-and-teaching/studying-at-tu-graz/prospective-students/registration-and-admission/admission-procedure/masters-degree-programme-computer-science'],
  tuGrazDs: ['TU Graz: Data Science', 'https://www.tugraz.at/en/studying-and-teaching/degree-and-certificate-programmes/masters-degree-programmes/data-science'],
  tuWienEnglish: ['TU Wien: English-taught master’s', 'https://www.tuwien.at/en/studies/studies/master-programmes/english-taught-masters-programmes'],
  tuWienCalendar: ['TU Wien: academic calendar', 'https://www.tuwien.at/en/studies/admission/academic-calendar'],
  uniViennaFinder: ['Uni Vienna: programme finder', 'https://studieren.univie.ac.at/en/find-your-degree-programme/degree-finder?studytype=3'],
  uniViennaDates: ['Uni Vienna: deadlines', 'https://studieren.univie.ac.at/en/applying-for-a-programme/deadlines'],
  jkuProgrammes: ['JKU: degree programmes', 'https://www.jku.at/en/degree-programs/academic-degree-programs/'],
  jkuAi: ['JKU: Artificial Intelligence master’s', 'https://www.jku.at/en/degree-programs/types-of-degree-programs/masters-degree-programs/ma-artificial-intelligence/'],
  jkuAdmission: ['JKU: master’s admission', 'https://www.jku.at/en/degree-programs/prospective-students/register-to-enroll/masters-degree-programs/'],
  jkuFacts: ['JKU: facts and figures', 'https://www.jku.at/en/the-jku/about-us/facts-figures/'],
  atPermit: ['OeAD: student residence permit', 'https://oead.at/en/to-austria/entry-and-residence/residence-permit-student-no-mobility-programme'],
  atFees: ['oesterreich.gv.at: university fees', 'https://www.oesterreich.gv.at/en/themen/bildung_und_ausbildung/hochschulen/universitaet/Seite.160104'],
  atGrad: ['migration.gv.at: graduates', 'https://www.migration.gv.at/en/types-of-immigration/permanent-immigration/graduates/index.html'],
  deFees: ['DAAD: costs of education and living', 'https://daad.de/en/study-and-research-in-germany/plan-your-studies/costs-of-education-and-living'],
  deBw: ['Baden-Württemberg ministry: tuition fees', 'https://mwk.baden-wuerttemberg.de/de/hochschulen-studium/studieren-in-bw/studienfinanzierung/gebuehren-fuer-internationale-studierende-und-zweitstudium/tuition-fees-for-international-students'],
  deTum: ['TUM: tuition for non-EU students', 'https://www.tum.de/en/studies/fees/tuition'],
  deFunds: ['German mission: blocked account', 'https://maskat.diplo.de/om-en/service/05-visaeinreise/2164012-2164012'],
  deLaw: ['German Residence Act', 'https://www.gesetze-im-internet.de/englisch_aufenthg/englisch_aufenthg.html'],
  nlFees: ['Study in NL: tuition fees', 'https://www.studyinnl.org/finances/tuition-fees'],
  nlFunds: ['IND: required amounts', 'https://ind.nl/en/required-amounts-income-requirements'],
  nlWork: ['IND: international students', 'https://ind.nl/en/about-us/background-articles/international-students-and-the-ind'],
  nlGrad: ['Business.gov.nl: orientation year', 'https://business.gov.nl/coming-to-the-netherlands/permits-and-visa/residence-permit-for-orientation-year/'],
  ieFees: ['UCC: postgraduate finance', 'https://www.ucc.ie/en/sfsa/budgeting/postgraduatefinance/'],
  ieFunds: ['Irish Immigration: student finances', 'https://www.irishimmigration.ie/coming-to-study-in-ireland/what-are-my-study-options/a-fee-paying-private-primary-or-secondary-school/information-on-student-finances/'],
  ieStudy: ['Citizens Information: third-level education', 'https://www.citizensinformation.ie/en/moving-country/moving-to-ireland/studying-in-ireland/third-level-education/'],
};

export const HERO_FACTS = [
  { label: 'Public university tuition, per year', value: '€1,453.44' },
  { label: 'Funds to show, under 24', value: '€722.58\u00a0/\u00a0month' },
  { label: 'Funds to show, 24 and over', value: '€1,308.39\u00a0/\u00a0month' },
  { label: 'Job search after you graduate', value: '12\u00a0months' },
];

export const COMPARE_COLUMNS = ['Tuition, non-EU', 'Living funds to show', 'Work during term', 'Job search after graduating'];

// Each cell: [headline, detail, source key]
export const COMPARE = [
  { country: 'Austria', cells: [
    ['€1,453\u00a0a\u00a0year', 'Public universities, €726.72\u00a0per\u00a0semester', 'atFees'],
    ['€8,671 or €15,701\u00a0a\u00a0year', 'Under 24, or 24 and over. Rent above €386.43\u00a0a\u00a0month and insurance are extra', 'atPermit'],
    ['20\u00a0hours a\u00a0week', 'Your employer needs a work permit for you', 'atPermit'],
    ['12\u00a0months', 'By renewing your student permit', 'atGrad'],
  ] },
  { country: 'Germany', cells: [
    ['Usually none', 'State universities, with exceptions such as Baden-Württemberg and TUM', 'deFees'],
    ['€11,904\u00a0a\u00a0year', 'Usually in a blocked account', 'deFunds'],
    ['140\u00a0full days a\u00a0year', 'Up to four hours counts as half a day', 'deLaw'],
    ['Up to 18\u00a0months', 'If you can support yourself', 'deLaw'],
  ] },
  { country: 'Netherlands', cells: [
    ['€12,000 to €30,000\u00a0a\u00a0year', 'Average range for a master’s', 'nlFees'],
    ['€13,569\u00a0a\u00a0year', '€1,130.77\u00a0a\u00a0month', 'nlFunds'],
    ['16\u00a0hours a\u00a0week', 'Or summer months only; work permit needed', 'nlWork'],
    ['1 year', 'Cannot be extended', 'nlGrad'],
  ] },
  { country: 'Ireland', cells: [
    ['€9,000 to €30,000\u00a0a\u00a0year', 'Postgraduate range at one university, UCC', 'ieFees'],
    ['€10,000\u00a0a\u00a0year', 'On top of course fees', 'ieFunds'],
    ['20\u00a0hours a\u00a0week', 'Full time in college holidays', 'ieStudy'],
    ['Up to 24\u00a0months', 'After a master’s; 12 after an honours degree', 'ieStudy'],
  ] },
];

export const STRENGTHS = [
  { figure: '€1,453', title: 'a year in public university tuition', body: 'A two-year master’s comes to about €2,900 in tuition. In the Netherlands, one year of a master’s averages €12,000 to €30,000.', source: 'atFees' },
  { figure: '€8,671', title: 'to show for the year if you are under 24', body: 'That is the lowest base amount of the four countries here. From 24 it rises to €15,701, the highest. Rent above €386.43\u00a0a\u00a0month and health insurance are added on top.', source: 'atPermit' },
  { figure: 'No points', title: 'test for the graduate work permit', body: 'Find a job that matches your degree and pays the usual graduate salary, and you can apply for the Red-White-Red Card. There is no labour market test either.', source: 'atGrad' },
];

export const TRADEOFFS = [
  ['From 24, you need more savings than anywhere else here', 'You must show €1,308.39\u00a0a\u00a0month for twelve months in advance. Rent above €386.43\u00a0a\u00a0month and health insurance push the total up further.'],
  ['Part-time work depends on your employer', 'The 20-hour limit is not automatic access to a job. Your employer has to get a work permit before you start, and many small employers have never done it.'],
  ['German decides which jobs you can get', 'You can study in English on some programmes, but most shops, cafés and offices work in German. Outside Vienna and Graz, plan on B1 for most local jobs.'],
  ['You get 12\u00a0months to find work, not 18 or 24', 'Germany gives graduates up to 18\u00a0months, and Ireland up to 24 after a master’s. In Austria, start applying before your final semester ends.'],
];

export const GERMANY = [
  ['Tuition', 'Germany', 'Most state universities charge none. Check the exceptions: Baden-Württemberg charges €1,500\u00a0a\u00a0semester, and TUM charges thousands.'],
  ['Funds, under 24', 'Austria', 'About €3,200 less to show for the year, before rent. The gap closes if your rent is around €650\u00a0a\u00a0month.'],
  ['Funds, 24 and over', 'Germany', 'At least €3,800 less to show for the year.'],
  ['Part-time work', 'Germany', 'No separate work permit within the 140-day limit.'],
  ['Time to find a job', 'Germany', 'Up to 18\u00a0months, against 12 in Austria.'],
];

export const FIT = {
  yes: [
    'You are under 24, so the lower funds amount applies, and you can find modest rent',
    'The right programme for you is at an Austrian public university',
    'You are comparing it with countries that charge €10,000 or more a year',
    'You are ready to learn German from the first semester',
  ],
  no: [
    'You are 24 or over and €15,701 in savings is out of reach',
    'You need part-time income from your first month',
    'You want to live and work only in English',
    'An equally good German programme charges no tuition',
  ],
};

export const QUESTIONS = [
  ['Is Austria cheaper than Germany?', 'Usually not on tuition. On the savings you need to show, it depends on your age: Austria’s base amount is lower if you are under 24 and higher if you are 24 or over. High rent raises the Austrian amount, so compare rents too.'],
  ['Can I pay for my studies by working part-time?', 'Do not plan on it. You need to show your living funds before you arrive, and a job depends on your German and on an employer willing to apply for the permit. Treat any income as a bonus.'],
  ['Can I stay in Austria after I graduate?', 'You can renew your student permit for 12\u00a0months to look for work or start a business, as long as you can still support yourself and have health insurance. With a job offer at your qualification level, you can then apply for the Red-White-Red Card.'],
  ['Will these amounts change?', 'Yes. The funds and tuition here are the latest we found, and many are 2026 amounts that are reset in January. Open the source beside each number before you apply.'],
];

export const NEXT_STEPS = [
  ['Check your permit timeline', 'See whether your permit is likely to arrive before enrolment closes.', '/guide.html#timeline'],
  ['Work out your funds', 'Add your rent and see how much you may need to show.', '/guide.html#funds'],
  ['See realistic jobs', 'Find out what is open to you at A1, A2, B1 and B2 German.', '/guide.html#work'],
];
