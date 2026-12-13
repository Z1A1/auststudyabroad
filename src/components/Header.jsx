import { NAV, FACTS, FEATURES } from '../data/content.js';
import { ArrowCircle } from './ui.jsx';

const Header = () => (
  <header className="hero" id="top">
    <nav className="topnav" aria-label="Sections">
      <div className="rail topnav-inner">
        <a className="brand" href="#top">Leoben Landing</a>
        <div className="navlinks">
          {NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
        </div>
        <div className="navcta">
          <a className="btn btn-outline" href="#guides">Guides</a>
          <a className="btn btn-amber" href="#timeline">Check my timeline</a>
        </div>
      </div>
    </nav>

    <div className="rail hero-body">
      <div className="hero-copy">
        <span className="badge">Built from one real move to Leoben</span>
        <h1>Moving to Austria as a non-EU student? Know what happens before it happens.</h1>
        <p>
          Official sites list the rules. This guide adds the parts that catch people out: permit timing,
          rent that starts before you arrive, and jobs you can actually get at your German level.
        </p>
        <div className="cta-row">
          <a className="btn btn-amber" href="#timeline">Check my permit timeline</a>
          <ArrowCircle href="#timeline" label="Go to the permit timeline" />
          <a className="btn btn-outline" href="#funds">Calculate funds</a>
        </div>
      </div>
      <aside className="facts" aria-label="Key numbers">
        <h2>Numbers students ask about first</h2>
        <dl>
          {FACTS.map((f) => (
            <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
          ))}
        </dl>
      </aside>
    </div>

    <div className="rail features">
      {FEATURES.map((f, i) => (
        <div className="feature" key={f.title}>
          <span className="icon-ring" aria-hidden="true">{i + 1}</span>
          <h3>{f.title}</h3>
          <p>{f.body}</p>
        </div>
      ))}
    </div>
  </header>
);

export default Header;
