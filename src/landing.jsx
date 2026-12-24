import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Analytics } from '@vercel/analytics/react';
import WhyAustria from './WhyAustria.jsx';
import './styles.css';
import './styles-sections.css';
import './styles-why.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <WhyAustria />
    <Analytics />
  </StrictMode>,
);
