import { STRENGTHS, TRADEOFFS, GERMANY, FIT, QUESTIONS, NEXT_STEPS } from '../../data/whyAustria.js';
import { SectionHead } from '../ui.jsx';
import SourceLink from './SourceLink.jsx';

export const Strengths = () => (
  <section className="section" id="strengths">
    <div className="rail">
      <SectionHead title="Where Austria does well" />
      <div className="strengths">
        {STRENGTHS.map((s) => (
          <div className="strength" key={s.title}>
            <h3><b>{s.figure}</b> {s.title}</h3>
            <p>{s.body}</p>
            <SourceLink id={s.source} />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const Tradeoffs = () => (
  <section className="section" id="tradeoffs">
    <div className="rail why-split">
      <SectionHead title="What makes it harder" lede="None of these rules Austria out. Each one is easier to deal with if you know before you apply." />
      <ul className="why-list">
        {TRADEOFFS.map(([title, body]) => (
          <li key={title}><h3>{title}</h3><p>{body}</p></li>
        ))}
      </ul>
    </div>
  </section>
);

export const Germany = () => (
  <section className="section" id="germany">
    <div className="rail why-split">
      <SectionHead title="Austria or Germany?" lede="Germany is the closest alternative, and it comes out ahead on most of these points. Choose Austria for the programme, or for the lower funds amount if you are under 24." />
      <dl className="versus">
        {GERMANY.map(([topic, winner, why]) => (
          <div key={topic}>
            <dt>{topic}</dt>
            <dd><b>{winner}</b><span>{why}</span></dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export const Fit = () => (
  <section className="section" id="fit">
    <div className="rail">
      <SectionHead title="Is Austria right for you?" />
      <div className="fit-grid">
        <div>
          <h3>Choose Austria if</h3>
          <ul>{FIT.yes.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
        <div>
          <h3>Look elsewhere if</h3>
          <ul>{FIT.no.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </div>
    </div>
  </section>
);

export const Questions = () => (
  <section className="cream-band" id="questions">
    <div className="rail">
      <h2>Common questions</h2>
      <div className="faq">
        {QUESTIONS.map(([q, a], i) => (
          <details key={q} open={i === 0}>
            <summary>{q}<span aria-hidden="true" className="plus">+</span></summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export const NextSteps = () => (
  <section className="section" id="next">
    <div className="rail">
      <SectionHead title="Leaning towards Austria?" lede="The Leoben guide covers what happens next, based on one student’s real move in 2026." />
      <div className="sites">
        {NEXT_STEPS.map(([title, body, href]) => (
          <a className="site" href={href} key={href}><b>{title}</b><span>{body}</span></a>
        ))}
      </div>
    </div>
  </section>
);
