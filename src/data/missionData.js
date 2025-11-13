// src/data/missionData.js
export const missionProfile = {
  name: "Mission Kumar",
  role: "Full-Stack Developer | AI & Web Innovator",
  tagline: "I don't just code — I create intelligent digital experiences.",
  vision: "Build a future where web, AI, and creativity merge seamlessly.",
  currentFocus: "Building AI-powered automation systems for creative workflows",
  email: "mission.kumar@ai.dev",
  social: {
    github: "missionkumar",
    linkedin: "missionkumar",
    twitter: "missionkumar_ai"
  }
}

export const skills = [
  { name: "React/Vite", level: 95, category: "frontend" },
  { name: "Node.js", level: 90, category: "backend" },
  { name: "AI Integration", level: 88, category: "ai" },
  { name: "TailwindCSS", level: 92, category: "frontend" },
  { name: "MongoDB", level: 85, category: "backend" },
  { name: "Three.js", level: 80, category: "creative" },
  { name: "OpenAI API", level: 87, category: "ai" },
  { name: "Firebase", level: 83, category: "backend" }
]

export const projects = [
  {
    id: 1,
    title: "AI Content Automation Platform",
    description: "Full-stack platform that generates and schedules social media content using AI",
    image: "/api/placeholder/600/400",
    video: "/api/placeholder/600/400",
    tech: ["React", "Node.js", "OpenAI", "MongoDB"],
    category: ["AI", "Automation", "Full-Stack"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true
  },
  {
    id: 2,
    title: "Real-time Collaboration Editor",
    description: "Multi-user code editor with AI pair programming assistant",
    image: "/api/placeholder/600/400",
    tech: ["Next.js", "Socket.io", "Redis", "CodeMirror"],
    category: ["Web", "Real-time", "AI"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true
  },
  {
    id: 3,
    title: "3D Portfolio Generator",
    description: "AI-powered platform that creates interactive 3D portfolios from text input",
    image: "/api/placeholder/600/400",
    tech: ["Three.js", "React", "Python", "Blender"],
    category: ["3D", "AI", "Creative"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false
  }
]

export const aiCreations = [
  {
    id: 1,
    title: "Neural Style Transfer",
    description: "Real-time artistic style application using TensorFlow.js",
    type: "image",
    tools: ["TensorFlow", "React", "Canvas API"],
    demoUrl: "#"
  },
  {
    id: 2,
    title: "AI Video Summarizer",
    description: "Automatically generates summaries and highlights from long videos",
    type: "video",
    tools: ["OpenAI", "FFmpeg", "Node.js"],
    demoUrl: "#"
  }
]

export const testimonials = [
  {
    id: 1,
    name: "Alex Chen",
    role: "CTO at TechStart",
    content: "Mission transformed our workflow with AI automation. 3x productivity boost!",
    avatar: "/api/placeholder/100/100"
  },
  {
    id: 2,
    name: "Sarah Johnson",
    role: "Creative Director",
    content: "The most innovative developer I've worked with. Blends tech and creativity perfectly.",
    avatar: "/api/placeholder/100/100"
  }
]