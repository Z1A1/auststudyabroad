import { useState } from 'react';
import { parseDate, formatDate } from '../utils/calc.js';
import { checkApplication, checkPermit, todayDate } from '../utils/dateChecks.js';
import { INTAKE, WINDOWS } from '../data/applicationWindows.js';
import { SectionHead } from './ui.jsx';
import SourceLink from './why/SourceLink.jsx';
import '../styles-dates.css';

const DateField = ({ label, hint, value, onChange }) => (
  <label className="field">
    <span>{label}</span>
    <input type="date" value={value} onChange={(e) => onChange(e.target.value)} />
    {hint && <small>{hint}</small>}
  </label>
);

const Verdict = ({ tone, title, children }) => (
  <div className="verdict">
    <span className={`status status-${tone}`}>{title}</span>
    <p>{children}</p>
  </div>
);

const daysLeftText = (n) => (n === 0 ? 'This is the closing day.' : `${n} ${n === 1 ? 'day' : 'days'} before applications close.`);

const ApplicationResult = ({ option, planned }) => {
  if (!option) return <p className="muted">Choose your programme type and enter a date.</p>;
  if (!option.opens) {
    return (
      <>
        <p>We don’t have dates for this one. Check the university’s page.</p>
        <SourceLink id={option.source} />
      </>
    );
  }

  const opens = parseDate(option.opens);
  const closes = parseDate(option.closes);
  const result = checkApplication({ planned: parseDate(planned), today: todayDate(), opens, closes, intakeStart: parseDate(INTAKE.starts) });

  return (
    <>
      {!result && <p className="muted">Enter the date you plan to apply.</p>}
      {result?.status === 'past' && <p>That date has passed. Enter today or a later date.</p>}
      {result?.status === 'outside' && <p>That is outside the dates we have. We only cover the {INTAKE.label}.</p>}
      {result?.status === 'early' && <Verdict tone="good" title="Too early">Applications open on {formatDate(opens)}.</Verdict>}
      {result?.status === 'good' && <Verdict tone="good" title="In time">{daysLeftText(result.daysLeft)}</Verdict>}
      {result?.status === 'tight' && <Verdict tone="tight" title="Tight">{daysLeftText(result.daysLeft)} Certified documents and translations take time.</Verdict>}
      {result?.status === 'late' && <Verdict tone="late" title="Too late">Applications closed on {formatDate(closes)}.</Verdict>}
      {result && (
        <>
          <dl className="tlist">
            <dt>Applications open</dt><dd>{formatDate(opens)}</dd>
            <dt>Applications close</dt><dd>{formatDate(closes)}</dd>
          </dl>
          {option.note && <p className="date-note">{option.note}</p>}
          <SourceLink id={option.source} />
        </>
      )}
    </>
  );
};

const ApplicationCheck = ({ id }) => {
  const options = WINDOWS[id];
  const [choice, setChoice] = useState(options.length === 1 ? '0' : '');
  const [planned, setPlanned] = useState('');

  return (
    <div className="card">
      <h3>Can I still apply?</h3>
      <p className="date-intro">For non-EU applicants starting in the {INTAKE.label}.</p>
      {options.length > 1 && (
        <label className="field">
          <span>Programme type</span>
          <select value={choice} onChange={(e) => setChoice(e.target.value)}>
            <option value="" disabled>Choose one</option>
            {options.map((o, i) => <option key={o.label} value={i}>{o.label}</option>)}
          </select>
        </label>
      )}
      <DateField label="Date you plan to apply" value={planned} onChange={setPlanned} />
      <div className="date-result" aria-live="polite">
        <ApplicationResult option={options[choice]} planned={planned} />
      </div>
    </div>
  );
};

// Same three results as the guide's permit timeline (Timeline.jsx). Keep the wording in step.
const PERMIT = {
  good: ['Likely in time', 'Even the slow end of the usual decision window (12 weeks) falls before your enrolment deadline.'],
  tight: ['Tight', 'Only the faster part of the usual window (4 to 12 weeks) makes the deadline. Ask the authority for a status update and ask the university about late enrolment or a later start.'],
  late: ['Likely late', 'The earliest usual decision date is after your deadline. Contact the university now about a later start, and keep a backup application.'],
};

const PermitResult = ({ dates }) => {
  const result = checkPermit(parseDate(dates.filed), parseDate(dates.arrived), parseDate(dates.deadline));
  if (!result) return <p className="muted">Enter all three dates.</p>;
  if (result.status === 'order') return <p>The file can’t reach the authority before you file it. Check the first two dates.</p>;
  const [title, body] = PERMIT[result.status];

  return (
    <>
      <Verdict tone={result.status} title={title}>{body}</Verdict>
      <dl className="tlist">
        <dt>Usual decision window</dt><dd>{formatDate(result.fast)} to {formatDate(result.slow)}</dd>
        <dt>Authority’s 90-day deadline</dt><dd>{formatDate(result.legal)}</dd>
        <dt>Your enrolment deadline</dt><dd>{formatDate(result.deadline)}</dd>
      </dl>
    </>
  );
};

const PermitCheck = () => {
  const [dates, setDates] = useState({ filed: '', arrived: '', deadline: '' });
  const field = (key) => ({ value: dates[key], onChange: (value) => setDates({ ...dates, [key]: value }) });

  return (
    <div className="card">
      <h3>Will my permit arrive in time?</h3>
      <p className="date-intro">Use planned dates if you haven’t filed yet.</p>
      <DateField label="Filed at the embassy" {...field('filed')} />
      <DateField label="File reached the district authority" hint="Often a few weeks after the embassy appointment." {...field('arrived')} />
      <DateField label="Enrolment deadline" hint="Ask the university for the one that applies to you." {...field('deadline')} />
      <div className="date-result" aria-live="polite">
        <PermitResult dates={dates} />
      </div>
    </div>
  );
};

const DateChecks = ({ id }) => (
  <section className="section" id="dates">
    <div className="rail">
      <SectionHead title="Check your dates" lede="Enter your own dates to see whether you can still apply, and whether your permit is likely to arrive before enrolment closes." />
      <div className="date-checks">
        <ApplicationCheck id={id} />
        <PermitCheck />
      </div>
    </div>
  </section>
);

export default DateChecks;
