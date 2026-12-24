import WhyNav from './components/why/WhyNav.jsx';
import WhyHero from './components/why/WhyHero.jsx';
import CompareTable from './components/why/CompareTable.jsx';
import { Strengths, Tradeoffs, Germany, Fit, Questions, NextSteps } from './components/why/WhySections.jsx';
import WhyFooter from './components/why/WhyFooter.jsx';

const WhyAustria = () => (
  <>
    <a className="skip-link" href="#main">Skip to main content</a>
    <WhyNav />
    <WhyHero />
    <main id="main">
      <CompareTable />
      <Strengths />
      <Tradeoffs />
      <Germany />
      <Fit />
      <Questions />
      <NextSteps />
    </main>
    <WhyFooter />
  </>
);

export default WhyAustria;
