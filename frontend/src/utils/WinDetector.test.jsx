import { describe, it, expect } from 'vitest';
import { isWin, getDrawState, resetBoard } from './winDetector.js';

describe('WinDetector', () => {
  it('should detect X win on row', () => {
    const board = ['X', 'X', 'X', null, null, null, null, null, null];
    const result = isWin(board);
    expect(result).toEqual({ winner: 'X', cell: 0 });
  });

  it('should detect O win on diagonal', () => {
    const board = [null, null, null, null, 'O', null, null, null, 'O'];
    const result = isWin(board);
    expect(result).toEqual({ winner: 'O', cell: 4 });
  });

  it('should return null when no win', () => {
    const board = ['X', 'O', 'X', null, null, null, null, null, null];
    const result = isWin(board);
    expect(result).toBeNull();
  });

  it('should return null when board is full (no win)', () => {
    const board = ['X', 'O', 'O', 'X', 'O', 'X', 'O', 'X', null];
    const result = isWin(board);
    expect(result).toBeNull();
  });
});

describe('getDrawState', () => {
  it('should return true when board is full', () => {
    const board = ['X', 'O', 'O', 'X', 'O', 'X', 'O', 'X', 'O'];
    const result = getDrawState(board);
    expect(result).toBe(true);
  });

  it('should return false when board has empty cells', () => {
    const board = ['X', null, 'O', null, null, null, null, null, null];
    const result = getDrawState(board);
    expect(result).toBe(false);
  });
});

describe('resetBoard', () => {
  it('should return empty board array', () => {
    const board = resetBoard();
    expect(board).toHaveLength(9);
    expect(board.every((c) => c === null)).toBe(true);
  });
});
