import { SOURCES, CHECKED } from '../../data/whyAustria.js';
import SourceLink from './SourceLink.jsx';

const WhyFooter = () => (
  <footer className="footer" id="sources">
    <div className="rail">
      <h2 className="sources-title">Sources</h2>
      <ul className="sources">
        {Object.keys(SOURCES).map((id) => <li key={id}><SourceLink id={id} /></li>)}
      </ul>
      <p><b>Not legal advice.</b> Figures checked {CHECKED}. Rules and amounts change every year, so confirm them with the official source before you apply.</p>
      <p>Notes on part-time jobs and German levels come from one student’s move to Leoben in 2026.</p>
      <p><a href="/guide.html">Open the Leoben guide</a></p>
      <p className="caption">Hero photo: Vienna by Leyre on Unsplash.</p>
      <p className="caption">We count visits with Vercel Web Analytics, which uses no cookies.</p>
    </div>
  </footer>
);

export default WhyFooter;
