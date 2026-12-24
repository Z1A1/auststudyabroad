import { LAST_VERIFIED } from '../data/content.js';

const Footer = () => (
  <footer className="footer">
    <div className="rail">
      <p><b>Not legal advice.</b> Rules and amounts change every year. Figures last verified {LAST_VERIFIED}; check OeAD and migration.gv.at before you rely on them.</p>
      <p>Examples come from one student's move to Montanuniversität Leoben in 2026.</p>
      <p><a href="/">Why Austria? Compare it with other countries</a></p>
      <p className="caption">Hero photo: Vienna by Leyre on Unsplash.</p>
      <p className="caption">We count visits with Vercel Web Analytics, which uses no cookies.</p>
    </div>
  </footer>
);

export default Footer;
