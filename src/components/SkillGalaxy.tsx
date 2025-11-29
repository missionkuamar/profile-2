import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Text, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

interface Skill {
  name: string;
  level: number;
  color: string;
  projects: number;
  experience: string;
  category: 'frontend' | 'backend' | 'ai' | 'tools' | 'fullstack';
}

const skills: Skill[] = [
  { name: 'MERN Stack', level: 90, color: '#00f0ff', projects: 10, experience: '6 months', category: 'fullstack' },
  { name: 'Express.js', level: 85, color: '#0066ff', projects: 12, experience: '6 months', category: 'backend' },
  { name: 'C Programming', level: 80, color: '#8b5cf6', projects: 5, experience: '6 months', category: 'backend' },
  { name: 'GitHub', level: 90, color: '#ec4899', projects: 40, experience: '6 months', category: 'tools' },
  { name: 'Git', level: 88, color: '#00f0ff', projects: 40, experience: '6 months', category: 'tools' },
  { name: 'Tailwind CSS', level: 90, color: '#0066ff', projects: 20, experience: '6 months', category: 'frontend' },
  { name: 'Redux', level: 85, color: '#8b5cf6', projects: 10, experience: '6 months', category: 'frontend' },
  { name: 'React Router DOM', level: 89, color: '#ec4899', projects: 15, experience: '6 months', category: 'frontend' },
  { name: 'Cloudinary', level: 82, color: '#00f0ff', projects: 8, experience: '6 months', category: 'tools' },
];

const SkillPlanet: React.FC<{ skill: Skill; position: [number, number, number]; onHover: (skill: Skill | null) => void }> = 
({ skill, position, onHover }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.1;
    }
  });

  return (
    <group position={position}>
      <Sphere
        ref={meshRef}
        args={[0.5, 32, 32]}
        onPointerEnter={() => onHover(skill)}
        onPointerLeave={() => onHover(null)}
      >
        <meshStandardMaterial 
          color={skill.color} 
          emissive={skill.color}
          emissiveIntensity={0.3}
        />
      </Sphere>
      <Text
        position={[0, -1, 0]}
        fontSize={0.3}
        color={skill.color}
        font="/fonts/SpaceGrotesk-Bold.ttf"
        anchorX="center"
        anchorY="middle"
      >
        {skill.name}
      </Text>
    </group>
  );
};

const SkillGalaxy: React.FC = () => {
  const [hoveredSkill, setHoveredSkill] = useState<Skill | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', 'frontend', 'backend', 'ai', 'tools'];

  const filteredSkills = selectedCategory === 'all' 
    ? skills 
    : skills.filter(skill => skill.category === selectedCategory);

  const skillPositions = filteredSkills.map((_, index) => {
    const angle = (index / filteredSkills.length) * Math.PI * 2;
    const radius = 4;
    return [
      Math.cos(angle) * radius,
      Math.sin(angle) * 0.5,
      Math.sin(angle) * radius,
    ] as [number, number, number];
  });

  return (
    <section className="min-h-screen py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <motion.h2 
          className="text-5xl md:text-6xl font-bold font-space-grotesk text-center mb-4 text-shimmer"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Tech Universe
        </motion.h2>
        
        <motion.p 
          className="text-xl text-cyber-cyan text-center mb-12 max-w-3xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          A galaxy of technologies I've mastered and deployed in production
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
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-cyber-cyan text-cyber-black'
                  : 'border border-cyber-cyan text-cyber-cyan hover:bg-cyber-cyan/10'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 3D Galaxy */}
          <motion.div 
            className="h-96 lg:h-[600px] rounded-2xl overflow-hidden holographic-card"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Canvas camera={{ position: [0, 0, 8] }}>
              <color attach="background" args={['#0a0a0a']} />
              <ambientLight intensity={0.3} />
              <pointLight position={[10, 10, 10]} intensity={1} />
              
              {filteredSkills.map((skill, index) => (
                <SkillPlanet
                  key={skill.name}
                  skill={skill}
                  position={skillPositions[index]}
                  onHover={setHoveredSkill}
                />
              ))}
              
              <OrbitControls 
                enableZoom={true} 
                enablePan={false}
                autoRotate
                autoRotateSpeed={0.5}
              />
            </Canvas>
          </motion.div>

          {/* Skill Details */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <AnimatePresence mode="wait">
              {hoveredSkill ? (
                <motion.div
                  key={hoveredSkill.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="holographic-card rounded-2xl p-8"
                >
                  <h3 className="text-3xl font-bold font-space-grotesk mb-4" style={{ color: hoveredSkill.color }}>
                    {hoveredSkill.name}
                  </h3>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Mastery Level</span>
                        <span>{hoveredSkill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-800 rounded-full h-3">
                        <motion.div
                          className="h-3 rounded-full"
                          style={{ backgroundColor: hoveredSkill.color }}
                          initial={{ width: 0 }}
                          animate={{ width: `${hoveredSkill.level}%` }}
                          transition={{ duration: 1, delay: 0.2 }}
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-cyber-cyan">Projects:</span>
                        <span className="ml-2">{hoveredSkill.projects}+</span>
                      </div>
                      <div>
                        <span className="text-cyber-cyan">Experience:</span>
                        <span className="ml-2">{hoveredSkill.experience}</span>
                      </div>
                    </div>
                    
                    <div>
                      <span className="text-cyber-cyan">Category:</span>
                      <span className="ml-2 capitalize">{hoveredSkill.category}</span>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="default"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="holographic-card rounded-2xl p-8 text-center"
                >
                  <h3 className="text-2xl font-bold font-space-grotesk mb-4 text-cyber-cyan">
                    Explore My Skills
                  </h3>
                  <p className="text-gray-400">
                    Hover over any planet in the galaxy to see detailed information about each technology I've mastered.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Skills Summary */}
            <div className="grid grid-cols-2 gap-4">
              <div className="holographic-card rounded-2xl p-6 text-center">
                <div className="text-3xl font-bold text-cyber-cyan mb-2">25+</div>
                <div className="text-sm text-gray-400">Projects Deployed</div>
              </div>
              <div className="holographic-card rounded-2xl p-6 text-center">
                <div className="text-3xl font-bold text-cyber-purple mb-2">15+</div>
                <div className="text-sm text-gray-400">Technologies</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SkillGalaxy;