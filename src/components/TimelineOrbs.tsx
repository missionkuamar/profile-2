import React from 'react';
import { motion } from 'framer-motion';
import { Code, Globe, Brain, TrendingUp } from 'lucide-react';

interface TimelineEvent {
  id: string;
  title: string;
  description: string;
  year: string;
  icon: React.ComponentType<any>;
  color: string;
}

const timelineEvents: TimelineEvent[] = [
  {
    id: '1',
    title: 'Coding Journey Begins',
    description: 'Started with web development fundamentals, building first websites and learning core programming concepts.',
    year: '2019',
    icon: Code,
    color: '#00f0ff'
  },
  {
    id: '2',
    title: 'First Production Projects',
    description: 'Deployed full-stack applications for real clients, focusing on React, Node.js, and modern web technologies.',
    year: '2020',
    icon: Globe,
    color: '#0066ff'
  },
  {
    id: '3',
    title: 'AI & Automation Focus',
    description: 'Started integrating AI/ML into applications, building content automation systems and intelligent features.',
    year: '2021',
    icon: Brain,
    color: '#8b5cf6'
  },
  {
    id: '4',
    title: 'Senior Level Expertise',
    description: 'Leading complex projects, mentoring developers, and architecting scalable systems for enterprise clients.',
    year: '2022-Present',
    icon: TrendingUp,
    color: '#ec4899'
  }
];

const TimelineOrbs: React.FC = () => {
  return (
    <section id="timeline" className="min-h-screen py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          className="text-5xl md:text-6xl font-bold font-space-grotesk text-center mb-4 text-shimmer"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          The Origin Timeline
        </motion.h2>
        
        <motion.p 
          className="text-xl text-cyber-cyan text-center mb-12 max-w-3xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          My journey from beginner to senior developer, marked by continuous learning and innovation
        </motion.p>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-cyber-cyan via-cyber-purple to-cyber-pink"></div>
          
          {/* Timeline Events */}
          <div className="space-y-12">
            {timelineEvents.map((event, index) => {
              const Icon = event.icon;
              const isEven = index % 2 === 0;
              
              return (
                <motion.div
                  key={event.id}
                  className={`flex items-center justify-between gap-8 ${
                    isEven ? 'flex-row' : 'flex-row-reverse'
                  }`}
                  initial={{ opacity: 0, x: isEven ? -100 : 100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                >
                  {/* Content */}
                  <div className={`w-5/12 ${isEven ? 'text-right' : 'text-left'}`}>
                    <motion.div
                      className="holographic-card rounded-2xl p-6"
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className={`flex items-center gap-3 mb-3 ${isEven ? 'flex-row-reverse' : 'flex-row'}`}>
                        <div 
                          className="w-12 h-12 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: `${event.color}20`, border: `2px solid ${event.color}` }}
                        >
                          <Icon className="w-6 h-6" style={{ color: event.color }} />
                        </div>
                        <h3 className="text-xl font-bold font-space-grotesk" style={{ color: event.color }}>
                          {event.title}
                        </h3>
                      </div>
                      <p className="text-gray-300 mb-2">{event.description}</p>
                      <div className="text-cyber-cyan font-semibold">{event.year}</div>
                    </motion.div>
                  </div>

                  {/* Timeline Node */}
                  <div className="relative z-10">
                    <motion.div
                      className="w-6 h-6 rounded-full border-4 border-cyber-black"
                      style={{ backgroundColor: event.color }}
                      whileHover={{ scale: 1.5 }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>

                  {/* Empty spacer for alignment */}
                  <div className="w-5/12"></div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="holographic-card rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-cyber-cyan mb-2">4+</div>
            <div className="text-sm text-gray-400">Years Experience</div>
          </div>
          <div className="holographic-card rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-cyber-purple mb-2">25+</div>
            <div className="text-sm text-gray-400">Projects</div>
          </div>
          <div className="holographic-card rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-cyber-pink mb-2">15+</div>
            <div className="text-sm text-gray-400">Technologies</div>
          </div>
          <div className="holographic-card rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-cyber-blue mb-2">10+</div>
            <div className="text-sm text-gray-400">Happy Clients</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TimelineOrbs;