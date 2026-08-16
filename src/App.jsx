import React from 'react';
import BackgroundGlows from './components/BackgroundGlows';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import JourneyAchievements from './components/JourneyAchievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#0a0a0f] text-[#e5e5e5] font-sans selection:bg-[#8b5cf6] selection:text-white">
      {/* Floating Ambient Purple Blobs Canvas */}
      <BackgroundGlows />

      {/* Navigation Header */}
      <Navbar />

      {/* Main Single Page Content */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <JourneyAchievements />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
