// Small shared pieces from Design.md: the amber arrow circle and the section headline block.
export const ArrowCircle = ({ href, label }) => (
  <a className="arrow-circle" href={href} aria-label={label}>
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path d="M4 12 12 4M6 4h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  </a>
);

export const SectionHead = ({ title, lede, note }) => (
  <div className="section-head">
    <h2>{title}</h2>
    {lede && <p className="lede">{lede}</p>}
    {note && <span className="badge">{note}</span>}
  </div>
);
