import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Zap, Target } from 'lucide-react';

const ImpactCharts: React.FC = () => {
  const metrics = [
    {
      icon: TrendingUp,
      value: '300%',
      label: 'Content Reach Growth',
      description: 'Through AI-powered optimization and distribution',
      color: '#00f0ff'
    },
    {
      icon: Users,
      value: '10K+',
      label: 'Users Impacted',
      description: 'Across various platforms and applications',
      color: '#8b5cf6'
    },
    {
      icon: Zap,
      value: '25+',
      label: 'Projects Deployed',
      description: 'Production-ready applications and systems',
      color: '#ec4899'
    },
    {
      icon: Target,
      value: '95%',
      label: 'Client Satisfaction',
      description: 'Based on project delivery and results',
      color: '#0066ff'
    }
  ];

  const growthData = [
    { year: '2020', projects: 5, revenue: 10 },
    { year: '2021', projects: 12, revenue: 25 },
    { year: '2022', projects: 18, revenue: 45 },
    { year: '2023', projects: 25, revenue: 75 }
  ];

  return (
    <section id="impact" className="min-h-screen py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <motion.h2 
          className="text-5xl md:text-6xl font-bold font-space-grotesk text-center mb-4 text-shimmer"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Career Impact Dashboard
        </motion.h2>
        
        <motion.p 
          className="text-xl text-cyber-cyan text-center mb-12 max-w-3xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Quantifiable results and measurable impact across all projects and initiatives
        </motion.p>

        {/* Key Metrics */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={metric.label}
                className="holographic-card rounded-2xl p-6 text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.05 }}
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center" style={{ backgroundColor: `${metric.color}20` }}>
                  <Icon className="w-8 h-8" style={{ color: metric.color }} />
                </div>
                <div className="text-3xl font-bold mb-2" style={{ color: metric.color }}>
                  {metric.value}
                </div>
                <div className="text-lg font-semibold text-cyber-cyan mb-2">
                  {metric.label}
                </div>
                <div className="text-sm text-gray-400">
                  {metric.description}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Growth Chart */}
          <motion.div
            className="holographic-card rounded-2xl p-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <h3 className="text-2xl font-bold font-space-grotesk text-cyber-cyan mb-6">
              Growth Trajectory
            </h3>
            
            <div className="space-y-4">
              {growthData.map((data, index) => (
                <motion.div
                  key={data.year}
                  className="flex items-center justify-between"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <span className="text-cyber-cyan font-semibold w-16">{data.year}</span>
                  
                  <div className="flex-1 mx-4">
                    <div className="flex items-center justify-between text-sm text-gray-400 mb-1">
                      <span>Projects: {data.projects}</span>
                      <span>Revenue: ${data.revenue}K</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-3">
                      <motion.div
                        className="h-3 rounded-full bg-gradient-to-r from-cyber-cyan to-cyber-purple"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(data.projects / 25) * 100}%` }}
                        transition={{ duration: 1, delay: index * 0.2 }}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-cyber-cyan/10 rounded-xl">
              <div className="text-cyber-cyan font-semibold">📈 400% Growth in 3 Years</div>
              <div className="text-sm text-gray-400">Consistent year-over-year improvement in project scale and impact</div>
            </div>
          </motion.div>

          {/* Skills Impact */}
          <motion.div
            className="holographic-card rounded-2xl p-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <h3 className="text-2xl font-bold font-space-grotesk text-cyber-cyan mb-6">
              Technology Impact
            </h3>

            <div className="space-y-4">
              {[
                { skill: 'React/TypeScript', impact: 95, projects: 20 },
                { skill: 'Node.js/Python', impact: 88, projects: 18 },
                { skill: 'AI/ML Integration', impact: 85, projects: 12 },
                { skill: 'Cloud Architecture', impact: 82, projects: 15 }
              ].map((tech, index) => (
                <motion.div
                  key={tech.skill}
                  className="space-y-2"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="flex justify-between text-sm">
                    <span className="text-cyber-cyan font-semibold">{tech.skill}</span>
                    <span className="text-gray-400">{tech.projects} projects</span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-2">
                    <motion.div
                      className="h-2 rounded-full bg-gradient-to-r from-cyber-purple to-cyber-pink"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${tech.impact}%` }}
                      transition={{ duration: 1, delay: index * 0.2 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
              <div className="text-center p-3 bg-cyber-purple/10 rounded-xl">
                <div className="text-lg font-bold text-cyber-purple">15+</div>
                <div className="text-gray-400">Technologies</div>
              </div>
              <div className="text-center p-3 bg-cyber-pink/10 rounded-xl">
                <div className="text-lg font-bold text-cyber-pink">98%</div>
                <div className="text-gray-400">Success Rate</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ROI Statement */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <div className="holographic-card rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold font-space-grotesk text-cyber-cyan mb-4">
              Demonstrated Value Delivery
            </h3>
            <p className="text-lg text-gray-300 mb-4">
              Every project delivers measurable business outcomes, from increased efficiency to revenue growth.
            </p>
            <div className="text-cyber-cyan font-semibold text-xl">
              Ready to deliver similar results for your organization
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ImpactCharts;