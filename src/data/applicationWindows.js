// Application windows for non-EU applicants to master's programmes, used by the "Check your dates" section.
// Checked against the official pages on 24 December 2026. Recheck every year, together with universities.js.
// An option without `opens` and `closes` has no dates we could confirm: the page then links to `source` instead.
export const INTAKE = { label: 'winter semester 2027/28', starts: '2027-10-01' };

const NO_YEAR = 'The university lists these dates without a year, so confirm them before you rely on them.';

export const WINDOWS = {
  leoben: [
    { label: 'Without a selection procedure', opens: '2027-02-01', closes: '2027-04-30', source: 'leobenDates', note: `This window is for degrees from outside the EU. A different one applies if your degree is from the EU, EEA, Switzerland, Türkiye, Albania, Bosnia and Herzegovina, Kosovo, Montenegro, North Macedonia or Serbia. ${NO_YEAR}` },
    { label: 'With a selection procedure, or a joint programme', source: 'leobenDates' },
  ],
  'jku-linz': [
    { label: 'All master’s programmes', opens: '2027-02-06', closes: '2027-03-31', source: 'jkuAdmission', note: NO_YEAR },
  ],
  'tu-graz': [
    { label: 'Computer Science', opens: '2026-10-15', closes: '2026-12-15', source: 'tuGrazCs', note: 'Some applicants are exempt from this procedure. Check the exemptions on the university’s page.' },
    { label: 'Data Science', opens: '2026-10-15', closes: '2026-12-15', source: 'tuGrazDs', note: 'Graduates of TU Graz, and of eligible programmes in the EU, EEA, Switzerland or the UK, are exempt from this procedure. The next registration, for 2028/29, runs from 15\u00a0October to 15\u00a0December 2027.' },
    { label: 'Another programme', source: 'tuGrazProgrammes' },
  ],
  'tu-wien': [
    { label: 'Without a selection procedure', opens: '2027-01-16', closes: '2027-07-15', source: 'tuWienCalendar', note: 'Your application must be complete by the closing date.' },
    { label: 'Green Chemistry (selection procedure)', opens: '2027-01-07', closes: '2027-02-07', source: 'tuWienCalendar', note: 'These are the registration dates for the selection procedure.' },
    { label: 'Building Sciences and Environment, or Digital Civil Engineering Science', source: 'tuWienCalendar' },
  ],
  'uni-vienna': [
    { label: 'Without a selection procedure', opens: '2027-05-31', closes: '2027-06-28', source: 'uniViennaDates' },
    { label: 'With a selection procedure', opens: '2027-03-01', closes: '2027-04-06', source: 'uniViennaDates' },
  ],
};
