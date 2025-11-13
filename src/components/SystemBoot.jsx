// src/components/SystemBoot.jsx
import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const SystemBoot = ({ onBootComplete }) => {
  const [progress, setProgress] = useState(0)
  const [currentLog, setCurrentLog] = useState('')

  const bootLogs = [
    "Initializing MISSION OS v2.0...",
    "Loading AI Core modules...",
    "Booting neural interfaces...",
    "Calibrating motion sensors...",
    "Establishing quantum connection...",
    "System ready. Welcome, Mission."
  ]

  useEffect(() => {
    let currentIndex = 0
    const interval = setInterval(() => {
      if (currentIndex < bootLogs.length) {
        setCurrentLog(bootLogs[currentIndex])
        setProgress((currentIndex + 1) * (100 / bootLogs.length))
        currentIndex++
      } else {
        clearInterval(interval)
        setTimeout(onBootComplete, 1000)
      }
    }, 800)

    return () => clearInterval(interval)
  }, [onBootComplete])

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="w-full max-w-2xl mx-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-green-400 text-glow font-mono">
            MISSION OS v2.0
          </h1>
        </motion.div>

        <div className="bg-gray-900 rounded-lg p-6 border border-green-400">
          <div className="font-mono text-green-400 text-sm mb-4 h-32 overflow-y-auto">
            <div>{currentLog}</div>
            <AnimatePresence>
              {currentLog && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="inline-block ml-2 animate-pulse"
                >
                  █
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="w-full bg-gray-800 rounded-full h-2">
            <motion.div
              className="bg-green-400 h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default SystemBoot