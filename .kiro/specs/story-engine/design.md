# BhootVaani — Story Engine Design

## Architecture
Static, dependency-free web app (runs anywhere, including GitHub Pages):

- `story.js` — declarative story graph: nodes with bilingual narration,
  choices (label EN/HI, voice keywords, target, effects, item gates),
  endings. Data only; no logic.
- `app.js` — engine: state machine over the graph, haunting/trust meters,
  inventory ("things you shouldn't have picked up"), state-constrained
  narration flavour, Web Speech recognition/synthesis, WebAudio ambience
  (generated static + mains hum + bell — no copyrighted audio).
- `index.html` / `styles.css` — 1960s radio set UI with glowing dial.
- `scripts/validate-story.js` — graph validator run by the Kiro hook and
  in CI-style checks; fails on dead targets, dead ends, missing language.

## Key decisions
- **Resurrection fit:** the dead technology is dial-a-story / call-in radio
  drama; today's innovation is voice-native branching with a stateful
  haunting, bilingual (Hindi/English) by design.
- **No server, no keys:** narration is state-constrained and deterministic,
  so judges can test offline of any API; voice uses platform Web Speech.
- **Dread over gore:** steering file keeps horror in sound and implication.

## Data flow
Dial → tuned gate → node narration (log + speech) → utterance/button →
keyword match → effects applied → next node → ending card.
