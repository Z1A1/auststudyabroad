import { useState } from 'react';
import { LEVELS, WORK_RULES, JOB_SITES } from '../data/content.js';
import { SectionHead } from './ui.jsx';

const Work = () => {
  const [level, setLevel] = useState('A1');
  const d = LEVELS[level];

  return (
    <section className="section" id="work">
      <div className="rail">
        <SectionHead title="Work reality check" lede="Pick your German level to see which student jobs are realistic. The legal limits apply at every level." />
        <div className="rules">
          {WORK_RULES.map(([b, s]) => <div key={b}><b>{b}</b><span>{s}</span></div>)}
        </div>
        <div className="seg" role="radiogroup" aria-label="German level">
          {Object.keys(LEVELS).map((k) => (
            <button key={k} type="button" role="radio" aria-checked={k === level} onClick={() => setLevel(k)}>{k}</button>
          ))}
        </div>
        <div className="card jobs" aria-live="polite">
          <h3>{d?.heading}</h3>
          <p className="muted">{d?.intro}</p>
          <ul>
            {d?.jobs?.map(([title, detail, strong]) => (
              <li key={title}>
                <div><b>{title}</b><span>{detail}</span></div>
                <em className={strong ? 'fit strong' : 'fit'}>{strong ? 'Strong fit' : 'Possible'}</em>
              </li>
            ))}
          </ul>
        </div>
        <h3 className="sub">Where to look</h3>
        <div className="sites">
          {JOB_SITES.map(([tag, name, body, href, short]) => (
            <a className="site" key={name} href={href} target="_blank" rel="noopener noreferrer">
              <em>{tag}</em><b>{name}</b><span>{body}</span><small>{short} ↗</small>
            </a>
          ))}
        </div>
        <p className="note">Search in German too: "Nebenjob Student Leoben", "Teilzeit", "Werkstudent". Ask the employer early about the work permit.</p>
      </div>
    </section>
  );
};

export default Work;
