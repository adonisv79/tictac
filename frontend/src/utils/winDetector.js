/**
 * Win detection for TicTacToe
 * Returns winner info if win detected, or null for no win
 */

const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
  [0, 4, 8], [2, 4, 6]             // diagonals
]

/**
 * Check if there's a winner
 * @param {Array} board - Array of 9 cells
 * @returns {Object|null} Winner info or null if no win
 */
export const isWin = (board) => {
  for (const line of WIN_LINES) {
    const [a, b, c] = line
    if (
      board[a] &&
      board[a] === board[b] &&
      board[a] === board[c]
    ) {
      return {
        winner: board[a],
        cell: line[0]
      }
    }
  }
  return null
}

/**
 * Get winner for display
 * @param {Array} board
 * @returns {string|null} 'X', 'O', or null
 */
export const getWinner = (board) => {
  const winInfo = isWin(board)
  return winInfo ? winInfo.winner : null
}

/**
 * Check if board is a draw (full with no winner)
 * @param {Array} board
 * @returns {boolean}
 */
export const getDrawState = (board) => {
  return board.every((cell) => cell !== null)
}

/**
 * Reset board for new round
 */
export const resetBoard = () => {
  return Array(9).fill(null)
}

/**
 * Get all win lines
 * @returns {Array} Array of cell index arrays
 */
export const getWinLines = () => {
  return WIN_LINES
}

export default isWin
