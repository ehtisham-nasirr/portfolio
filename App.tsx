import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import AIChatBot from './components/AIChatBot';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen text-white selection:bg-neon-green selection:text-black font-sans">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <AIChatBot />
    </div>
  );
}

export default App;