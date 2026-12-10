import axios from 'axios'

const API_BASE = 'http://localhost:11434/api/generate'

/**
 * Get best move index using Ollama API
 * @param {Object} options
 * @param {Array} options.board - Current board state [0, 1, 2, ...]
 * @param {string} options.apiKey - Ollama API key (can be empty)
 * @returns {number|null} Best move index or null if error
 */
export async function getBestMove({ board, apiKey, model = 'qwen3.5:9b' }) {
  try {
    const response = await axios.post(API_BASE, {
      model,
      prompt: `
        Current Tic-Tac-Toe board:
        ${board.map((cell, i) => `${i}: ${cell || ''}`).join('\n')}

        You are playing O (the circles).
        Place your O marker on the best cell (0-8).
        Use minimax algorithm.
        Return ONLY the cell index (a single number from 0-8), nothing else.
        Do not explain. Just return the index.
      `,
      system: 'You are an unbeatable TicTacToe AI. Only return the best move index.',
      options: {
        temperature: 0.1,
        top_p: 1
      }
    })

    // Extract number from response
    const content = response.data.response
    const match = content.match(/(\d+)/)
    return match ? parseInt(match[1], 10) : null
  } catch (error) {
    console.error('Ollama error:', error)
    return null
  }
}

/**
 * Generate banter for a move
 */
export async function generateBanter(context) {
  try {
    const response = await axios.post(API_BASE, {
      model: context.model || 'qwen3.5:9b',
      prompt: context.message || 'Banter please.',
      system: context.system || 'You are a friendly TicTacToe bot.',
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

export default {
  generateBanter,
  getBestMove
}
