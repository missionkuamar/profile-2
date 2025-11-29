import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Zap, Users, TrendingUp } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  image: string;
  metrics: {
    performance: number;
    users: string;
    growth: number;
  };
  category: 'ai' | 'web' | 'mobile' | 'fullstack';
  featured: boolean;
}

const projects: Project[] = [
  {
    id: '1',
    title: 'AI Chatbot Platform',
    description: 'Fully responsive AI chat application built with MERN, OpenAI, Context API & Tailwind CSS',
    longDescription:
      'A fully responsive AI chatbot built on the MERN stack that integrates OpenAI for natural language conversations. The frontend uses React with Context API for global state management and Tailwind CSS for modern, responsive UI. The backend is powered by Node.js and Express, with MongoDB for storing conversations and user data. The app supports smooth chat experience, loading states, and scalable API architecture for future features and multi-user support.',
    technologies: [
      'MERN Stack',
      'React',
      'Context API',
      'JavaScript',
      'Node.js',
      'Express',
      'MongoDB',
      'OpenAI',
      'Tailwind CSS'
    ],
    githubUrl: 'https://github.com/missionkuamar/chat-boat',
    liveUrl: 'https://chat-boat-jfcy.onrender.com/',
    image: '/api/placeholder/600/400',
    metrics: {
      performance: 95,
      users: '10K+',
      growth: 300
    },
    category: 'ai',
    featured: true
  },
  {
    id: '2',
    title: 'Instagram Clone',
    description: 'A full-featured Instagram-style social media platform built with MERN',
    longDescription:
      'A fully responsive Instagram Clone built on the MERN stack. It includes user authentication, post uploads, image hosting via Cloudinary, likes, comments, explore feed, stories UI, and profile management. The frontend is styled using Tailwind CSS and ShadCN UI components, while Redux manages global state and React Router DOM ensures smooth navigation. Backend services handle secure JWT auth, media processing, and scalable data storage using MongoDB.',
    technologies: [
      'MERN Stack',
      'React',
      'Redux',
      'React Router DOM',
      'Tailwind CSS',
      'ShadCN UI',
      'Node.js',
      'Express',
      'MongoDB',
      'Cloudinary',
      'JavaScript'
    ],
    githubUrl: 'https://github.com/missionkuamar/Insta-clone-13-10-2025',
    liveUrl: 'https://insta-clone-13-10-2025.onrender.com/',
    image: '/api/placeholder/600/400',
    metrics: {
      performance: 95,
      users: '10K+',
      growth: 300
    },
    category: 'fullstack',
    featured: true
  },

  {
    id: '3',
    title: 'Job Portal Platform',
    description: 'A modern job portal for job seekers and recruiters built with MERN',
    longDescription:
      'A fully responsive Job Portal built using the MERN stack, featuring role-based authentication, job posting, job applications, user dashboards, resume uploads, and advanced filtering. The platform supports both recruiters and job seekers with separate functionalities, secure APIs, and optimized database design. Additional integrations include Cloudinary for resume/profile uploads, OpenAI-assisted job recommendations (optional), and modern UI styling for a smooth user experience.',
    technologies: [
      'MERN Stack',
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'Redux',
      'React Router DOM',
      'Tailwind CSS',
      'Cloudinary',
      'OpenAI (optional)',
      'JavaScript'
    ],
    githubUrl: 'https://github.com/missionkuamar/job-portal-13-11-2025',
    liveUrl: 'https://job-portal-13-11-2025.onrender.com/',
    image: '/api/placeholder/600/400',
    metrics: {
      performance: 95,
      users: '10K+',
      growth: 300
    },
    category: 'fullstack',
    featured: false
  },

  {
    id: '4',
    title: 'Real-Time Chat Web App',
    description: 'A modern real-time chat application with MERN, Socket.io & Tailwind CSS',
    longDescription:
      'A fully responsive real-time chat platform built using the MERN stack. It features instant messaging powered by Socket.io, secure JWT-based authentication, user profiles, typing indicators, read receipts, and real-time online status. The UI is crafted with TailwindCSS for a clean modern look, and the backend provides scalable WebSocket architecture. Supports both one-on-one chats and group conversations with media uploads via Cloudinary.',
    technologies: [
      'MERN Stack',
      'React',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'MongoDB',
      'Socket.io',
      'Cloudinary',
      'JavaScript',
      'Redux or Context API (optional)'
    ],
    githubUrl: 'https://github.com/missionkuamar/chat-web',
    liveUrl: 'https://chat-web-j8lm.onrender.com/',
    image: '/api/placeholder/600/400',
    metrics: {
      performance: 95,
      users: '10K+',
      growth: 300
    },
    category: 'fullstack',
    featured: false
  },

  {
    id: '5',
    title: 'Portfolio Profile v8',
    description: 'A premium modern portfolio website with animations and responsive UI.',
    longDescription:
      'A fully responsive portfolio UI built with modern React, TailwindCSS, and smooth animations. Optimized for performance, clean layout, and personal branding.',
    technologies: ['React', 'TailwindCSS', 'Framer Motion', 'JavaScript'],
    githubUrl: 'https://github.com/missionkuamar/profile-8',
    liveUrl: 'https://profile-8.vercel.app/',
    image: '/api/placeholder/600/400',
    metrics: { performance: 98, users: '1K+', growth: 120 },
    category: 'web',
    featured: false
  },
  {
    id: '6',
    title: 'Portfolio Profile v5',
    description: 'Clean and minimal portfolio template for developers.',
    longDescription:
      'A lightweight, minimalistic portfolio built using React and TailwindCSS showcasing clean UI components and smooth transitions.',
    technologies: ['React', 'TailwindCSS', 'JavaScript'],
    githubUrl: 'https://github.com/missionkuamar/profile-5',
    liveUrl: 'https://profile-5-ten.vercel.app/',
    image: '/api/placeholder/600/400',
    metrics: { performance: 96, users: '800+', growth: 100 },
    category: 'web',
    featured: false
  },
  {
    id: '7',
    title: 'Portfolio Profile v6',
    description: 'Feature-rich portfolio with micro-animations and sections.',
    longDescription:
      'An advanced React portfolio with multiple sections, transitions, and structured project showcases. Built with TailwindCSS & Framer Motion.',
    technologies: ['React', 'TailwindCSS', 'Framer Motion'],
    githubUrl: 'https://github.com/missionkuamar/profile-6',
    liveUrl: 'https://profile-6.vercel.app/',
    image: '/api/placeholder/600/400',
    metrics: { performance: 97, users: '900+', growth: 110 },
    category: 'web',
    featured: false
  },
  {
    id: '8',
    title: 'Portfolio Profile v4',
    description: 'Simple fast-loading developer portfolio.',
    longDescription:
      'Lightweight portfolio ideal for beginners with clean UI, fast loading, and easy customization.',
    technologies: ['React', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/missionkuamar/profile-4',
    liveUrl: 'https://profile-4.vercel.app/',
    image: '/api/placeholder/600/400',
    metrics: { performance: 95, users: '500+', growth: 80 },
    category: 'web',
    featured: false
  },
  {
    id: '9',
    title: 'HooBank FinTech UI',
    description: 'Modern banking landing page with stunning gradients and animations.',
    longDescription:
      'A sleek FinTech landing page built with React and TailwindCSS, inspired by modern SaaS and finance UI trends.',
    technologies: ['React', 'TailwindCSS', 'JavaScript'],
    githubUrl: 'https://github.com/missionkuamar/project_hoobank-Ui',
    liveUrl: 'https://project-hoobank-ui.vercel.app/',
    image: '/api/placeholder/600/400',
    metrics: { performance: 99, users: '2K+', growth: 180 },
    category: 'web',
    featured: false
  },
  {
    id: '10',
    title: 'React Admin Dashboard',
    description: 'Analytics-driven admin dashboard with charts & stats.',
    longDescription:
      'A modern admin dashboard template with charts, tables, analytics, dark mode, and a clean UI built for real admin use cases.',
    technologies: ['React', 'TailwindCSS', 'Recharts', 'JavaScript'],
    githubUrl: 'https://github.com/missionkuamar/React-Admin-dashboard',
    liveUrl: 'https://react-admin-dashboard-mbq9.vercel.app/',
    image: '/api/placeholder/600/400',
    metrics: { performance: 97, users: '1.5K+', growth: 150 },
    category: 'web',
    featured: false
  },


];

const ProjectDashboard: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<string>('all');

  const categories = ['all', 'ai', 'web', 'mobile', 'fullstack'];

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter(project => project.category === filter);

  return (
    <section id="projects" className="min-h-screen py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="text-5xl md:text-6xl font-bold font-space-grotesk text-center mb-4 text-shimmer"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Project Command Center
        </motion.h2>

        <motion.p
          className="text-xl text-cyber-cyan text-center mb-12 max-w-3xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Mission-critical projects deployed with cutting-edge technology
        </motion.p>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${filter === category
                  ? 'bg-cyber-cyan text-cyber-black'
                  : 'border border-cyber-cyan text-cyber-cyan hover:bg-cyber-cyan/10'
                }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              className={`holographic-card rounded-2xl overflow-hidden cursor-pointer group ${project.featured ? 'lg:col-span-2' : ''
                }`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              onClick={() => setSelectedProject(project)}
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-cyber-cyan/20 to-cyber-purple/20 flex items-center justify-center">
                  <Zap className="w-12 h-12 text-cyber-cyan" />
                </div>
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-cyber-cyan text-lg font-semibold">View Details</div>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold font-space-grotesk text-cyber-cyan">
                    {project.title}
                  </h3>
                  {project.featured && (
                    <span className="px-3 py-1 bg-cyber-pink text-cyber-black text-sm rounded-full font-semibold">
                      Featured
                    </span>
                  )}
                </div>

                <p className="text-gray-300 mb-4">{project.description}</p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map(tech => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-cyber-cyan/10 text-cyber-cyan text-sm rounded-full border border-cyber-cyan/30"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-3 py-1 bg-cyber-purple/10 text-cyber-purple text-sm rounded-full border border-cyber-purple/30">
                      +{project.technologies.length - 3} more
                    </span>
                  )}
                </div>

                {/* Metrics */}
                <div className="flex justify-between text-sm text-gray-400">
                  <div className="flex items-center gap-1">
                    <Zap className="w-4 h-4 text-cyber-cyan" />
                    <span>{project.metrics.performance}%</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4 text-cyber-purple" />
                    <span>{project.metrics.users}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-4 h-4 text-cyber-pink" />
                    <span>+{project.metrics.growth}%</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Summary */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="holographic-card rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-cyber-cyan mb-2">25+</div>
            <div className="text-sm text-gray-400">Projects Completed</div>
          </div>
          <div className="holographic-card rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-cyber-purple mb-2">15+</div>
            <div className="text-sm text-gray-400">Technologies</div>
          </div>
          <div className="holographic-card rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-cyber-pink mb-2">300%</div>
            <div className="text-sm text-gray-400">Avg. Growth</div>
          </div>
          <div className="holographic-card rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-cyber-blue mb-2">10K+</div>
            <div className="text-sm text-gray-400">Users Impacted</div>
          </div>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="holographic-card rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-3xl font-bold font-space-grotesk text-cyber-cyan">
                    {selectedProject.title}
                  </h3>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="text-gray-400 hover:text-cyber-cyan transition-colors"
                  >
                    ✕
                  </button>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                  <div>
                    <div className="h-64 bg-gradient-to-br from-cyber-cyan/20 to-cyber-purple/20 rounded-2xl mb-6 flex items-center justify-center">
                      <Zap className="w-16 h-16 text-cyber-cyan" />
                    </div>

                    <div className="flex gap-4 mb-6">
                      {selectedProject.githubUrl && (
                        <a
                          href={selectedProject.githubUrl}
                          className="flex items-center gap-2 px-4 py-2 bg-cyber-cyan text-cyber-black rounded-full font-semibold hover:shadow-lg hover:shadow-cyber-cyan/50 transition-all"
                        >
                          <Github className="w-4 h-4" />
                          GitHub
                        </a>
                      )}
                      {selectedProject.liveUrl && (
                        <a
                          href={selectedProject.liveUrl}
                          className="flex items-center gap-2 px-4 py-2 border border-cyber-cyan text-cyber-cyan rounded-full font-semibold hover:bg-cyber-cyan/10 transition-all"
                        >
                          <ExternalLink className="w-4 h-4" />
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>

                  <div>
                    <p className="text-gray-300 mb-6 leading-relaxed">
                      {selectedProject.longDescription}
                    </p>

                    <div className="mb-6">
                      <h4 className="text-lg font-semibold text-cyber-cyan mb-3">Technologies</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.technologies.map(tech => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-cyber-cyan/10 text-cyber-cyan text-sm rounded-full border border-cyber-cyan/30"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-cyber-cyan mb-3">Performance Metrics</h4>
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Performance Score</span>
                            <span>{selectedProject.metrics.performance}%</span>
                          </div>
                          <div className="w-full bg-gray-800 rounded-full h-2">
                            <motion.div
                              className="h-2 rounded-full bg-cyber-cyan"
                              initial={{ width: 0 }}
                              animate={{ width: `${selectedProject.metrics.performance}%` }}
                              transition={{ duration: 1, delay: 0.2 }}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="text-center p-3 bg-cyber-purple/10 rounded-xl">
                            <Users className="w-6 h-6 text-cyber-purple mx-auto mb-1" />
                            <div className="font-semibold">{selectedProject.metrics.users}</div>
                            <div className="text-gray-400">Users</div>
                          </div>
                          <div className="text-center p-3 bg-cyber-pink/10 rounded-xl">
                            <TrendingUp className="w-6 h-6 text-cyber-pink mx-auto mb-1" />
                            <div className="font-semibold">+{selectedProject.metrics.growth}%</div>
                            <div className="text-gray-400">Growth</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectDashboard;