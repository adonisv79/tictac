import { getWinLines, isWin, getDrawState, resetBoard } from '../utils/winDetector.js'

/**
 * Minimax Algorithm for TicTacToe
 * Returns best move index (0-8) for the current player
 * AI (O) always plays as second player
 */

const PLAYER = {
  EMPTY: null,
  X: 'X', // Human
  O: 'O' // AI
}

/**
 * Minimax recursive function
 */
function minimaxRecursive(board, depth, isMax, alpha, beta) {
  const result = isWin(board)
  if (result !== null) {
    // AI wins
    if (result.winner === PLAYER.O) {
      return 10 - depth
    }
    // Player wins (bad for AI)
    if (result.winner === PLAYER.X) {
      return depth - 10
    }
  }

  if (getDrawState(board) || depth >= 9) {
    return 0
  }

  // AI's turn
  if (isMax) {
    let maxEval = -Infinity
    for (let i = 0; i < 9; i++) {
      if (!board[i]) {
        board[i] = PLAYER.O
        const evalVal = minimaxRecursive(board, depth + 1, false, alpha, beta)
        board[i] = PLAYER.EMPTY
        maxEval = Math.max(maxEval, evalVal)
        alpha = Math.max(alpha, evalVal)
        if (beta ≤ alpha) {
          break
        }
      }
    }
    return maxEval
  } else {
    // Human's turn
    let minEval = Infinity
    for (let i = 0; i < 9; i++) {
      if (!board[i]) {
        board[i] = PLAYER.X
        const evalVal = minimaxRecursive(board, depth + 1, true, alpha, beta)
        board[i] = PLAYER.EMPTY
        minEval = Math.min(minEval, evalVal)
        beta = Math.min(beta, evalVal)
        if (beta <= alpha) {
          break
        }
      }
    }
    return minEval
  }
}

/**
 * Get best move for AI
 * @param {Array} board - Current board state
 * @returns {number|null} Best move index or null if full
 */
export function minimax(board) {
  // Check for available moves
  const available = board.map((cell, i) => cell === null ? i : null).filter((v) => v !== null)

  if (available.length === 0) {
    return null
  }

  // First move optimization
  const emptyCells = board.filter((cell) => cell === null).length
  if (emptyCells === 9) {
    return 4 // Center is best first move
  }
  if (emptyCells === 8) {
    // If center empty, take it
    if (board[4] === null) {
      return 4
    }
    // Take a corner
    const corners = [0, 2, 6, 8]
    const bestCorner = corners[Math.floor(Math.random() * corners.length)]
    return bestCorner
  }

  // Full minimax with alpha-beta pruning
  let bestMove = null
  let bestVal = -Infinity

  for (let i = 0; i < 9; i++) {
    if (!board[i]) {
      board[i] = PLAYER.O
      const moveVal = minimaxRecursive(board, 0, false, -Infinity, Infinity)
      board[i] = PLAYER.EMPTY

      if (moveVal > bestVal) {
        bestVal = moveVal
        bestMove = i
      }
    }
  }

  return bestMove
}

export default { minimax }
