# TicTacToe MVP — Human vs AI with Trash-Talking ✨
**Status**: Product Owner Approved (Ready for Implementation)  
**Version**: 1.0.0  
**Last Updated**: Dec 2026

---

## Product Intent ✅ What This Game Is

A fun, browser-based **Human vs AI Tic-Tac-Toe** game where:
- Player = Human (X) vs AI = Smart opponent (O)
- AI uses minimax algorithm for perfect play (never loses)
- **Friendly banter/trash-talk** after EVERY move via Ollama API
- Best of 5 rounds — first to 3 wins clinches overall victory
- Role flipping after each round (winner → O/second, loser → X/first)
- Coin flip animation determines first player
- Chat logs banter across rounds, clears when game ends

---

## Technical Stack 🛠️

- **Frontend**: React + Vite (browser-only, no backend needed)
- **Storage**: localStorage for board state, chat log, round tracking, role preferences
- **AI Backend**: Ollama API via browser (`http://localhost:11434`)
- **AI Model**: `qwen3.5:9b` (or any available model, configurable via API key)
- **Accessibility**: WCAG 2.1 AA compliance (no dark mode in MVP)

---

## Features (MVP Scope) ✅ Confirmed

### Core Gameplay
1. **3x3 Grid**: Classic Tic-Tac-Toe rules
2. **Smart AI**: Minimax algorithm ensures perfect play (only wins or draws)
3. **Trash-Talk System**: Friendly banter after EVERY move from both players
4. **Role System**: 
   - **FIRST PLAYER** (moves first in each round): Uses X symbol
   - **SECOND PLAYER** (responds): Uses O symbol (this is always the AI)
   - **Winner rule**: Winner of a round becomes SECOND PLAYER (moves second, uses O) next round
   - **Loser rule**: Loser of a round becomes FIRST PLAYER (moves first, uses X) next round
   - **Draw rule**: Both players flip roles (winner→O, loser→X), then reset board for new round
   - Overall winner: First to 3 wins across the best-of-5 match
5. **Best of 5 Rounds**: First to 3 wins = overall match winner
6. **Draw Rule**: Drawn rounds reset, both continue playing (no win counter increment)

### UI Features
7. **Coin Flip Animation**: Determines who starts first (or uses persisted role)
8. **Role Preference**: Store player's role choice (always start as first/second)
9. **Chat Area**: Persistent chat log showing banter, clears after game ends
10. **API Key Prompt**: Empty input field at boot (testers enter own Ollama key)
11. **Base URL**: Defaults to `localhost:11434`

### Storage (localStorage)
12. **Board State**: Current 3x3 grid
13. **Round Results**: Wins for each round
14. **Chat Log**: Banter messages (persists across rounds, clears after game)
15. **Role Preference**: First/second player choice (persists indefinitely)
16. **API Key**: Stored in localStorage for convenience (empty by default)

---

## Requirements ✅ Functional Specs

### Round Game Loop
- Round starts with empty board
- **First player (X) makes move** → Trigger banter
- **Second player (O/AI) makes move** → Trigger banter
- **After EACH move**: 
  - Show loading spinner in chat for Ollama API
  - If response takes >3s, show quick banter fallback
  - Append to chat, scroll to bottom
- Win detection: X or O wins → Round ends
- **On win**: AI generates trash talk about winner
- **On lose**: AI generates trash talk about loser
- **On draw**: Reset board, new round starts
- **Role flip after round**: Winner → O, Loser → X
- **Best of 5 counter**: Track wins (X wins, O wins)
- **Overall winner**: First to 3 wins across all rounds
- **Match ends**: Someone reaches 3 wins OR 5 rounds complete

### AI Banter Timing
- Show loading spinner while waiting for Ollama response
- Store cached banter templates as fallback
- Retry API if response takes too long

### AI Behavior
- Uses minimax algorithm to find best move
- Only wins or draws (can't lose)
- Responds to human's trash-talking with witty banter
- Banter generated via Ollama API call

### UI/UX Requirements
1. Semantic HTML for accessibility
2. Keyboard navigation (Tab, Enter, Arrow keys)
3. WCAG 2.1 AA contrast checks
4. Clear visual feedback (hover states, focus rings)
5. No dark mode in MVP (light theme only)

---

## Constraints ✅ Boundaries

### What's Included (MVP)
- ✅ Local browser game (no backend server)
- ✅ Ollama API only (for AI + banter)
- ✅ localStorage state management
- ✅ Semantic HTML with accessibility
- ✅ Coin flip animation
- ✅ Empty API key field at startup

### What's Excluded (Future)
- ❌ Online multiplayer (WebSocket)
- ❌ Dark mode
- ❌ Configurable grid size
- ❌ Account system

---

## Acceptance Criteria ✅ Success Definition

The MVP is ready when Product Owner confirms:
1. **Game works in browser**: No backend server needed
2. **AI uses minimax**: Never loses, only wins/draws
3. **Chat persists**: Banter stays across rounds
4. **Best of 5 works**: Tracks wins, declares winner after 3 wins
5. **Role flipping**: Winner becomes O, loser becomes X
6. **Draw resets**: New round after draw
7. **Empty API key**: Field empty at boot for testers
8. **LocalStorage works**: Survives page refresh

---

## Acceptance Signals ✅ How to Know MVP Is Done

**PO knows spec satisfied when:**
1. Board renders 3x3 grid correctly
2. Human moves first or AI moves first (coin flip decided)
3. AI makes smart moves (minimax, never loses)
4. Banter appears on every move (via Ollama API)
5. Chat area shows all banter messages
6. Win condition triggers (X wins or O wins)
7. Draw resets board (no win counter increment)
8. Round ends → new round starts
9. Best of 5 counter tracks wins
10. "Game Over" shows after 3 wins
11. Role preference persists in localStorage
12. Empty API key field at startup accepts any key

---

## Milestone Plan → Break It Down 🚀

| Milestone | Description | Deliverables |
|-----------|-------------|--------------|
| **M1** | Core board + win detection | App.jsx, Board.jsx, WinDetector.jsx |
| **M2** | Round state + role flipping | RoundManager.jsx, RoundTracker.jsx |
| **M3** | Minimax AI + Ollama API | AI/MinimaxEngine.jsx, AI/OllamaConnector.jsx |
| **M4** | Trash-talk + chat area | Chat.jsx, BanterGenerator.jsx |
| **M5** | Coin flip + localStorage | CoinFlipAnimation.jsx, Settings.jsx |
| **M6** | API key prompt | Settings/ApiKeyPrompt.jsx |

---

## Open Questions ✅ Still to Decide

None! This is the final approved specification.

---

## Migration Notes (For Future Iterations)

When adding dark mode (future feature):
- Add `darkMode` toggle in settings
- Update theme system to support light/dark

When adding online multiplayer:
- Move from localStorage to backend database
- Replace minimax with networked game state

When adding configurable grid:
- Add grid size selector in settings
- Update win detection logic
