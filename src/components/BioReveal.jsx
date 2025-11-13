// src/components/BioReveal.jsx
import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { missionProfile, skills } from '../data/missionData'

const BioReveal = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section ref={ref} className="min-h-screen py-20 glass-effect">
      <div className="container mx-auto px-6">
        <motion.h2 
          className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          The Developer Behind The Code
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold mb-6 text-cyan-300">My Journey</h3>
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              From writing my first line of HTML to building AI-powered enterprise solutions, 
              my journey has been driven by curiosity and innovation. I believe in creating 
              technology that doesn't just solve problems, but inspires new possibilities.
            </p>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Today, I specialize in bridging the gap between cutting-edge AI and practical 
              web applications. My work focuses on creating intelligent systems that enhance 
              human creativity and productivity.
            </p>

            <div className="bg-gray-800/50 rounded-lg p-6 border-l-4 border-cyan-400">
              <h4 className="font-semibold text-cyan-300 mb-2">Current Focus</h4>
              <p className="text-gray-300">{missionProfile.currentFocus}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="text-2xl font-bold mb-8 text-cyan-300 text-center">Core Competencies</h3>
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="bg-gray-800/30 rounded-lg p-4 hover:bg-gray-800/50 transition-colors"
                >
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold text-gray-200">{skill.name}</span>
                    <span className="text-cyan-400">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <motion.div
                      className="h-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${skill.level}%` } : {}}
                      transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default BioReveal