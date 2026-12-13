import { useState } from 'react';
import { FUNDS } from '../data/content.js';
import { computeFunds, euro, euroCents } from '../utils/calc.js';
import { SectionHead } from './ui.jsx';

const MONTHS = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];
const W = 640, H = 270, PL = 62, PR = 24, PT = 18, PB = 34;

const Chart = ({ cumulative, required, spend }) => {
  const top = Math.max(required, spend) * 1.1;
  const step = 10 ** Math.floor(Math.log10(top / 4));
  const tick = [1, 2, 2.5, 5, 10].map((m) => m * step).find((v) => v * 4 >= top) ?? step * 10;
  const max = tick * 4;
  const x = (i) => PL + (i * (W - PL - PR)) / 11;
  const y = (v) => PT + (1 - v / max) * (H - PT - PB);
  const pts = cumulative.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`Cumulative spend reaches ${euro(spend)} by September; the permit requirement is ${euro(required)}`}>
      {[0, 1, 2, 3, 4].map((k) => (
        <g key={k}>
          <line className="grid" x1={PL} x2={W - PR} y1={y(tick * k)} y2={y(tick * k)} />
          <text className="ax" x={PL - 8} y={y(tick * k) + 4} textAnchor="end">{euro(tick * k)}</text>
        </g>
      ))}
      {MONTHS.map((m, i) => <text key={m} className="ax" x={x(i)} y={H - 10} textAnchor="middle">{m}</text>)}
      <polyline className="spend" points={pts} />
      <line className="req" x1={PL} x2={W - PR} y1={y(required)} y2={y(required)} />
      <text className="lab cream" x={PL + 6} y={y(required) - 8}>Required proof {euro(required)}</text>
      <circle cx={x(11)} cy={y(spend)} r="5" className="enddot" />
      <text className="lab amber" x={x(11) - 10} y={y(spend) - 12} textAnchor="end">Spend {euro(spend)}</text>
    </svg>
  );
};

const toNum = (v) => { const n = parseFloat(v); return Number.isFinite(n) && n > 0 ? n : 0; };

const Funds = () => {
  const [form, setForm] = useState({ rent: '419', living: '900', insured: true });
  const r = computeFunds({ rent: toNum(form.rent), living: toNum(form.living), insured: form.insured }, FUNDS);
  const gap = r.required - r.spend;

  return (
    <section className="section" id="funds">
      <div className="rail">
        <SectionHead
          title="Proof of funds and first-year costs"
          lede="The permit needs proof you can cover the whole year, and the figure depends on your rent. Compare that requirement with what you are likely to spend."
          note="Figures from one student's research. Confirm with OeAD before relying on them."
        />
        <div className="tool">
          <div className="card">
            <label className="field"><span>Monthly rent (€)</span>
              <input type="number" min="0" value={form.rent} onChange={(e) => setForm({ ...form, rent: e.target.value })} />
            </label>
            <label className="field"><span>Monthly living costs, rent included (€)</span>
              <input type="number" min="0" step="10" value={form.living} onChange={(e) => setForm({ ...form, living: e.target.value })} />
            </label>
            <label className="check">
              <input type="checkbox" checked={form.insured} onChange={(e) => setForm({ ...form, insured: e.target.checked })} />
              Add student health insurance ({euroCents(FUNDS.insurance)} / month)
            </label>
          </div>
          <div className="card" aria-live="polite">
            <div className="kpis">
              <div className="kpi"><span>Funds to show for the year</span><b>{euro(r.required)}</b><small>{euroCents(r.monthly)} a month</small></div>
              <div className="kpi"><span>Rent above allowance</span><b>{euroCents(r.over)}</b><small>added to each month</small></div>
              <div className="kpi"><span>Estimated year-one spend</span><b>{euro(r.spend)}</b>
                <small>{gap >= 0 ? `${euro(gap)} below the requirement` : `${euro(-gap)} above the requirement`}</small></div>
            </div>
            <Chart cumulative={r.cumulative} required={r.required} spend={r.spend} />
            <p className="note">Spend includes tuition ({euroCents(FUNDS.tuition)}) and the ÖH fee ({euroCents(FUNDS.oeh)}) at the start of each semester, which is why the line steps in October and March.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Funds;
