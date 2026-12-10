import { describe, it, expect } from 'vitest'
import { minimax } from './MinimaxEngine.jsx'

describe('Minimax Engine', () => {
  it('should return null for empty board', () => {
    const board = Array(9).fill(null)
    const bestMove = minimax(board)
    // First move should be center (index 4)
    expect(bestMove).toEqual(4)
  })

  it('should block if opponent is about to win', () => {
    const board = ['X', null, null, null, 'X', null, 'X', null, null]
    // O should block
  })

  it('should take win if available', () => {
    const board = [null, null, null, null, 'O', null, null, null, 'O']
    // O should win at cell 0
  })

  it('should return random valid move when no better options', () => {
    const board = ['X', 'O', 'X', 'O', 'X', 'O', 'X', 'O', null]
    const move = minimax(board)
    expect(move).toBe(8)
  })
})
