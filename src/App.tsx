import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import NavigationHUD from './components/NavigationHUD';
import HeroScene from './components/HeroScene';
import TimelineOrbs from './components/TimelineOrbs';
import SkillGalaxy from './components/SkillGalaxy';
import ProjectDashboard from './components/ProjectDashboard';
import AIDemoZone from './components/AIDemoZone';
import PhilosophySection from './components/PhilosophySection';
import ImpactCharts from './components/ImpactCharts';
import MissionAI from './components/MissionAI';
import BlogCube from './components/BlogCube';
import ContactPortal from './components/ContactPortal';
import OutroScene from './components/OutroScene';
import PerformanceMetrics from './components/PerformanceMetrics';

function App() {
  return (
    <div className="relative bg-cyber-black min-h-screen overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 cyber-grid opacity-20 z-0"></div>
      <div className="fixed inset-0 bg-gradient-to-br from-cyber-black via-purple-900/10 to-cyber-blue/10 z-0"></div>
      
      <NavigationHUD />
      <MissionAI />
      
      <AnimatePresence>
        <main className="relative z-10">
          <section id="hero">
            <HeroScene />
          </section>
          
          <section id="timeline">
            <TimelineOrbs />
          </section>
          
          <section id="skills">
            <SkillGalaxy />
          </section>
          
          <section id="projects">
            <ProjectDashboard />
          </section>
          
          <section id="ai">
            <AIDemoZone />
          </section>
          
          <section id="philosophy">
            <PhilosophySection />
          </section>
          
          <section id="impact">
            <ImpactCharts />
          </section>
          
          <section id="blog">
            <BlogCube />
          </section>
          
          <section id="contact">
            <ContactPortal />
          </section>
          
          <section id="outro">
            <OutroScene />
          </section>
        </main>
      </AnimatePresence>

      <PerformanceMetrics />
    </div>
  );
}

export default App;