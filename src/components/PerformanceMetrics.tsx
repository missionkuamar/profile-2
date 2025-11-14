import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Zap, Gauge, Clock } from 'lucide-react';

const PerformanceMetrics: React.FC = () => {
  const [metrics, setMetrics] = useState({
    fps: 60,
    loadTime: 0,
    memory: 0,
    score: 0,
  });

  useEffect(() => {
    // Simulate performance metrics
    const interval = setInterval(() => {
      setMetrics({
        fps: Math.floor(Math.random() * 10) + 55, // 55-65 FPS
        loadTime: 1.2 + Math.random() * 0.5, // 1.2-1.7s
        memory: 30 + Math.random() * 20, // 30-50MB
        score: 95 + Math.random() * 4, // 95-99
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className="fixed bottom-4 left-4 z-30"
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 1 }}
    >
      <div className="holographic-card rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <Cpu className="w-3 h-3 text-cyber-cyan" />
            <span className="text-gray-400">FPS</span>
          </div>
          <span className="text-cyber-cyan font-mono">{metrics.fps}</span>
        </div>
        
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <Clock className="w-3 h-3 text-cyber-purple" />
            <span className="text-gray-400">Load</span>
          </div>
          <span className="text-cyber-purple font-mono">{metrics.loadTime.toFixed(1)}s</span>
        </div>
        
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <Gauge className="w-3 h-3 text-cyber-pink" />
            <span className="text-gray-400">Memory</span>
          </div>
          <span className="text-cyber-pink font-mono">{Math.round(metrics.memory)}MB</span>
        </div>
        
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <Zap className="w-3 h-3 text-cyber-blue" />
            <span className="text-gray-400">Score</span>
          </div>
          <span className="text-cyber-blue font-mono">{Math.round(metrics.score)}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default PerformanceMetrics;