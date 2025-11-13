// src/hooks/useAIAssistant.js
import { useState, useCallback } from 'react'

export const useAIAssistant = () => {
  const [messages, setMessages] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  const sendMessage = useCallback(async (message) => {
    setIsLoading(true)
    const userMessage = { role: 'user', content: message }
    setMessages(prev => [...prev, userMessage])

    // Simulate AI response - replace with actual API call
    setTimeout(() => {
      const aiResponse = {
        role: 'assistant',
        content: getAIResponse(message)
      }
      setMessages(prev => [...prev, aiResponse])
      setIsLoading(false)
    }, 1000)
  }, [])

  return { messages, sendMessage, isLoading }
}

const getAIResponse = (message) => {
  const responses = {
    'projects': 'Mission has built several AI-powered applications including content automation platforms and real-time collaboration tools. Would you like details on any specific project?',
    'skills': 'Mission specializes in React, Node.js, AI integration, and creative tech. His unique strength is blending technical depth with creative AI applications.',
    'contact': "You can reach Mission via email at mission.kumar@ai.dev or connect on LinkedIn/GitHub. He's open to innovative projects and collaborations.",
    'default': "I'm Mission's AI assistant. I can help you explore his projects, skills, or get in touch. What would you like to know?"
  }

  const lowerMessage = message.toLowerCase()
  for (const [key, response] of Object.entries(responses)) {
    if (lowerMessage.includes(key)) return response
  }
  return responses.default
}