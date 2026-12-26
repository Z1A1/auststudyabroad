import { StrictMode } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { Analytics } from '@vercel/analytics/react';
import UniversityPage from './UniversityPage.jsx';
import './styles.css';
import './styles-sections.css';
import './styles-why.css';

// Each university HTML file names its entry in src/data/universities.js.
const root = document.getElementById('root');

// flushSync draws the page before the browser looks for the #section in the address, so links from other pages land correctly.
flushSync(() => createRoot(root).render(
  <StrictMode>
    <UniversityPage id={root.dataset.university} />
    <Analytics />
  </StrictMode>,
));
