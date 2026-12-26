import WhyNav from './components/why/WhyNav.jsx';
import WhyFooter from './components/why/WhyFooter.jsx';
import SourceLink from './components/why/SourceLink.jsx';
import UniversityCards from './components/why/UniversityCards.jsx';
import DateChecks from './components/DateChecks.jsx';
import { SectionHead } from './components/ui.jsx';
import { UNIVERSITIES, UNIS_CHECKED } from './data/universities.js';

const COSTS = [
  ['Tuition', '€726.72\u00a0a\u00a0semester, or €1,453.44\u00a0a\u00a0year, plus the student union fee'],
  ['Funds to show, under 24', '€722.58\u00a0a\u00a0month for twelve months'],
  ['Funds to show, 24 and over', '€1,308.39\u00a0a\u00a0month for twelve months'],
  ['On top of that', 'Rent above €386.43\u00a0a\u00a0month, and health insurance'],
];

const Facts = ({ rows }) => (
  <dl className="versus">
    {rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
  </dl>
);

const UniversityPage = ({ id }) => {
  const uni = UNIVERSITIES.find((u) => u.id === id);

  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <WhyNav />
      <main id="main">
        <header className="rail uni-head" id="top">
          <a className="back" href="/">Back to home</a>
          <h1>{uni.name}</h1>
          <p className="uni-place">{uni.place}</p>
          <p className="uni-intro">{uni.intro}</p>
        </header>

        <section className="section" id="apply">
          <div className="rail why-split">
            <SectionHead title="Before you apply" note={`Checked ${UNIS_CHECKED}`} />
            <Facts rows={uni.facts} />
          </div>
        </section>

        <DateChecks id={id} />

        <section className="section" id="programmes">
          <div className="rail why-split">
            <div>
              <SectionHead title="Master’s in English" lede={uni.programmesNote} />
              <SourceLink id={uni.sources[0]} />
            </div>
            {uni.programmes.length > 0 && (
              <ul className="programmes">{uni.programmes.map((p) => <li key={p}>{p}</li>)}</ul>
            )}
          </div>
        </section>

        <section className="section" id="costs">
          <div className="rail why-split">
            <SectionHead title="What it costs" lede="These are the national 2026 amounts for non-EU students, so they are the same at every public university on this site." />
            <Facts rows={COSTS} />
          </div>
        </section>

        {uni.guide && (
          <section className="section" id="guide">
            <div className="rail">
              <SectionHead title="Moving to Leoben" lede="Our guide covers what happens after you choose Leoben, based on one student’s real move in 2026." />
              <div className="sites">
                {uni.guide.map(([title, body, href]) => (
                  <a className="site" href={href} key={href}><b>{title}</b><span>{body}</span></a>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="section" id="others">
          <div className="rail">
            <SectionHead title="Other universities" />
            <UniversityCards exclude={id} />
          </div>
        </section>
      </main>
      <WhyFooter ids={[...uni.sources, 'atFees', 'atPermit']} checked={UNIS_CHECKED} photo={false} />
    </>
  );
};

export default UniversityPage;
