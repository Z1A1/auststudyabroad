import { HOUSING_TRAPS } from '../data/content.js';

// The one light "cream band" in the system (Design.md: FAQ accordion row).
const HousingTraps = () => (
  <section className="cream-band" id="housing">
    <div className="rail">
      <h2>Housing traps</h2>
      <div className="faq">
        {HOUSING_TRAPS.map(([q, a], i) => (
          <details key={q} open={i === 0}>
            <summary>{q}<span aria-hidden="true" className="plus">+</span></summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default HousingTraps;
