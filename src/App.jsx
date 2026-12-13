import Header from './components/Header.jsx';
import Timeline from './components/Timeline.jsx';
import Funds from './components/Funds.jsx';
import Work from './components/Work.jsx';
import Guides from './components/Guides.jsx';
import HousingTraps from './components/HousingTraps.jsx';
import Templates from './components/Templates.jsx';
import Footer from './components/Footer.jsx';

const App = () => (
  <>
    <Header />
    <main>
      <Timeline />
      <Funds />
      <Work />
      <Guides />
      <HousingTraps />
      <Templates />
    </main>
    <Footer />
  </>
);

export default App;
