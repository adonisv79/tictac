import axios from 'axios'

const API_BASE = 'http://localhost:11434/api/generate'

/**
 * OllamaConnector - Class for managing Ollama API calls
 */
export class OllamaConnector {
  constructor(baseUrl, apiKey) {
    this.baseUrl = baseUrl || 'http://localhost:11434/api/generate'
    this.apiKey = apiKey || ''
  }

  /**
   * Connect to Ollama API
   */
  async connect() {
    try {
      await axios.get(this.baseUrl)
      return true
    } catch (error) {
      console.error('Ollama connection error:', error)
      return false
    }
  }

  /**
   * Get best move for next turn
   */
  async getBestMove({ board, apiKey = this.apiKey, model = 'qwen3.5:9b' }) {
    try {
      const response = await axios.post(`${this.baseUrl}`, {
        model,
        prompt: `
          Current board: ${board.map((cell, i) => `${i}: ${cell || ''}`).join('\n')}

          You are playing O.
          Return ONLY ONE CELL INDEX (0-8) for best move.
          Use minimax. Return nothing else.
        `,
        system: 'Return only the best move index.',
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
      console.error('Ollama AI move error:', error)
      return null
    }
  }

  /**
   * Generate banter response
   */
  async generateBanter(context) {
    try {
      const response = await axios.post(`${this.baseUrl}`, {
        model: context.model || 'qwen3.5:9b',
        prompt: context.message || 'Friendly banter',
        system: context.system || 'Friendly TicTacToe banter',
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

  /**
   * Check if Ollama is available
   */
  async checkAvailability() {
    try {
      await axios.get(this.baseUrl)
      return true
    } catch {
      return false
    }
  }
}

export { OllamaConnector }
