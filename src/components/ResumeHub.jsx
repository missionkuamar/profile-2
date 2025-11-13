// src/components/ResumeHub.jsx
import React from 'react'
import { motion } from 'framer-motion'

const ResumeHub = () => {
  const experiences = [
    {
      role: "Senior AI Developer",
      company: "TechInnovate",
      period: "2023 - Present",
      description: "Leading AI integration projects and building intelligent web applications"
    },
    {
      role: "Full-Stack Developer",
      company: "DigitalCreations",
      period: "2021 - 2023",
      description: "Developed full-stack solutions with React, Node.js, and MongoDB"
    },
    {
      role: "Web Developer",
      company: "StartUpGrid",
      period: "2020 - 2021",
      description: "Built responsive web applications and implemented growth strategies"
    }
  ]

  const certifications = [
    { name: "AWS Certified Developer", issuer: "Amazon", year: "2023" },
    { name: "Google Cloud Professional", issuer: "Google", year: "2022" },
    { name: "React Expert Certification", issuer: "Meta", year: "2022" },
    { name: "AI Engineering Specialization", issuer: "DeepLearning.AI", year: "2023" }
  ]

  return (
    <section className="min-h-screen py-20 glass-effect">
      <div className="container mx-auto px-6">
        <motion.h2 
          className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Resume Hub
        </motion.h2>

        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <button className="px-8 py-4 bg-indigo-500 hover:bg-indigo-600 rounded-lg font-semibold text-white transition-all duration-300 hover:scale-105 mb-4 mr-4">
            Download PDF Resume
          </button>
          <button className="px-8 py-4 border-2 border-indigo-400 text-indigo-400 hover:bg-indigo-400 hover:text-white rounded-lg font-semibold transition-all duration-300">
            View Online Version
          </button>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Experience */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold text-blue-300 mb-8">Professional Journey</h3>
            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="bg-gray-800/30 rounded-lg p-6 border-l-4 border-blue-400 hover:bg-gray-800/50 transition-colors"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-xl font-semibold text-white">{exp.role}</h4>
                    <span className="text-blue-300 text-sm bg-blue-500/20 px-2 py-1 rounded">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-blue-400 font-medium mb-3">{exp.company}</p>
                  <p className="text-gray-300">{exp.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold text-indigo-300 mb-8">Certifications & Education</h3>
            <div className="grid gap-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="bg-gray-800/30 rounded-lg p-4 border border-indigo-400/30 hover:border-indigo-400 transition-colors"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-semibold text-white">{cert.name}</h4>
                      <p className="text-indigo-300 text-sm">{cert.issuer}</p>
                    </div>
                    <span className="text-gray-400 text-sm">{cert.year}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Skills Summary */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-8 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-xl p-6 border border-blue-400/30"
            >
              <h4 className="text-lg font-bold text-white mb-4">Technical Arsenal</h4>
              <div className="grid grid-cols-2 gap-3 text-sm">
                {['React/Next.js', 'Node.js/Express', 'Python/AI', 'MongoDB', 'Three.js', 'TailwindCSS', 'Firebase', 'AWS/GCP'].map(skill => (
                  <div key={skill} className="flex items-center">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mr-2" />
                    <span className="text-gray-300">{skill}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default ResumeHub