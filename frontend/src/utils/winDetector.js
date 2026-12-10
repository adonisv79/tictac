/**
 * Win detection for TicTacToe
 */

const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6]            // diagonals
];

/**
 * Check if there's a winner
 */
export const isWin = (board) => {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], cell: line[0] };
    }
  }
  return null;
};

/**
 * Get winner for display
 */
export const getWinner = (board) => {
  const winInfo = isWin(board);
  return winInfo ? winInfo.winner : null;
};

/**
 * Check if board is a draw (full with no winner)
 */
export const getDrawState = (board) => {
  return board.every((cell) => cell !== null);
};

/**
 * Reset board for new round
 */
export const resetBoard = () => {
  return Array(9).fill(null);
};

/**
 * Get all win lines
 */
export const getWinLines = () => {
  return WIN_LINES;
};

export default isWin;
