
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Structure from './components/Structure';
import Location from './components/Location';
import CtaSection from './components/CtaSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsappButton from './components/WhatsappButton';

const App: React.FC = () => {
  return (
    <div className="bg-rivus-dark text-rivus-text-light min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Structure />
        <Location />
        <CtaSection />
        <Contact />
      </main>
      <Footer />
      <WhatsappButton />
    </div>
  );
};

export default App;
