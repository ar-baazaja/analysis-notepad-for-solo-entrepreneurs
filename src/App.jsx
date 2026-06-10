import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Ticker from './components/Ticker';
import BentoFeatures from './components/BentoFeatures';
import DynamicContent from './components/DynamicContent';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <main className="pt-20">
        <Hero />
        <Ticker />
        <BentoFeatures />
        <DynamicContent />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
