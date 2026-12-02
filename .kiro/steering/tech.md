# Steering — Tech

- Vanilla HTML/CSS/JS only; no build step, no API keys, no tracking.
- Web Speech API for voice in/out; WebAudio for generated ambience.
- All story content lives in `story.js`; engine logic in `app.js`.
- Any story edit must pass `node scripts/validate-story.js`.
