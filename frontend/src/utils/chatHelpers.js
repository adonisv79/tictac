/**
 * Chat helpers for TicTacToe
 */

/**
 * Return loading message
 * @returns {string}
 */
export function loadingMessage() {
  return '**Thinking...**'
}

/**
 * Return error message
 * @param {string} error - Error details
 * @returns {string}
 */
export function errorToBanter(error) {
  return `**Error**: ${error}`
}

/**
 * Fallback banter messages (if Ollama unavailable)
 * @returns {Array}
 */
export const fallbackBanter = [
  'Nice shot!',
  'Not bad!',
  'Good try!',
  'A bold move!',
  'Clever!',
  'Witty!',
  'Brilliant!',
  'Out of ideas?',
  'Let me show you!',
  'I see you trying!',
  'Ha! Gotcha!',
  'You missed!',
  'Better luck next time!',
  'Not a bad one!',
  'Sharp! You learned.',
  'Tough luck!',
  'You burned there!',
  'Oops, my bad!',
  'Try that again!'
]

/**
 * Get random fallback banter
 * @returns {string}
 */
export function getRandomBanter() {
  const index = Math.floor(Math.random() * fallbackBanter.length)
  return fallbackBanter[index]
}

export default {
  loadingMessage,
  errorToBanter,
  fallbackBanter,
  getRandomBanter
}
