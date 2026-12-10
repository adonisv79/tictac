import React, { useState } from 'react'

function CoinFlipAnimation({ rolePreference, roleSelectionOptions, roleSelectionSelection }) {
  // Animation state
  const [isFlipping, setIsFlipping] = useState(true)

  // If preference already set, show selection options
  return (
    <div className="coinFlipContainer">
      <h2>TicTacToe - Best of 5</h2>
      <p>Choose your role, or let the coin flip decide!</p>

      <div className="coinFlipOptions">
        <button
          className="coinFlipOption"
          onClick={() => roleSelectionSelection('first')}
          aria-label="Select first player"
        >
          Start as FIRST (goes first)
        </button>

        <button
          className="coinFlipOption"
          onClick={() => roleSelectionSelection('second')}
          aria-label="Select second player"
        >
          Start as SECOND (goes after AI)
        </button>

        <div className="coinFlipOr">OR</div>

        <button
          className="coinFlipOption"
          onClick={() => roleSelectionSelection('auto')}
          aria-label="Auto-flip random"
        >
          🪙 Flip the coin (random)
        </button>
      </div>

      {rolePreference && (
        <div className="coinFlipResult">
          <p>Saved! You'll always start as: {'"' + rolePreference + '"'}</p>
        </div>
      )}
    </div>
  )
}

export default CoinFlipAnimation
