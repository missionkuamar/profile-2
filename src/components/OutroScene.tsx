import React from 'react';
import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Text } from '@react-three/drei';
import * as THREE from 'three';

const ParticleField: React.FC = () => {
  const particles = Array.from({ length: 100 }, (_, i) => ({
    position: [
      (Math.random() - 0.5) * 20,
      (Math.random() - 0.5) * 20,
      (Math.random() - 0.5) * 20,
    ] as [number, number, number],
    color: i % 3 === 0 ? '#00f0ff' : i % 3 === 1 ? '#8b5cf6' : '#ec4899',
  }));

  return (
    <>
      {particles.map((particle, index) => (
        <Sphere key={index} position={particle.position} args={[0.05, 8, 8]}>
          <meshBasicMaterial color={particle.color} />
        </Sphere>
      ))}
    </>
  );
};

const OutroScene: React.FC = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0">
        <Canvas camera={{ position: [0, 0, 5] }}>
          <color attach="background" args={['#0a0a0a']} />
          <ambientLight intensity={0.3} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <ParticleField />
        </Canvas>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
        >
          <motion.h2 
            className="text-4xl md:text-6xl font-bold font-space-grotesk mb-6 text-shimmer"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            Mission Kumar
          </motion.h2>
          
          <motion.p 
            className="text-xl md:text-2xl text-cyber-cyan mb-8 font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            Powered by Code. Driven by Vision. Designed by Mission.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.5 }}
          >
            <motion.a
              href="#contact"
              className="px-8 py-4 bg-gradient-to-r from-cyber-cyan to-cyber-blue rounded-full font-semibold text-cyber-black hover:shadow-2xl hover:shadow-cyber-cyan/50 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start a Conversation
            </motion.a>
            <motion.a
              href="/resume.pdf"
              className="px-8 py-4 border border-cyber-cyan text-cyber-cyan rounded-full font-semibold hover:bg-cyber-cyan/10 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Download Resume
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
      >
        <p className="text-gray-400 text-sm">
          Crafted with passion and cutting-edge technology
        </p>
        <p className="text-cyber-cyan text-xs mt-2">
          v5.0 — The Intelligent Portfolio Experience
        </p>
      </motion.div>
    </section>
  );
};

export default OutroScene;