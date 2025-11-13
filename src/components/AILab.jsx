// src/components/AILab.jsx
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { aiCreations } from '../data/missionData'

const AILab = () => {
  const [activeDemo, setActiveDemo] = useState(null)

  return (
    <section className="min-h-screen py-20 bg-gradient-to-br from-purple-900/20 to-blue-900/20">
      <div className="container mx-auto px-6">
        <motion.h2 
          className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          AI Innovation Lab
        </motion.h2>

        <motion.p 
          className="text-center text-gray-400 mb-12 text-lg"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Experimenting with the future of artificial intelligence and creative technology
        </motion.p>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {aiCreations.map((creation, index) => (
            <motion.div
              key={creation.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-gray-900/50 rounded-xl p-6 border border-gray-700 hover:border-green-400 transition-all duration-300 group"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-bold text-white group-hover:text-green-300 transition-colors">
                  {creation.title}
                </h3>
                <span className="px-2 py-1 bg-green-500/20 text-green-300 text-xs rounded">
                  {creation.type}
                </span>
              </div>
              
              <p className="text-gray-400 mb-4">
                {creation.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {creation.tools.map(tool => (
                  <span key={tool} className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded">
                    {tool}
                  </span>
                ))}
              </div>
              
              <button 
                onClick={() => setActiveDemo(creation)}
                className="w-full py-3 bg-green-500/20 text-green-300 rounded-lg font-semibold hover:bg-green-500/30 transition-colors border border-green-500/30"
              >
                Try Demo
              </button>
            </motion.div>
          ))}
        </div>

        {/* AI Demo Area */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-gray-900/30 rounded-xl p-8 border border-cyan-500/30"
        >
          <h3 className="text-2xl font-bold text-cyan-300 text-center mb-6">
            Live AI Playground
          </h3>
          
          <div className="max-w-2xl mx-auto">
            <div className="bg-black/50 rounded-lg p-6 mb-6">
              <div className="font-mono text-green-400 text-sm h-32 overflow-y-auto">
                <div>AI System: Ready</div>
                <div>Model: GPT-4 Turbo</div>
                <div>Status: Awaiting input...</div>
              </div>
            </div>
            
            <div className="flex space-x-4">
              <input
                type="text"
                placeholder="Ask AI to generate something..."
                className="flex-1 px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400"
              />
              <button className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 rounded-lg font-semibold transition-colors">
                Generate
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default AILab