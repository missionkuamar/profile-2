import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Calendar, Send } from 'lucide-react';

const ContactPortal: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="contact" className="min-h-screen py-20 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <motion.h2 
          className="text-5xl md:text-6xl font-bold font-space-grotesk text-center mb-4 text-shimmer"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Collaboration Portal
        </motion.h2>
        
        <motion.p 
          className="text-xl text-cyber-cyan text-center mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Ready to build the future together? Let's connect and create something extraordinary.
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            className="holographic-card rounded-2xl p-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-cyber-cyan text-sm font-semibold mb-2">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-cyber-black border border-cyber-cyan/30 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-cyber-cyan transition-colors"
                  placeholder="Your name"
                  required
                />
              </div>

              <div>
                <label className="block text-cyber-cyan text-sm font-semibold mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-cyber-black border border-cyber-cyan/30 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-cyber-cyan transition-colors"
                  placeholder="your.email@example.com"
                  required
                />
              </div>

              <div>
                <label className="block text-cyber-cyan text-sm font-semibold mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full bg-cyber-black border border-cyber-cyan/30 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-cyber-cyan transition-colors"
                  placeholder="Project collaboration"
                  required
                />
              </div>

              <div>
                <label className="block text-cyber-cyan text-sm font-semibold mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full bg-cyber-black border border-cyber-cyan/30 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-cyber-cyan transition-colors resize-none"
                  placeholder="Tell me about your project or opportunity..."
                  required
                />
              </div>

              <motion.button
                type="submit"
                className="w-full bg-gradient-to-r from-cyber-cyan to-cyber-blue text-cyber-black font-semibold py-4 rounded-xl hover:shadow-2xl hover:shadow-cyber-cyan/50 transition-all duration-300 flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Send className="w-5 h-5" />
                Send Message
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="holographic-card rounded-2xl p-8">
              <h3 className="text-2xl font-bold font-space-grotesk text-cyber-cyan mb-6">
                Let's Connect
              </h3>
              
              <div className="space-y-4">
                <motion.a
                  href="missionk935@gmail.com"
                  className="flex items-center gap-4 p-4 rounded-xl border border-cyber-cyan/30 hover:bg-cyber-cyan/10 transition-all duration-300 group"
                  whileHover={{ x: 10 }}
                >
                  <div className="w-12 h-12 bg-cyber-cyan/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Mail className="w-6 h-6 text-cyber-cyan" />
                  </div>
                  <div>
                    <div className="font-semibold text-cyber-cyan">Email</div>
                    <div className="text-gray-400">missionk935@gmail.com</div>
                  </div>
                </motion.a>

                <motion.a
                  href="https://github.com/missionkuamar"
                  className="flex items-center gap-4 p-4 rounded-xl border border-cyber-purple/30 hover:bg-cyber-purple/10 transition-all duration-300 group"
                  whileHover={{ x: 10 }}
                >
                  <div className="w-12 h-12 bg-cyber-purple/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Github className="w-6 h-6 text-cyber-purple" />
                  </div>
                  <div>
                    <div className="font-semibold text-cyber-purple">GitHub</div>
                    <div className="text-gray-400">https://github.com/missionkuamar</div>
                  </div>
                </motion.a>

                <motion.a
                  href="https://www.linkedin.com/in/mission-kumar-03b0742b4/"
                  className="flex items-center gap-4 p-4 rounded-xl border border-cyber-blue/30 hover:bg-cyber-blue/10 transition-all duration-300 group"
                  whileHover={{ x: 10 }}
                >
                  <div className="w-12 h-12 bg-cyber-blue/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Linkedin className="w-6 h-6 text-cyber-blue" />
                  </div>
                  <div>
                    <div className="font-semibold text-cyber-blue">LinkedIn</div>
                    <div className="text-gray-400">https://www.linkedin.com/in/mission-kumar-03b0742b4/</div>
                  </div>
                </motion.a>

                <motion.a
                  href="https://calendly.com"
                  className="flex items-center gap-4 p-4 rounded-xl border border-cyber-pink/30 hover:bg-cyber-pink/10 transition-all duration-300 group"
                  whileHover={{ x: 10 }}
                >
                  <div className="w-12 h-12 bg-cyber-pink/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Calendar className="w-6 h-6 text-cyber-pink" />
                  </div>
                  <div>
                    <div className="font-semibold text-cyber-pink">Schedule Call</div>
                    <div className="text-gray-400">30min technical discussion</div>
                  </div>
                </motion.a>
              </div>
            </div>

            {/* Availability Status */}
            <div className="holographic-card rounded-2xl p-6 text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-cyber-cyan font-semibold">Available for Opportunities</span>
              </div>
              <p className="text-gray-400 text-sm">
                Currently accepting new projects and full-time roles at innovative tech companies
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactPortal;