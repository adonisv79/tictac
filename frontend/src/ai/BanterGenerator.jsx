import React from 'react'
import axios from 'axios'
import { OllamaConnector } from './OllamaConnector.jsx'

/**
 * BanterGenerator - Generates friendly banter via Ollama API
 */
export async function generateBanter(context) {
  if (!context.message) {
    return null
  }

  try {
    // Generate banter response
    const response = await axios.post('http://localhost:11434/api/generate', {
      model: context.model || 'qwen3.5:9b',
      prompt: context.message || 'Friendly banter',
      system: context.system || 'You are a friendly TicTacToe bot. Use witty, casual banter.',
      options: {
        temperature: 0.7,
        top_p: 1
      }
    })

    return response.data.response

  } catch (error) {
    console.error('Banter generation error:', error)
    return null
  }
}

export { generateBanter }
