# TicTacToe MVP — Human vs AI with Trash-Talking 🎯

**Status**: Product Owner Approved - Ready for Development  
**Version**: 1.0.0  
**Stack**: React + Vite (Browser-only, no backend needed)  
**AI**: Ollama API via browser (`localhost:11434`)

---

## 🎮 What This Project Is

A fun, browser-based **Tic-Tac-Toe** game where:
- **Human vs AI**: You (X) plays against smart minimax AI (O)
- **Minimax AI**: Perfect play - only wins or draws, never loses
- **Friendly Banter**: Smart trash-talk after EVERY move via Ollama API
- **Best of 5**: First to 3 wins wins the match
- **Role Flipping**: Winner becomes O (second player), loser becomes X (first player)
- **Coin Flip**: Determines who starts first when no preference saved
- **Persistent Chat**: Banter log across rounds, clears after game

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18+ 
- Ollama installed locally (pull model first): `ollama pull qwen3.5:9b`
- Port 11434 available on localhost (Ollama default)

### Installation
1. **Clone or create**: `git clone <repo> || cp -r tictac .`
2. **Install deps**:
   ```bash
   npm install
   ```
3. **Start dev server**:
   ```bash
   npm run dev
   ```
4. **Open in browser**: `localhost:5173` (or configured port)

### First Time Setup
1. Visit the app
2. Enter your Ollama API key (leave empty to use default localhost)
3. Start playing!

---

## 📁 Project Structure

```
tictac/
├── frontend/
│   ├── src/
│   │   ├── App.jsx              # Main app component
│   │   ├── board/
│   │   │   ├── Board.jsx         # 3x3 grid
│   │   │   ├── Cell.jsx          # Individual cell
│   │   │   └── WinDetector.jsx   # Win condition logic
│   │   ├── ai/
│   │   │   ├── MinimaxEngine.jsx # Perfect play
│   │   │   ├── OllamaConnector.jsx # API calls
│   │   │   └── BanterGenerator.jsx # Generate banter
│   │   ├── chat/
│   │   │   ├── Chat.jsx          # Chat area component
│   │   │   └── chatHelpers.js    # Chat utilities
│   │   ├── rounds/
│   │   │   ├── RoundManager.jsx   # Best of 5 tracking
│   │   │   └── RoleFlipper.jsx   # Role flipping after round
│   │   ├── settings/
│   │   │   ├── ApiKeyPrompt.jsx   # Ollama API key input
│   │   │   └── Settings.jsx       # Role preference toggle
│   │   ├── ui/
│   │   │   ├── CoinFlipAnimation.jsx # Opening animation
│   │   │   ├── LoadingSpinner.jsx  # For API calls
│   │   │   └── Button.jsx         # Reusable components
│   │   └── utils/
│   │       ├── winDetector.js     # Win detection logic
│   │       ├── banterTemplates.js # Fallback banter
│   │       └── localStorage.js    # Storage helpers
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
├── docs/
│   ├── SPEC.md                    # Product specification
│   └── AGENTS.md                  # Agent rules
├── epics/
│   ├── TIC-TAC-TOE-MLP-v1.yaml    # Epic milestone plan
│   └── TIC-TAC-TOE-MVP.v1.yaml    # Legacy spec (backup)
├── .agents/
│   ├── skills/                    # 16 agent skills
│   └── skills.json               # Skills manifest
├── .gitignore
└── README.md
```

---

## 📝 Available Commands

```bash
# Development
npm run dev           # Start dev server
npm run build         # Build for production
npm run preview       # Preview production build

# Testing
npm test              # Run tests
npm run test:watch    # Watch mode for tests

# Accessibility Audit
npm run lint:a11y     # WCAG audit
```

---

## 🧪 Testing

### Unit Tests
- **Win Detection**: `npx vitest src/board/WinDetector.test.jsx`
- **Minimax Engine**: `npx vitest src/ai/MinimaxEngine.test.jsx`
- **Round Manager**: `npx vitest src/rounds/RoundManager.test.jsx`

### Run All Tests
```bash
npm test
```

---

## ♿ Accessibility (WCAG 2.1 AA)

### Requirements
- Semantic HTML elements (`<main>`, `<nav>`, etc.)
- Keyboard navigation (Tab, Enter, Arrow keys)
- ARIA labels for screen readers
- Contrast ratio ≥ 4.5:1
- No dark mode (light theme only)
- Focus indicators visible

### Automated Checks
```bash
npm run lint:a11y
```

### Manual Testing
1. Use only keyboard (Tab, Enter, Arrow keys)
2. Screen reader with NVDA/JAWS
3. Zoom text to 200%

---

## 🤖 AI Banter System

### How It Works
1. Player makes move
2. Check if AI needs to respond (AI uses minimax)
3. **Generate banter**:
   - Call Ollama API (`localhost:11434/api/generate`)
   - Include move context, game state, previous banter
   - Use `qwen3.5:9b` model
4. Display with loading spinner
5. If API timeout (>3s), show fallback banter
6. Retry if failed

### Fallback Banter Templates
- "Nice shot!"
- "Not bad, but can do better!"
- "That move? Bold! And maybe stupid!"

---

## 🎯 AI Minimax Algorithm

### Strategy
- Recursive minimax search
- Depth: 9 (full tree for 3x3)
- Alpha-beta pruning enabled
- Always perfect play (unbeatable)

### Implementation
See `frontend/src/ai/MinimaxEngine.jsx`

---

## 📊 Best of 5 System

### Tracking
- Store: `localStorage.setItem('roundTracker', {...})`
- Keys:
  - `winsX`: First player (X) wins
  - `winsO`: Second player (O) wins  
  - `totalRounds`: Current round count
- Reset when: Someone reaches 3 wins

### Game End Conditions
1. Someone wins: `winsX >= 3` or `winsO >= 3`
2. All 5 rounds played: `totalRounds >= 5`
3. Show "Game Over" screen

---

## 🎨 UI Components

### Key Components
- **Board**: 3x3 grid with cell clicks
- **Chat**: Scrollable message area
- **Coin Flip**: Animation with rotation
- **Settings**: Toggle first/second player role
- **Loading Spinner**: For API calls

---

## 🔐 Security

### API Key Handling
- Store in localStorage (user-supplied key)
- Never log API key
- Allow blank to use default localhost
- Clear key on game reset (optional)

---

## 🚧 Known Issues (Post-MVP)

- [ ] Network disconnect handling (Ollama offline?)
- [ ] Banter context not persistent enough
- [ ] AI banter responses could be more witty
- [ ] Loading spinner could improve UX

---

## 📚 Next Steps After MVP

### Phase 1 (Post-MVP)
- Unit tests
- CI/CD pipeline
- Accessibility audit
- Performance optimization

### Phase 2 (Future Features)
- Dark mode toggle
- Online multiplayer
- Configurable grid size
- Account system

---

## 📄 License

MIT License - Feel free to use this for your own game!

---

**Built with React + Vite** - No backend needed, just your local Ollama!
