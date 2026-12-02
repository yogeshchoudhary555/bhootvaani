# BhootVaani — Story Engine Requirements

## Introduction
BhootVaani resurrects dead dial-a-story radio as a voice-first interactive
horror drama. The user tunes a haunted 1962 frequency, speaks to its host,
and their choices change the haunting. This spec is the source of truth for
the story engine; `story.js` implements it and the Kiro hook validates it.

## Requirements

### Requirement 1 — Tuning gate
**User story:** As a listener, I want to physically tune a dial so the
haunting feels discovered, not opened like a menu.
1. WHEN the user powers on the radio THEN the system SHALL play generated
   static whose loudness follows distance from 13.13 MHz.
2. WHEN the dial reaches 13.13 THEN the system SHALL start the story and
   speak the first narration aloud.

### Requirement 2 — Voice-first interaction
**User story:** As a caller, I want to answer the ghost by speaking, in
Hindi or English, the way radio callers did.
1. WHEN the user speaks THEN the system SHALL match the utterance against
   the current node's bilingual keywords and advance the story.
2. IF speech recognition is unavailable or fails THEN the system SHALL
   accept typed input with identical matching.
3. WHEN narration is shown THEN the system SHALL also speak it with the
   Web Speech API in the selected language (hi-IN / en-IN).

### Requirement 3 — State that visibly changes
**User story:** As a listener, I want my choices to change the haunting so
the drama feels alive.
1. WHEN a choice is taken THEN the system SHALL apply its haunting/trust
   effects and inventory grants, and re-render the meters.
2. WHEN haunting crosses 30/60 THEN narration SHALL gain state-constrained
   flavour lines and a distant bell.
3. WHEN a choice requires an inventory item THEN it SHALL only be offered
   while the item is held.

### Requirement 4 — Multiple endings
1. THE story graph SHALL have at least three endings (dawn / host / trapped).
2. WHEN an ending node is reached THEN the system SHALL show an ending card
   and offer a restart.

### Requirement 5 — Graph integrity (hook-enforced)
1. EVERY choice target SHALL exist as a node.
2. EVERY non-ending node SHALL offer at least one choice.
3. EVERY node SHALL carry both English and Hindi narration.
4. THE graph SHALL be validated by `scripts/validate-story.js` on save.
