// src/App.jsx
import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SystemBoot from './components/SystemBoot'
import HeroOS from './components/HeroOS'
import BioReveal from './components/BioReveal'
import ProjectMatrix from './components/ProjectMatrix'
import AILab from './components/AILab'
import PerformanceDashboard from './components/PerformanceDashboard'
import ResumeHub from './components/ResumeHub'
import TestimonialSphere from './components/TestimonialSphere'
import ContactOrb from './components/ContactOrb'
import OutroScene from './components/OutroScene'
import FloatingUI from './components/FloatingUI'
import DebugAssistant from './components/DebugAssistant'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import './index.css'

function App() {
  const [systemReady, setSystemReady] = useState(false)
  const [activeTheme, setActiveTheme] = useState('dark-cyber')
  const [debugMode, setDebugMode] = useState(false)
  const [aiAssistantOpen, setAiAssistantOpen] = useState(false)

  useSmoothScroll()

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.ctrlKey && e.key === 'd') {
        e.preventDefault()
        setDebugMode(!debugMode)
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [debugMode])

  if (!systemReady) {
    return <SystemBoot onBootComplete={() => setSystemReady(true)} />
  }

  return (
    <div className={`mission-os ${activeTheme}`}>
      <AnimatePresence>
        {debugMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="debug-overlay fixed inset-0 pointer-events-none z-50"
          >
            <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded text-sm">
              DEV MODE ACTIVE
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <FloatingUI
        theme={activeTheme}
        onThemeChange={setActiveTheme}
        onAIAssistantToggle={() => setAiAssistantOpen(!aiAssistantOpen)}
      />

      <AnimatePresence>
        {aiAssistantOpen && (
          <DebugAssistant onClose={() => setAiAssistantOpen(false)} />
        )}
      </AnimatePresence>

      <div className="sections-container">
        <HeroOS />
        <BioReveal />
        <ProjectMatrix />
        <AILab />
        <PerformanceDashboard />
        <ResumeHub />
        <TestimonialSphere />
        <ContactOrb />
        <OutroScene />
      </div>
    </div>
  )
}

export default App