import { StrictMode } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { Analytics } from '@vercel/analytics/react';
import WhyAustria from './WhyAustria.jsx';
import './styles.css';
import './styles-sections.css';
import './styles-why.css';

// flushSync draws the page before the browser looks for the #section in the address, so links from other pages land correctly.
flushSync(() => createRoot(document.getElementById('root')).render(
  <StrictMode>
    <WhyAustria />
    <Analytics />
  </StrictMode>,
));
