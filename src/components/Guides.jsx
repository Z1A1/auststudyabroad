import { useState } from 'react';
import { GUIDES, CHECKLIST } from '../data/content.js';
import { SectionHead } from './ui.jsx';

const KEY = 'll-check';

// Read saved progress once, in the state initialiser, so no effect is needed.
const loadChecks = () => {
  try { return JSON.parse(localStorage.getItem(KEY) ?? '{}') ?? {}; } catch { return {}; }
};

const Checklist = () => {
  const [done, setDone] = useState(loadChecks);
  const [saved, setSaved] = useState(true);
  const count = CHECKLIST.filter((_, i) => done[i]).length;

  const toggle = (i) => {
    const next = { ...done, [i]: !done[i] };
    setDone(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { setSaved(false); }
  };

  return (
    <div className="card">
      <ul className="checklist">
        {CHECKLIST.map((c, i) => (
          <li key={c}>
            <label><input type="checkbox" checked={!!done[i]} onChange={() => toggle(i)} /><span>{c}</span></label>
          </li>
        ))}
      </ul>
      <p className="note" role="status">{count} of {CHECKLIST.length} done{saved ? '' : ' (not saved in this browser)'}</p>
    </div>
  );
};

const Guides = () => (
  <section className="section" id="guides">
    <div className="rail">
      <SectionHead title="Guides" lede="Short, dated, and linked to official sources. Housing and the arrival checklist come first because that is where the costly surprises are." />
      <div className="guide-grid">
        {GUIDES.map(([title, intro, points]) => (
          <article className="guide" key={title}>
            <h3>{title}</h3>
            <p>{intro}</p>
            <ul>{points.map((p) => <li key={p}>{p}</li>)}</ul>
          </article>
        ))}
      </div>
      <h3 className="sub">Arrival checklist</h3>
      <Checklist />
    </div>
  </section>
);

export default Guides;
