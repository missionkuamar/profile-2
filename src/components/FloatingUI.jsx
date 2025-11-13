// src/components/FloatingUI.jsx
import React from 'react'
import { motion } from 'framer-motion'

const FloatingUI = ({ theme, onThemeChange, onAIAssistantToggle }) => {
  const themes = [
    { id: 'dark-cyber', name: 'Dark Cyber', color: 'bg-cyan-500' },
    { id: 'soft-aurora', name: 'Soft Aurora', color: 'bg-purple-500' },
    { id: 'carbon-pro', name: 'Carbon Pro', color: 'bg-gray-500' }
  ]

  return (
    <div className="fixed top-6 right-6 z-40 flex flex-col space-y-4">
      {/* Theme Selector */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-gray-900/80 backdrop-blur-lg rounded-lg p-3 border border-gray-700"
      >
        <div className="text-xs text-gray-400 mb-2">THEME</div>
        <div className="flex space-x-2">
          {themes.map(themeOption => (
            <button
              key={themeOption.id}
              onClick={() => onThemeChange(themeOption.id)}
              className={`w-6 h-6 rounded-full ${themeOption.color} ${
                theme === themeOption.id ? 'ring-2 ring-white' : 'opacity-50'
              } transition-all duration-300`}
              title={themeOption.name}
            />
          ))}
        </div>
      </motion.div>

      {/* AI Assistant Toggle */}
      <motion.button
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        onClick={onAIAssistantToggle}
        className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg transition-all duration-300 hover:scale-110"
        title="AI Assistant"
      >
        <span className="text-lg">AI</span>
      </motion.button>

      {/* Scroll Progress */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gray-900/80 backdrop-blur-lg rounded-lg p-3 border border-gray-700"
      >
        <div className="text-xs text-gray-400 mb-1">EXPLORED</div>
        <div className="w-20 bg-gray-700 rounded-full h-1">
          <motion.div
            className="h-1 bg-cyan-400 rounded-full"
            initial={{ width: '0%' }}
            animate={{ width: '65%' }}
            transition={{ duration: 2, delay: 1 }}
          />
        </div>
      </motion.div>
    </div>
  )
}

export default FloatingUI