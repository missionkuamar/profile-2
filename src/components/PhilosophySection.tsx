import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Zap, Users, Rocket } from 'lucide-react';

const PhilosophySection: React.FC = () => {
  const principles = [
    {
      icon: Zap,
      title: 'Innovation',
      description: 'Pushing boundaries with cutting-edge technology and creative solutions',
      color: '#00f0ff'
    },
    {
      icon: Heart,
      title: 'Empathy',
      description: 'Building products that understand and serve real human needs',
      color: '#ec4899'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Great things happen when diverse minds work together',
      color: '#8b5cf6'
    },
    {
      icon: Rocket,
      title: 'Scalability',
      description: 'Architecting systems that grow seamlessly with user demand',
      color: '#0066ff'
    }
  ];

  return (
    <section id="philosophy" className="min-h-screen py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          className="text-5xl md:text-6xl font-bold font-space-grotesk text-center mb-4 text-shimmer"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          The Mind of Mission
        </motion.h2>
        
        <motion.p 
          className="text-xl text-cyber-cyan text-center mb-12 max-w-3xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          I don't just code. I engineer emotion, automate creativity, and teach AI how to feel.
        </motion.p>

        {/* Principles Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {principles.map((principle, index) => {
            const Icon = principle.icon;
            return (
              <motion.div
                key={principle.title}
                className="holographic-card rounded-2xl p-8"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center"
                    style={{ backgroundColor: `${principle.color}20`, border: `2px solid ${principle.color}` }}
                  >
                    <Icon className="w-8 h-8" style={{ color: principle.color }} />
                  </div>
                  <h3 className="text-2xl font-bold font-space-grotesk" style={{ color: principle.color }}>
                    {principle.title}
                  </h3>
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  {principle.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Philosophy Statement */}
        <motion.div
          className="text-center max-w-4xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <motion.div
            className="holographic-card rounded-2xl p-12 relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            {/* Floating elements */}
            <motion.div
              className="absolute top-4 left-4 text-cyber-cyan text-lg font-bold"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              Innovation
            </motion.div>
            <motion.div
              className="absolute top-4 right-4 text-cyber-purple text-lg font-bold"
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
            >
              Automation
            </motion.div>
            <motion.div
              className="absolute bottom-4 left-4 text-cyber-pink text-lg font-bold"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, delay: 2 }}
            >
              Empathy
            </motion.div>
            <motion.div
              className="absolute bottom-4 right-4 text-cyber-blue text-lg font-bold"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, delay: 3 }}
            >
              Scalability
            </motion.div>

            <h3 className="text-3xl md:text-4xl font-bold font-space-grotesk text-cyber-cyan mb-6">
              Engineering with Purpose
            </h3>
            <p className="text-xl text-gray-300 leading-relaxed mb-6">
              Every line of code I write is driven by a deeper purpose: to create technology that enhances human potential, 
              fosters connection, and builds a better future. I believe that the most powerful applications are those that 
              understand not just what users do, but why they do it.
            </p>
            <p className="text-lg text-cyber-cyan font-semibold">
              Building the future, one meaningful interaction at a time.
            </p>
          </motion.div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <motion.button
            className="px-8 py-4 bg-gradient-to-r from-cyber-cyan to-cyber-blue text-cyber-black font-semibold rounded-full hover:shadow-2xl hover:shadow-cyber-cyan/50 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Let's Build Something Amazing Together
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default PhilosophySection;