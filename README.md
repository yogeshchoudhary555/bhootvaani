# BhootVaani — The Ghost Frequency

**Live app:** https://yogeshchoudhary555.github.io/bhootvaani/

A voice-first interactive radio horror drama. Tune a haunted 1962 frequency,
speak to its midnight host Meera in Hindi or English, and watch your choices
change the haunting. Built for **Kiroween 2026 — Resurrection**: dead
dial-a-story radio, brought back to life with today's voice technology.

## How to play
1. Open the live app (Chrome recommended for voice).
2. Press **Power On**, then tune the dial to **13.13**.
3. Answer Meera by **speaking** (🎙 button), tapping a choice, or typing.
4. Watch the haunting/trust meters and your inventory — "things you
   shouldn't have picked up" unlock (and endanger) later choices.
5. Reach one of three endings: The Sign-Off, The New Host, or The Audience.

## Run locally
No build step. Open `index.html`, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## How Kiro was used
Spec-driven development with Kiro: requirements, design and tasks live in
`.kiro/specs/story-engine/`; horror-writing and product steering in
`.kiro/steering/`; a file-save hook in `.kiro/hooks/` runs
`scripts/validate-story.js` to guarantee story-graph integrity (all choice
targets exist, no dead ends, bilingual narration, known item gates) before
any story edit ships.

## Tech
Vanilla HTML/CSS/JS · Web Speech API (hi-IN / en-IN voice in & out) ·
WebAudio generated ambience (static, hum, bell — no copyrighted audio) ·
declarative story graph in `story.js` with a state-machine engine in `app.js`.

## License
MIT — see `LICENSE`.
