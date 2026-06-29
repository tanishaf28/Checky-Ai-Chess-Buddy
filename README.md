# ♟️ Checky Chess Game 

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)
![No Dependencies](https://img.shields.io/badge/AI%20App-Zero%20Dependencies-success)

Two ways to play chess in this repo, one of them plays back.
Play withAI CHECKY Here: https://tanishaf28.github.io/Checky-Ai-Chess-Buddy/checky-ai-chess-buddy/

| | [**AI Chess**](#-ai-chess-the-main-event) | [Classic Chess](#-classic-chess-app) |
|---|---|---|
| Opponent | Minimax + alpha-beta search, 3 difficulty levels | Random legal move |
| Stack | Single HTML file, zero dependencies | React, chess.js, react-chessboard, Howler |
| Setup | None, just open the file | `npm install && npm start` |
| Best for | Actually trying to win against something that thinks | A polished menu-driven app with music |

---

## ♛ AI Chess (the main event)

**Location:** [`checky-ai-chess-buddy/index.html`](checky-ai-chess-buddy/index.html)

A complete chess engine and AI opponent built from scratch in one self-contained HTML file. No frameworks, no build step, no `node_modules`. Open it in a browser and you're playing.

```
Open checky-ai-chess-buddy/index.html in any browser. That's the entire setup.
```

You play **White**. The AI plays **Black** and replies automatically after every move.

### How the AI actually thinks

The engine runs a depth-limited **minimax search with alpha-beta pruning**, the same family of algorithm real chess engines use, just intentionally shallow:

1. **Generate legal moves** for the side to move (pseudo-legal moves are filtered out if they'd leave that side's own king in check).
2. **Search** recursively: White maximizes the resulting score, Black (the AI) minimizes it.
3. **Prune** branches that can't change the outcome (alpha-beta), and search captures first so pruning kicks in earlier and harder.
4. **Evaluate** the position at the bottom of the search using:
   - **Material**: pawn 100, knight 320, bishop 330, rook 500, queen 900, king 20000.
   - **Piece-square tables** for pawns and knights, rewarding center control and forward advancement, so the AI doesn't just count points, it has a sense of good squares.
5. **Pick a move**: best score for Black wins; ties are broken randomly so the AI isn't robotically predictable.

### Difficulty = search depth

| Difficulty | Depth | Personality |
|---|---|---|
| **Easy** | 1 ply | Mostly greedy. ~35% of the time it deliberately plays a near-best move instead of the top one, so it feels human and beatable. |
| **Medium** | 2 ply | Thinks one full move ahead for both sides. Default. |
| **Hard** | 3 ply | Sees further into tactics. Much harder to outplay in the short term. |

Switch difficulty mid-game from the dropdown; it applies to the AI's next move.

> **Why stop at depth 3?** Legality checking re-derives the board and checks for attacks at every search node rather than using incremental make/unmake. That's simpler to get *correct* but costs more per node. Depth 3 with alpha-beta and capture-ordering stays instantly responsive in plain JS, which mattered more here than squeezing out one more ply.

### A real rules engine, not a library

Every chess rule is hand-implemented (no chess.js, no third-party engine):

- ✅ Legal moves for every piece, including pins (moves that expose your own king are rejected)
- ✅ Captures
- ✅ Check, checkmate, and stalemate detection
- ✅ Castling, kingside and queenside, with correct rights tracking (revoked when a king/rook moves *or* a rook is captured on its home square; blocked if the king is in, passes through, or lands in check)
- ✅ En passant
- ✅ Pawn promotion with a piece-choice popup for you; the AI evaluates all four promotion options and plays whichever scores best

### Proven correct, not just "looks right"

The move generator was checked against [**perft**](https://www.chessprogramming.org/Perft), the standard node-counting technique engine developers use to catch subtle rule bugs:

| Position | Depth | Result | Expected |
|---|---|---|---|
| Starting position | 1 → 4 | 20, 400, 8902, 197281 | ✅ exact match |
| "Kiwipete" (the classic castling/en passant/pin stress test) | 1 → 3 | 48, 2039, 97862 | ✅ exact match |

If you've ever debugged a chess engine, you know what it means for Kiwipete to pass on the first real test.

### Everything else packed in

- Click a piece to see legal moves highlighted (dot = quiet move, ring = capture)
- Last-move highlight + a red glow on a king in check
- Smooth slide animation on every move
- Move history panel in simplified algebraic notation (with `+`/`#` and disambiguation)
- Synthesized sound effects for moves, captures, check, and game over, generated live via the Web Audio API (zero audio files)
- Undo that rewinds a full round (AI's reply + your move) so you can retry
- New Game button and live difficulty selector

### Known simplifications

- No fifty-move-rule or insufficient-material draw detection (checkmate/stalemate only)
- SAN is simplified (no draw-offer annotations etc.)
- No opening book or endgame tablebase: it's pure search plus a lightweight evaluation, so it can misplay quiet positional middlegames even though it won't miss tactics inside its search depth

---

## ♞ Classic Chess App

**Location:** [`src/`](src/)

A menu-driven React app: Main Menu → Game → How to Play / Settings / Credits.

- Full rule enforcement via [chess.js](https://github.com/jhlywa/chess.js)
- Drag-and-drop board via [react-chessboard](https://github.com/Clariity/react-chessboard)
- Random player color each game
- Opponent plays a **random legal move** after a short delay (no evaluation, no lookahead, just `game.moves()` and a dice roll)
- Background music and sound via [Howler.js](https://howlerjs.com/), toggleable in Settings

```bash
npm install
npm start
```

Opens at [http://localhost:3000](http://localhost:3000). Also available: `npm run build`, `npm test`.

```
src/
  App.js                # Router setup + background music bootstrap
  pages/
    Main.jsx             # Main menu
    Game.jsx             # Chessboard, move handling, bot opponent
    Settings.jsx          # Music toggle
    HowToPlay.jsx         # Rules / instructions page
    Credits.jsx           # Credits page
  components/
    Button.jsx            # Shared button component
  utils/
    soundManager.js        # Howler sound instances
```

---

## Repo Layout

```
chess-game/
  README.md                    # you are here
  src/                          # Classic React chess app
  public/
  checky-ai-chess-buddy/
    index.html                  # AI Chess: engine + minimax AI + UI, all in one file
```

**TL;DR:** if you want a game that pushes back, open [`checky-ai-chess-buddy/index.html`](checky-ai-chess-buddy/index.html).
