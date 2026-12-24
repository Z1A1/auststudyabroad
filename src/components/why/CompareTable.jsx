import { COMPARE, COMPARE_COLUMNS, CHECKED } from '../../data/whyAustria.js';
import { SectionHead } from '../ui.jsx';
import SourceLink from './SourceLink.jsx';

const CompareTable = () => (
  <section className="section" id="compare">
    <div className="rail">
      <SectionHead
        title="Four countries, side by side"
        lede="Rules for non-EU students at public universities. Each figure links to the page it came from."
        note={`Checked ${CHECKED}`}
      />
      <div className="compare-scroll" role="region" aria-label="Country comparison table" tabIndex={0}>
        <table className="compare">
          <thead>
            <tr>
              <th scope="col">Country</th>
              {COMPARE_COLUMNS.map((c) => <th scope="col" key={c}>{c}</th>)}
            </tr>
          </thead>
          <tbody>
            {COMPARE.map(({ country, cells }) => (
              <tr key={country}>
                <th scope="row">{country}</th>
                {cells.map(([value, detail, source], i) => (
                  <td key={COMPARE_COLUMNS[i]}>
                    <b>{value}</b>
                    <span>{detail}</span>
                    <SourceLink id={source} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="note">Yearly totals for Austria and the Netherlands are the official monthly amount times twelve, rounded to the nearest euro.</p>
    </div>
  </section>
);

export default CompareTable;
