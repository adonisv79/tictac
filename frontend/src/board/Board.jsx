import React from 'react'
import Cell from './Cell.jsx'
import { getWinner } from '../utils/winDetector.js'

function Board({ board, xNext, handleMove, xWins, oWins, totalRounds, winner }) {
  const renderWinner = () => {
    if (winner === 'X') {
      return (
        <div className="winner-x">
          <h2>😎 X Wins!</h2>
          <p>Overall score: X {xWins} - {oWins} O</p>
          <p>Round {totalRounds} complete.</p>
        </div>
      )
    }
    if (winner === 'O') {
      return (
        <div className="winner-o">
          <h2>🎯 O Wins!</h2>
          <p>Overall score: X {xWins} - {oWins} O</p>
          <p>Round {totalRounds} complete.</p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="board">
      {renderWinner()}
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

      <div className="score">
        <p>X: {xWins} - {oWins}: O</p>
        <p>Round {totalRounds}/5</p>
      </div>
    </div>
  )
}

export default Board
