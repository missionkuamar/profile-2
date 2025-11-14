import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, X, Minimize2 } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

const MissionAI: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi! I'm Mission AI. I can tell you about Mission's skills, projects, experience, and career goals. What would you like to know?",
      sender: 'ai',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const knowledgeBase = {
    skills: "Mission has expertise in React, TypeScript, Node.js, Python, Three.js, AI/ML, and cloud technologies. He's built over 25 production projects using modern web technologies.",
    experience: "4+ years in full-stack development with focus on AI integration, 3D web experiences, and scalable applications. Has worked with startups and enterprise clients.",
    projects: "Key projects include AI content automation platforms, 3D e-commerce experiences, real-time analytics dashboards, and social media engineering tools.",
    salary: "Based on current market rates and demonstrated value delivery, Mission is targeting ₹60 LPA for senior AI developer roles at top tech companies.",
    education: "Strong foundation in computer science with continuous learning through projects, online courses, and practical implementation.",
    availability: "Currently available for new opportunities and excited to work on challenging problems in AI and web development.",
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');

    // Simulate AI response
    setTimeout(() => {
      const response = generateAIResponse(input);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response,
        sender: 'ai',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiMessage]);
    }, 1000);
  };

  const generateAIResponse = (question: string): string => {
    const lowerQuestion = question.toLowerCase();

    if (lowerQuestion.includes('skill') || lowerQuestion.includes('tech')) {
      return knowledgeBase.skills;
    } else if (lowerQuestion.includes('experience') || lowerQuestion.includes('year')) {
      return knowledgeBase.experience;
    } else if (lowerQuestion.includes('project') || lowerQuestion.includes('work')) {
      return knowledgeBase.projects;
    } else if (lowerQuestion.includes('salary') || lowerQuestion.includes('package')) {
      return knowledgeBase.salary;
    } else if (lowerQuestion.includes('education') || lowerQuestion.includes('learn')) {
      return knowledgeBase.education;
    } else if (lowerQuestion.includes('available') || lowerQuestion.includes('hire')) {
      return knowledgeBase.availability;
    } else {
      return "I'm here to help you learn about Mission's professional background. You can ask about his skills, projects, experience, salary expectations, or availability. What specific information are you looking for?";
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickQuestions = [
    "What's Mission's strongest skill?",
    "Tell me about his AI projects",
    "What's his salary expectation?",
    "Is he available for hire?",
  ];

  return (
    <>
      {/* AI Assistant Dock */}
      {!isOpen && (
        <motion.button
          className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-r from-cyber-cyan to-cyber-blue rounded-full shadow-2xl shadow-cyber-cyan/50 z-40 flex items-center justify-center hover:scale-110 transition-transform duration-300"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(true)}
        >
          <Bot className="w-8 h-8 text-cyber-black" />
        </motion.button>
      )}

      {/* AI Chat Interface */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={`fixed right-8 z-50 ${
              isMinimized ? 'bottom-8' : 'bottom-8'
            }`}
            initial={{ scale: 0, opacity: 0, y: 100 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0, y: 100 }}
          >
            <div className={`holographic-card rounded-2xl shadow-2xl ${
              isMinimized ? 'w-80' : 'w-96 h-[600px]'
            } flex flex-col`}>
              
              {/* Header */}
              <div className="p-4 border-b border-cyber-cyan/30 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-cyber-cyan to-cyber-blue rounded-full flex items-center justify-center">
                    <Bot className="w-4 h-4 text-cyber-black" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-cyber-cyan">Mission AI</h3>
                    <p className="text-xs text-gray-400">Online • Ready to help</p>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <button
                    onClick={() => setIsMinimized(!isMinimized)}
                    className="text-gray-400 hover:text-cyber-cyan transition-colors"
                  >
                    <Minimize2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="text-gray-400 hover:text-cyber-cyan transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {!isMinimized && (
                <>
                  {/* Messages */}
                  <div className="flex-1 p-4 overflow-y-auto space-y-4">
                    {messages.map((message) => (
                      <motion.div
                        key={message.id}
                        className={`flex ${
                          message.sender === 'user' ? 'justify-end' : 'justify-start'
                        }`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <div
                          className={`max-w-[80%] rounded-2xl p-3 ${
                            message.sender === 'user'
                              ? 'bg-cyber-cyan text-cyber-black'
                              : 'bg-cyber-purple/20 text-gray-300 border border-cyber-purple/30'
                          }`}
                        >
                          {message.text}
                        </div>
                      </motion.div>
                    ))}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Quick Questions */}
                  {messages.length <= 2 && (
                    <div className="px-4 pb-2">
                      <p className="text-xs text-gray-400 mb-2">Quick questions:</p>
                      <div className="flex flex-wrap gap-2">
                        {quickQuestions.map((question, index) => (
                          <button
                            key={index}
                            onClick={() => setInput(question)}
                            className="text-xs px-3 py-1 border border-cyber-cyan/30 text-cyber-cyan rounded-full hover:bg-cyber-cyan/10 transition-colors"
                          >
                            {question}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Input */}
                  <div className="p-4 border-t border-cyber-cyan/30">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Ask about Mission's background..."
                        className="flex-1 bg-cyber-black border border-cyber-cyan/30 rounded-full px-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-cyber-cyan"
                      />
                      <button
                        onClick={handleSend}
                        disabled={!input.trim()}
                        className="w-10 h-10 bg-cyber-cyan text-cyber-black rounded-full flex items-center justify-center hover:shadow-lg hover:shadow-cyber-cyan/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default MissionAI;