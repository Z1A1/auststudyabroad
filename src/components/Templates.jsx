import { useState } from 'react';
import { TEMPLATES } from '../data/templates.js';
import { SectionHead } from './ui.jsx';

const Templates = () => {
  const [current, setCurrent] = useState(0);
  const [status, setStatus] = useState('');
  const text = TEMPLATES[current]?.text ?? '';

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('Copied.');
    } catch {
      setStatus('Copy failed. Select the text and press Ctrl+C.');
    }
  };

  return (
    <section className="section" id="templates">
      <div className="rail">
        <SectionHead title="Email templates" lede="Ready to adapt. Replace the bracketed parts and send from your own email." />
        <div className="seg" role="tablist" aria-label="Templates">
          {TEMPLATES.map((t, i) => (
            <button key={t.name} type="button" role="tab" aria-selected={i === current}
              onClick={() => { setCurrent(i); setStatus(''); }}>{t.name}</button>
          ))}
        </div>
        <div className="card">
          <textarea className="tpl" readOnly rows={14} value={text} aria-label="Template text" />
          <div className="cta-row">
            <button className="btn btn-amber" type="button" onClick={copy}>Copy text</button>
            <span className="note" role="status">{status}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Templates;
