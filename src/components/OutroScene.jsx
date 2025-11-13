// src/components/OutroScene.jsx
import React from 'react'
import { motion } from 'framer-motion'

const OutroScene = () => {
  return (
    <section className="min-h-screen py-20 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-900/20 to-black">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-500/10 via-transparent to-transparent" />
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-cyan-400 text-2xl"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              y: [0, -100, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          >
            {['</>', '{ }', 'AI', '⚡', 'λ'][i % 5]}
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <motion.h2 
            className="text-5xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent"
            initial={{ scale: 0.5 }}
            whileInView={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.5 }}
          >
            Thank You
          </motion.h2>

          <motion.p 
            className="text-xl md:text-2xl text-cyan-300 mb-8 text-glow"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            For exploring my digital universe
          </motion.p>

          <motion.p 
            className="text-lg text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            This is just the beginning. The future holds infinite possibilities where 
            artificial intelligence, creative technology, and human innovation converge 
            to create experiences we can only imagine today.
          </motion.p>

          <motion.div
            className="bg-gray-900/50 rounded-2xl p-8 border border-cyan-400/30 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 2 }}
          >
            <div className="font-mono text-cyan-400 text-sm mb-4">
              <div>MISSION OS: Session complete</div>
              <div>Next innovation cycle initialized...</div>
              <div>See you in the future.</div>
            </div>
            
            <motion.div
              className="w-full bg-gray-800 rounded-full h-2"
              initial={{ width: '0%' }}
              whileInView={{ width: '100%' }}
              transition={{ duration: 3, delay: 2.5 }}
            >
              <div className="h-2 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full" />
            </motion.div>
          </motion.div>

          <motion.div
            className="mt-12 text-gray-500 text-sm"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 3 }}
          >
            © 2024 Mission Kumar | Built with ⚡ Vite + ❤️ AI | MISSION OS v2.0
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default OutroScene