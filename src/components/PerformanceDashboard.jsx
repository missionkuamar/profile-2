// src/components/PerformanceDashboard.jsx
import React from 'react'
import { motion } from 'framer-motion'

const PerformanceDashboard = () => {
  const metrics = [
    { label: "Projects Completed", value: "50+", change: "+15%", trend: "up" },
    { label: "Code Contributions", value: "1.2K", change: "+32%", trend: "up" },
    { label: "AI Models Trained", value: "25", change: "+8%", trend: "up" },
    { label: "Client Satisfaction", value: "98%", change: "+5%", trend: "up" }
  ]

  const growthData = [
    { month: 'Jan', projects: 5, growth: 120 },
    { month: 'Feb', projects: 8, growth: 180 },
    { month: 'Mar', projects: 12, growth: 240 },
    { month: 'Apr', projects: 18, growth: 320 },
    { month: 'May', projects: 25, growth: 410 },
    { month: 'Jun', projects: 35, growth: 520 }
  ]

  return (
    <section className="min-h-screen py-20 bg-black/70">
      <div className="container mx-auto px-6">
        <motion.h2 
          className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Performance Metrics
        </motion.h2>

        <motion.p 
          className="text-center text-gray-400 mb-12 text-lg"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Data-driven results and growth trajectory
        </motion.p>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 border border-gray-700 hover:border-orange-400 transition-all duration-300"
            >
              <div className="text-3xl font-bold text-white mb-2">
                {metric.value}
              </div>
              <div className="text-gray-400 text-sm mb-2">
                {metric.label}
              </div>
              <div className={`text-sm ${
                metric.trend === 'up' ? 'text-green-400' : 'text-red-400'
              }`}>
                {metric.change} this year
              </div>
            </motion.div>
          ))}
        </div>

        {/* Growth Chart */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-gray-900/50 rounded-xl p-8 border border-gray-700"
        >
          <h3 className="text-2xl font-bold text-orange-300 mb-6 text-center">
            Growth Timeline
          </h3>
          
          <div className="relative">
            {/* Timeline */}
            <div className="flex justify-between items-end h-48">
              {growthData.map((data, index) => (
                <div key={data.month} className="flex flex-col items-center">
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: `${data.growth / 6}px` }}
                    transition={{ duration: 1, delay: index * 0.2 }}
                    className="w-8 bg-gradient-to-t from-orange-500 to-red-500 rounded-t-lg mb-2"
                  />
                  <div className="text-gray-400 text-sm">{data.month}</div>
                  <div className="text-orange-400 font-semibold">{data.projects}</div>
                </div>
              ))}
            </div>
            
            {/* Growth Line */}
            <div className="absolute bottom-16 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-500 to-red-500" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default PerformanceDashboard