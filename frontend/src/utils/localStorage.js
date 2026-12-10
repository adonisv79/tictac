/**
 * localStorage helpers for TicTacToe
 */

/**
 * Load value from localStorage
 * @param {string} key - Storage key
 * @param {any} defaultValue - Default if null
 */
export function loadFromStorage(key, defaultValue) {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : defaultValue
  } catch {
    return defaultValue
  }
}

/**
 * Save value to localStorage
 * @param {string} key - Storage key
 * @param {any} value - Value to save
 */
export function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (e) {
    console.error('localStorage save error:', e)
  }
}

/**
 * Clear localStorage
 */
export function clearStorage() {
  try {
    localStorage.clear()
  } catch (e) {
    console.error('localStorage clear error:', e)
  }
}

/**
 * Get all storage keys for debugging
 * @returns {Array} Array of keys (for development only)
 */
export function getStorageKeys() {
  const keys = Object.keys(localStorage).filter(k =>
    k.startsWith('ttt_') // Only TicTacToe keys
  )
  return keys
}

export default loadFromStorage
