import React from 'react';
import { motion } from 'framer-motion';
import { Code, Globe, Brain, TrendingUp, Wrench, Award } from 'lucide-react';

interface TimelineEvent {
  id: string;
  title: string;
  description: string;
  year: string;
  icon: React.ComponentType<any>;
  color: string;
}

const timelineEvents: TimelineEvent[] = [
  // ⭐ Early 2024 — Beginning of Full-Stack Journey
  {
    id: '1',
    title: 'Portfolio Profile v4',
    description: 'Simple fast-loading developer portfolio.',
    year: 'Early 2024',
    icon: Code,
    color: '#00D4FF'
  },
  {
    id: '2',
    title: 'Portfolio Profile v5',
    description: 'Clean and minimal portfolio template for developers.',
    year: 'Mid 2024',
    icon: Code,
    color: '#00D4FF'
  },
  {
    id: '3',
    title: 'Portfolio Profile v6',
    description: 'Feature-rich portfolio with micro-animations and sections.',
    year: 'Mid 2024',
    icon: Code,
    color: '#00D4FF'
  },
  // ⭐ Late 2024 — Mastering Tools (Tailwind, Redux, Cloudinary, Routing)
  {
    id: '4',
    title: 'Portfolio Profile v8',
    description: 'A premium modern portfolio website with animations.',
    year: 'Late 2024',
    icon: Globe,
    color: '#8B5CF6'
  },
  {
    id: '5',
    title: 'HooBank FinTech UI',
    description: 'Modern banking landing page with gradients & animations.',
    year: 'Late 2024',
    icon: TrendingUp,
    color: '#8B5CF6'
  },
  {
    id: '6',
    title: 'React Admin Dashboard',
    description: 'Analytics dashboard with charts & stats.',
    year: 'Late 2024',
    icon: Wrench,
    color: '#8B5CF6'
  },
  // ⭐ Early 2025 — AI + Automation Stage
  {
    id: '7',
    title: 'AI Chatbot Platform',
    description: 'Fully responsive AI chat app using MERN & OpenAI.',
    year: 'Early 2025',
    icon: Brain,
    color: '#EC4899'
  },
  // ⭐ Mid 2025 — Real-World FullStack Deployments
  {
    id: '8',
    title: 'Instagram Clone',
    description: 'A full-featured social media platform built with MERN.',
    year: 'Mid 2025',
    icon: Award,
    color: '#F59E0B'
  },
  {
    id: '9',
    title: 'Job Portal Platform',
    description: 'A MERN-based job portal for recruiters & job seekers.',
    year: 'Mid 2025',
    icon: Award,
    color: '#F59E0B'
  },
  {
    id: '10',
    title: 'Real-Time Chat Web App',
    description: 'A live chat app using MERN + Socket.io.',
    year: 'Mid 2025',
    icon: Award,
    color: '#F59E0B'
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
            <div className="text-3xl font-bold text-cyber-cyan mb-2">1+</div>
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