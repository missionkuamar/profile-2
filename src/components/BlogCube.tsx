import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
}

const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Building Scalable AI Systems with React and Node.js',
    excerpt: 'Exploring architectural patterns for integrating machine learning models into modern web applications while maintaining performance and scalability.',
    date: '2024-01-15',
    readTime: '8 min',
    category: 'AI Engineering',
    tags: ['AI', 'React', 'Node.js', 'Architecture']
  },
  {
    id: '2',
    title: 'The Future of Web Development: 3D and AR Experiences',
    excerpt: 'How Three.js and WebXR are transforming user interfaces and creating immersive digital experiences that bridge physical and virtual worlds.',
    date: '2024-01-08',
    readTime: '6 min',
    category: 'Web Development',
    tags: ['Three.js', 'WebXR', '3D', 'UI/UX']
  },
  {
    id: '3',
    title: 'Automating Content Creation with GPT-4 and Computer Vision',
    excerpt: 'Building intelligent content pipelines that combine language models with visual analysis to create engaging, personalized content at scale.',
    date: '2024-01-01',
    readTime: '10 min',
    category: 'AI Automation',
    tags: ['GPT-4', 'Automation', 'Content', 'AI']
  }
];

const BlogCube: React.FC = () => {
  return (
    <section id="blog" className="min-h-screen py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          className="text-5xl md:text-6xl font-bold font-space-grotesk text-center mb-4 text-shimmer"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Research & Insights
        </motion.h2>
        
        <motion.p 
          className="text-xl text-cyber-cyan text-center mb-12 max-w-3xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Exploring the intersection of technology, AI, and human-computer interaction
        </motion.p>

        {/* Blog Posts Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              className="holographic-card rounded-2xl overflow-hidden cursor-pointer group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              {/* Post Header */}
              <div className="p-6 border-b border-cyber-cyan/30">
                <span className="inline-block px-3 py-1 bg-cyber-cyan/20 text-cyber-cyan text-sm rounded-full font-semibold mb-3">
                  {post.category}
                </span>
                <h3 className="text-xl font-bold font-space-grotesk text-cyber-cyan mb-3 group-hover:text-cyber-purple transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              {/* Post Meta */}
              <div className="p-6">
                <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-cyber-purple/10 text-cyber-purple text-xs rounded-full border border-cyber-purple/30"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Read More */}
                <motion.button
                  className="flex items-center gap-2 text-cyber-cyan font-semibold text-sm group-hover:text-cyber-purple transition-colors"
                  whileHover={{ x: 5 }}
                >
                  Read Article
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Blog Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="holographic-card rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-cyber-cyan mb-2">50+</div>
            <div className="text-sm text-gray-400">Articles Published</div>
          </div>
          <div className="holographic-card rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-cyber-purple mb-2">100K+</div>
            <div className="text-sm text-gray-400">Readers Reached</div>
          </div>
          <div className="holographic-card rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-cyber-pink mb-2">15+</div>
            <div className="text-sm text-gray-400">Technologies Covered</div>
          </div>
          <div className="holographic-card rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-cyber-blue mb-2">95%</div>
            <div className="text-sm text-gray-400">Reader Engagement</div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <motion.button
            className="px-8 py-4 border-2 border-cyber-cyan text-cyber-cyan rounded-full font-semibold hover:bg-cyber-cyan hover:text-cyber-black transition-all duration-300 flex items-center gap-3 mx-auto"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore All Articles
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default BlogCube;