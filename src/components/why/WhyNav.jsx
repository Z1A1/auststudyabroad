import { WHY_NAV } from '../../data/whyAustria.js';

// Links are absolute, so they work from the landing page and from the university pages.
const current = (href) => (window.location.pathname === href ? 'page' : undefined);
const sectionLinks = WHY_NAV.map((n) => <a key={n.href} href={n.href} aria-current={current(n.href)}>{n.label}</a>);

// Sits outside the hero header so it stays sticky for the whole page.
// Small screens get the same links in a native popover, which handles Escape and outside clicks.
const WhyNav = () => (
  <nav className="topnav" aria-label="Universities">
    <div className="rail topnav-inner">
      <a className="ribbon" href="/#top">why<br />Austria!</a>
      <div className="navlinks">{sectionLinks}</div>
      <div className="navcta">
        <button type="button" className="btn btn-outline menu-btn" popoverTarget="section-menu">Menu</button>
        <a className="btn btn-amber" href="/guide.html">Open the guide</a>
      </div>
      <div className="section-menu" id="section-menu" popover="auto" onClick={(e) => e.target.closest('a') && e.currentTarget.hidePopover()}>
        {sectionLinks}
        <a href="/guide.html">Open the guide</a>
      </div>
    </div>
  </nav>
);

export default WhyNav;
