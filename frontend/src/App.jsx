import React, { useState, useEffect } from 'react'
import Board from './board/Board.jsx'
import Chat from './chat/Chat.jsx'
import CoinFlipAnimation from './ui/CoinFlipAnimation.jsx'
import ApiKeyPrompt from './settings/ApiKeyPrompt.jsx'
import { loadFromStorage, saveToStorage } from './utils/localStorage.js'
import { isWin, getWinner, getDrawState } from './utils/winDetector.js'
import { minimax } from './ai/MinimaxEngine.jsx'
import { generateBanter } from './ai/BanterGenerator.jsx'
import { OllamaConnector } from './ai/OllamaConnector.jsx'
import { loadingMessage, errorToBanter } from './utils/chatHelpers.js'

function App() {
  const [apiKey, setApiKey] = useState(loadFromStorage('apiKey', ''))
  const [apiKeyFocused, setApiKeyFocused] = useState(false)
  const [gameState, setGameState] = useState('start') // start, coinFlip, playing, gameOver
  const [board, setBoard] = useState(Array(9).fill(null))
  const [xNext, setXNext] = useState(true) // true = X to move, false = O to move
  const [roundTracker, setRoundTracker] = useState({
    winsX: 0,
    winsO: 0,
    totalRounds: 0
  })
  const [winner, setWinner] = useState(null) // null, 'X', 'O'
  const [drawState, setDrawState] = useState(false) // whether last round was a draw
  const [chat, setChat] = useState(['Welcome to TicTacToe! Enter your API key and play!'])
  const [rolePreference, setRolePreference] = useState(loadFromStorage('rolePreference', null)) // 'first' or 'second'
  const [roleSelection, setRoleSelection] = useState(null) // null, 'first'
  const [loading, setLoading] = useState(false)

  // Clear chat on game start
  useEffect(() => {
    if (gameState === 'playing') {
      setChat(['🎮 Ready to play TicTacToe!'])
    }
  }, [gameState])

  // Load role preference when game starts
  useEffect(() => {
    if (gameState === 'coinFlip' && !rolePreference) {
      // Show coin flip - will determine role
    } else if (gameState === 'playing' && !rolePreference) {
      // Already have preference from coin flip
    }
  }, [gameState, rolePreference])

  // AI Ollama connection
  const ollamaConnector = React.useMemo(() => {
    return new OllamaConnector('http://localhost:11434', apiKey)
  }, [apiKey])

  const handleApiKeyChange = (e) => {
    setApiKey(e.target.value.trim())
    saveToStorage('apiKey', e.target.value.trim())
  }

  const toggleRolePreference = async (role) => {
    await saveToStorage('rolePreference', role)
    setRolePreference(role)
    if (gameState !== 'start') {
      setGameState('coinFlip') // Go to coin flip with new preference
    }
  }

  const handleRoleSelection = async (selection) => {
    setRoleSelection(selection)
    // If selection is 'first', then X goes first (human), O goes second (AI)
    // After coin flip resolves, go to playing
    setTimeout(() => {
      setGameState('playing')
    }, 2000)
  }

  // Handle move
  const handleMove = async (index) => {
    if (board[index] !== null || !xNext || winner || drawState || gameState !== 'playing') {
      return
    }

    // Set loading state
    setLoading(true)

    // Make the move
    const newBoard = [...board]
    newBoard[index] = 'X'
    setBoard(newBoard)

    // Check win
    const winInfo = isWin(newBoard)
    if (winInfo) {
      const roundWinner = winInfo.winner
      handleWin(roundWinner, 'X')
      setLoading(false)
      return
    }

    // Check draw
    const draw = board.every((cell) => cell !== null)
    if (draw) {
      handleDraw()
      setLoading(false)
      return
    }

    // Generate banter for X's move
    const banterResponse = await generateBanter({
      model: 'qwen3.5:9b',
      apiKey: apiKey,
      message: `Player moved to cell ${index}. Board state: ${newBoard.map((c, i) => i === index ? c : (board[i] || 'empty')).join(' ')}\n\nYour turn, AI!\nRespond with friendly banter about this move. Keep it short (under 15 chars) and witty.`,
      system: 'You are a friendly TicTacToe bot. Respond briefly with banter.',
      temperature: 0.7
    })

    if (banterResponse) {
      setChat((prev) => [...prev, `**You**: ${banterResponse}`])
    }

    // AI's turn
    const aiMove = await OllamaConnector.getBestMove({
      board: newBoard,
      apiKey: apiKey,
      model: 'qwen3.5:9b',
      system: 'Return only the index of the best cell (0-8) where AI should place O. Use minimax to find perfect move.',
      temperature: 0.1
    })

    // Set next player to O
    setXNext(false)

    // AI moves
    if (aiMove !== null) {
      const newBoard = board
      newBoard[aiMove] = 'O'
      setBoard(newBoard)

      // Check win for AI
      const winInfo = isWin(newBoard)
      if (winInfo) {
        handleWin('O', 'O')
        setLoading(false)
        return
      }

      // Check draw
      const draw = newBoard.every((cell) => cell !== null)
      if (draw) {
        handleDraw()
        setLoading(false)
        return
      }

      // Generate banter for AI's move
      const aiBanter = await generateBanter({
        model: 'qwen3.5:9b',
        apiKey: apiKey,
        message: `AI moved to cell ${aiMove}. Board state: ${newBoard.map((c) => c || 'empty').join(' ')}\n\nYour move, player! How did you respond?`,
        system: 'You are a trash-talking opponent. Respond briefly (under 15 chars) with witty banter.',
        temperature: 0.7
      })

      if (aiBanter) {
        setChat((prev) => [...prev, `**AI**: ${aiBanter}`])
      }

      setLoading(false)
    }

    setXNext(true)
  }

  const handleWin = async (winnerOfRound, whoWon) => {
    setWinner(winnerOfRound)
    const roundWinner = whoWon === 'X' ? 'loser' : 'winner'
    const banter = await generateBanter({
      model: 'qwen3.5:9b',
      apiKey: apiKey,
      message: `Round won by ${winnerOfRound}! ${roundWinner} says: ${roundWinner === 'winner' ? 'Nice work!' : 'You lost!'}`
    })

    setChat((prev) => {
      let newChat = [...prev, `**${winnerOfRound}** wins this round!`]
      if (banter) {
        newChat = [...newChat, `**${roundWinner}** says: ${banter}`]
      }
      return newChat
    })

    // Flip roles
    const newRounds = {
      winsX: winnerOfRound === 'X' ? roundTracker.winsX + 1 : roundTracker.winsX,
      winsO: winnerOfRound === 'O' ? roundTracker.winsO + 1 : roundTracker.winsO,
      totalRounds: roundTracker.totalRounds + 1
    }
    setRoundTracker(newRounds)

    // Check game over
    if (newRounds.winsX >= 3 || newRounds.winsO >= 3 || newRounds.totalRounds >= 5) {
      // Check who reached 3 wins
      if (newRounds.winsX >= 3) {
        setWinnerState('X_wins')
      } else if (newRounds.winsO >= 3) {
        setWinnerState('O_wins')
      } else {
        // All 5 rounds, no one reached 3 wins? Draw match
        setWinnerState('match_draw')
      }
    } else {
      // Flip roles for next round
      setXNext(true) // X (loser) goes first
      setDrawState(false)
    }

    if (rolePreference) {
      // If player had role preference, apply to next round
      // Reset board
      setBoard(Array(9).fill(null))
      setWinner(null)
      setDrawState(false)
    }
  }

  const handleDraw = async () => {
    setDrawState(true)
    const drawBanter = await generateBanter({
      model: 'qwen3.5:9b',
      apiKey: apiKey,
      message: 'Game drew! Reset new round.'
    })
    setChat((prev) => [...prev, 'It\'s a draw! Resetting new round.'])
    // Reset board
    setBoard(Array(9).fill(null))
  }

  const handleWinState = (state) => {
    console.log('Winner:', state)
    setWinner(state)
  }

  const handleGameOver = () => {
    if (rolePreference) {
      // Reset to start screen so player can choose role for next game
      setGameState('start')
    }
  }

  const handleRefresh = (e) => {
    e.preventDefault()
    setBoard(Array(9).fill(null))
    setXNext(true)
    setWinner(null)
    setDrawState(false)
    setRoundTracker({ winsX: 0, winsO: 0, totalRounds: 0 })
    if (rolePreference) {
      setRolePreference(null) // Reset role preference for next game
    }
  }

  return (
    <div>
      {gameState === 'start' && (
        <form onSubmit={handleRefresh}>
          <ApiKeyPrompt
            apiKey={apiKey}
            apiKeyChange={handleApiKeyChange}
            apiKeyFocused={apiKeyFocused}
            apiKeyFocusChange={setApiKeyFocused}
          />
          <button type="submit">Start Game</button>
        </form>
      )}

      {gameState === 'coinFlip' && (
        <CoinFlipAnimation
          rolePreference={rolePreference}
          roleSelection={roleSelection}
          roleSelectionOptions={['first', 'second']}
          roleSelectionSelection={handleRoleSelection}
          roleToggle={toggleRolePreference}
        />
      )}

      {gameState === 'playing' && (
        <>
          <Board
            board={board}
            xNext={xNext}
            handleMove={handleMove}
            xWins={roundTracker.winsX}
            oWins={roundTracker.winsO}
            totalRounds={roundTracker.totalRounds}
            winner={winner}
          />
          <Chat chat={chat} loading={loading} />
        </>
      )}
    </div>
  )
}

export default App
