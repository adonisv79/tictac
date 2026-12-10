import React from 'react';
import Cell from './Cell';

function Board({ board, xNext, handleMove, xWins, oWins, totalRounds, winner }) {
  return (
    <div className="board">
      {winner && (
        <div className="winner-message wins">
          <h2>🎉 {winner === 'X' ? 'X' : 'O'} Wins!</h2>
          <p>Score: {xWins} - {oWins}</p>
          <p>Round {winner === 'X' ? 'X' : 'O'} wins the match!</p>
        </div>
      )}
      <div className="board-row">
        <Cell
          index={0}
          cellValue={board[0]}
          handleClick={() => handleMove(0)}
        />
        <Cell
          index={1}
          cellValue={board[1]}
          handleClick={() => handleMove(1)}
        />
        <Cell
          index={2}
          cellValue={board[2]}
          handleClick={() => handleMove(2)}
        />
      </div>
      <div className="board-row">
        <Cell
          index={3}
          cellValue={board[3]}
          handleClick={() => handleMove(3)}
        />
        <Cell
          index={4}
          cellValue={board[4]}
          handleClick={() => handleMove(4)}
        />
        <Cell
          index={5}
          cellValue={board[5]}
          handleClick={() => handleMove(5)}
        />
      </div>
      <div className="board-row">
        <Cell
          index={6}
          cellValue={board[6]}
          handleClick={() => handleMove(6)}
        />
        <Cell
          index={7}
          cellValue={board[7]}
          handleClick={() => handleMove(7)}
        />
        <Cell
          index={8}
          cellValue={board[8]}
          handleClick={() => handleMove(8)}
        />
      </div>
      <div className="score-display">
        <p>Score: X {xWins} - {oWins} O</p>
        <p>Round {totalRounds}/5</p>
      </div>
    </div>
  );
}

export default Board;
