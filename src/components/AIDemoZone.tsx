import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Zap, Code, Sparkles } from 'lucide-react';

const AIDemoZone: React.FC = () => {
  const [activeDemo, setActiveDemo] = useState<string>('content');

  const aiProjects = [
    {
      id: 'content',
      title: 'AI Content Generator',
      description: 'Advanced content creation using GPT-4 and custom fine-tuned models',
      icon: Sparkles,
      features: ['Real-time generation', 'Multi-language support', 'SEO optimization', 'Brand voice matching'],
      codeSnippet: `// AI Content Generation
async function generateContent(prompt: string) {
  const response = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.7,
  });
  return response.choices[0].message.content;
}`,
      metrics: { accuracy: '95%', speed: '2s', users: '5K+' }
    },
    {
      id: 'automation',
      title: 'Workflow Automation',
      description: 'Intelligent process automation with computer vision integration',
      icon: Zap,
      features: ['Image recognition', 'Document processing', 'API integrations', 'Custom triggers'],
      codeSnippet: `// Workflow Automation
class AutomationEngine {
  async processWorkflow(steps: Step[]) {
    for (const step of steps) {
      await this.executeStep(step);
      await this.verifyResult(step);
    }
  }
}`,
      metrics: { efficiency: '300%', timeSaved: '40h/week', reliability: '99.9%' }
    }
  ];

  const currentProject = aiProjects.find(project => project.id === activeDemo);

  return (
    <section id="ai" className="min-h-screen py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <motion.h2 
          className="text-5xl md:text-6xl font-bold font-space-grotesk text-center mb-4 text-shimmer"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          AI Creations Hub
        </motion.h2>
        
        <motion.p 
          className="text-xl text-cyber-cyan text-center mb-12 max-w-3xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Cutting-edge AI solutions that demonstrate the future of intelligent automation
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Project Selector */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="text-2xl font-bold font-space-grotesk text-cyber-cyan mb-6">
              AI Projects
            </h3>
            
            {aiProjects.map((project) => {
              const Icon = project.icon;
              return (
                <motion.div
                  key={project.id}
                  className={`holographic-card rounded-2xl p-6 cursor-pointer transition-all duration-300 ${
                    activeDemo === project.id ? 'border-2 border-cyber-cyan' : 'border border-cyber-cyan/30'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setActiveDemo(project.id)}
                >
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 bg-cyber-cyan/20 rounded-xl flex items-center justify-center">
                      <Icon className="w-6 h-6 text-cyber-cyan" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-cyber-cyan">{project.title}</h4>
                      <p className="text-sm text-gray-400">{project.description}</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.features.map((feature, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-cyber-purple/10 text-cyber-purple text-xs rounded-full border border-cyber-purple/30"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}

            {/* AI Stats */}
            <div className="holographic-card rounded-2xl p-6">
              <h4 className="text-lg font-bold text-cyber-cyan mb-4">AI Impact</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="text-center p-3 bg-cyber-cyan/10 rounded-xl">
                  <div className="text-2xl font-bold text-cyber-cyan">95%</div>
                  <div className="text-gray-400">Accuracy</div>
                </div>
                <div className="text-center p-3 bg-cyber-purple/10 rounded-xl">
                  <div className="text-2xl font-bold text-cyber-purple">300%</div>
                  <div className="text-gray-400">Efficiency Gain</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Demo Display */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {currentProject && (
              <>
                <div className="holographic-card rounded-2xl p-6">
                  <h3 className="text-2xl font-bold font-space-grotesk text-cyber-cyan mb-4">
                    {currentProject.title}
                  </h3>
                  
                  {/* Code Preview */}
                  <div className="bg-cyber-black border border-cyber-cyan/30 rounded-xl p-4 mb-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Code className="w-4 h-4 text-cyber-cyan" />
                      <span className="text-cyber-cyan text-sm font-mono">Implementation</span>
                    </div>
                    <pre className="text-cyber-cyan text-sm font-mono overflow-x-auto">
                      {currentProject.codeSnippet}
                    </pre>
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-4">
                    {Object.entries(currentProject.metrics).map(([key, value]) => (
                      <div key={key} className="text-center p-3 bg-cyber-purple/10 rounded-xl">
                        <div className="text-lg font-bold text-cyber-purple">{value}</div>
                        <div className="text-xs text-gray-400 capitalize">{key}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Live Demo Placeholder */}
                <div className="holographic-card rounded-2xl p-8 text-center">
                  <Cpu className="w-16 h-16 text-cyber-cyan mx-auto mb-4" />
                  <h4 className="text-xl font-bold text-cyber-cyan mb-2">Live AI Demo</h4>
                  <p className="text-gray-400 mb-4">
                    Interactive demonstration of {currentProject.title} capabilities
                  </p>
                  <motion.button
                    className="px-6 py-3 bg-cyber-cyan text-cyber-black rounded-full font-semibold hover:shadow-lg hover:shadow-cyber-cyan/50 transition-all"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Launch Demo
                  </motion.button>
                </div>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AIDemoZone;