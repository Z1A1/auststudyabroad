import { useState } from 'react';
import { parseDate, formatDate, computeTimeline } from '../utils/calc.js';
import { SectionHead } from './ui.jsx';

const VERDICT = {
  good: ['Likely in time', 'Even the slow end of the usual decision window (12 weeks) falls before your enrolment deadline.'],
  tight: ['Tight', 'Only the faster part of the usual window (4 to 12 weeks) makes the deadline. Ask the authority for a status update and ask the university about late enrolment or a later start.'],
  late: ['Likely late', 'The earliest usual decision date is after your deadline. Contact the university now about a later start, and keep a backup application.'],
};

const FIELDS = [
  ['filed', 'Filed at the embassy', null],
  ['arrived', 'File reached the district authority', 'Often a few weeks after the embassy appointment.'],
  ['deadline', 'Enrolment deadline', 'Winter semester late enrolment, third-country applicants.'],
];

// Signature dial: 60 dots, lit in proportion to how many of the authority's 90 days fit before your deadline.
const Dial = ({ days }) => {
  const lit = Math.round((Math.min(Math.max(days, 0), 90) / 90) * 60);
  return (
    <div className="dial" role="img" aria-label={`${days} days between the file arriving and your deadline, out of the authority's 90`}>
      <svg viewBox="0 0 200 200" aria-hidden="true">
        {Array.from({ length: 60 }, (_, i) => {
          const a = (i / 60) * 2 * Math.PI - Math.PI / 2;
          return <circle key={i} cx={100 + 88 * Math.cos(a)} cy={100 + 88 * Math.sin(a)} r="2.4" className={i < lit ? 'on' : 'off'} />;
        })}
        <line x1="100" y1="12" x2="100" y2="58" className="pendulum" />
      </svg>
      <div className="dial-read"><b>{days}</b><span>of 90 days before your deadline</span></div>
    </div>
  );
};

const Timeline = () => {
  const [dates, setDates] = useState({ filed: '2026-09-22', arrived: '2026-10-10', deadline: '2026-11-30' });
  const tl = computeTimeline(parseDate(dates.filed), parseDate(dates.arrived), parseDate(dates.deadline));
  const all = tl ? [tl.filed, tl.arrived, tl.deadline, tl.fast, tl.slow, tl.legal] : [];
  const min = Math.min(...all);
  const span = Math.max(Math.max(...all) - min, 1);
  const pos = (t) => `${((t - min) / span) * 100}%`;

  return (
    <section className="section" id="timeline">
      <div className="rail">
        <SectionHead
          title="Permit timeline"
          lede="Enter your own dates. See when the authority has to decide, the usual decision window, and whether that fits your enrolment deadline."
          note="Prefilled with sample dates from one student's case"
        />
        <div className="tool">
          <div className="card">
            {FIELDS.map(([key, label, hint]) => (
              <label className="field" key={key}>
                <span>{label}</span>
                <input type="date" value={dates[key]} onChange={(e) => setDates({ ...dates, [key]: e.target.value })} />
                {hint && <small>{hint}</small>}
              </label>
            ))}
          </div>
          <div className="card" aria-live="polite">
            {!tl ? <p className="muted">Enter all three dates to see your timeline.</p> : (
              <>
                <div className="verdict">
                  <span className={`status status-${tl.status}`}>{VERDICT[tl.status][0]}</span>
                  <p>{VERDICT[tl.status][1]}</p>
                </div>
                <div className="tbar" aria-hidden="true">
                  <div className="tbar-rail" />
                  <div className="tbar-band" style={{ left: pos(tl.fast), width: `${((tl.slow - tl.fast) / span) * 100}%` }} />
                  <div className="tbar-dot" style={{ left: pos(tl.filed) }} />
                  <div className="tbar-dot" style={{ left: pos(tl.arrived) }} />
                  <div className="tbar-dot hollow" style={{ left: pos(tl.legal) }} />
                  <div className="tbar-line" style={{ left: pos(tl.deadline) }} />
                </div>
                <dl className="tlist">
                  <dt><i className="sw dot" />Filed at embassy</dt><dd>{formatDate(tl.filed)}</dd>
                  <dt><i className="sw dot" />File at district authority</dt><dd>{formatDate(tl.arrived)}</dd>
                  <dt><i className="sw band" />Usual decision window</dt><dd>{formatDate(tl.fast)} to {formatDate(tl.slow)}</dd>
                  <dt><i className="sw hollow" />Authority's 90-day deadline</dt><dd>{formatDate(tl.legal)}</dd>
                  <dt><i className="sw line" />Your enrolment deadline</dt><dd>{formatDate(tl.deadline)}</dd>
                </dl>
              </>
            )}
          </div>
        </div>
      </div>
      {tl && <div className="dial-band"><Dial days={tl.daysToDeadline} /></div>}
    </section>
  );
};

export default Timeline;
