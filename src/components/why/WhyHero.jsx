import { HERO_FACTS } from '../../data/whyAustria.js';
import { ArrowCircle } from '../ui.jsx';

const WhyHero = () => (
  <header className="hero" id="top">
    <div className="rail hero-body">
      <div className="hero-copy">
        <h1>Why Austria? Low tuition, if the rest fits you.</h1>
        <p className="why-intro">
          Austria’s public universities cost non-EU students about €1,453&nbsp;a&nbsp;year. The savings you must show
          depend on your age, and German matters for work. Here is how it compares with Germany,
          the Netherlands and Ireland.
        </p>
        <div className="cta-row">
          <a className="btn btn-amber" href="#compare">Compare countries</a>
          <ArrowCircle href="#compare" label="Go to the country comparison" />
          <a className="btn btn-outline" href="/guide.html">Open the Leoben guide</a>
        </div>
      </div>
      <aside className="facts" aria-label="Austria in numbers">
        <h2>Austria in numbers</h2>
        <dl>
          {HERO_FACTS.map((f) => (
            <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
          ))}
        </dl>
      </aside>
    </div>
  </header>
);

export default WhyHero;
