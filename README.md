# Treasure Hunt Clue Board

A simple browser-based clue board for running a physical treasure hunt game at home. No server, no install, no terminal — just open `index.html` in the browser of your choice and play.

## Why this exists

This project was created as a small surprise treasure hunt for my wife, designed to be easy to set up while reducing the need for excessive printed clues.

## What it does

The board displays a grid of locked slots. Each slot hides a QR code behind a 4-digit PIN. When a player enters the correct code, the slot flips open and reveals the QR code. Scanning it with a phone shows a clue — a sentence describing where the next location is hidden in the house.

-  Each slot is locked until the correct PIN is entered
-  Correct PIN reveals a scannable QR code with the next clue
-  Wrong PIN shakes the card — no other feedback, keeping the mystery
-  Everything (PINs, clues, riddle, title) is configured in a single `config.js` file
-  Works fully offline after a one-time setup

## How to set it up

1. **Edit `config.js`** — open it in any text editor and fill in your own PINs and clue sentences for each slot. Add an opening riddle whose answer is the first PIN.
2. **Open `index.html`** in the browser of your choice (internet needed the first time to load the QR library).
3. For **full offline use**: download `qrcode.min.js` from the URL in `lib/README.txt` and save it as `lib/qrcode.min.js`.
4. Press **F11** for fullscreen if you're displaying it on a screen for players to approach.

## File structure

```
index.html       ← open this to run the game
config.js        ← edit this to set your PINs, clues, and riddle
style.css        ← visual styling
app.js           ← game logic
lib/
  qrcode.min.js  ← QR library (download once for offline use)
```

## Origin

This project was generated in a single prompt conversation with [Claude](https://claude.ai) (Anthropic). It required no manual coding — just a description of what was needed.

## License

Free to use, download, distribute, or modify — no restrictions, no attribution required. Do whatever you want with it.

---

*If you ever stumble across this and actually find it useful, send me a message — I'd love to know someone else got a treasure hunt out of it!*
