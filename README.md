# CASE FILES: THE SILENT WITNESS

A browser-based detective investigation game built with HTML5, CSS3, Vanilla JavaScript, SVG, and LocalStorage.

## The Mystery (Developer-Only Solution)

### Actual Murderer: Sophia Carter — Financial Advisor
### Motive: Embezzlement
### Method: Poisoned whiskey (slow-acting toxin)
### Locked Room: Auto-locking office door; closed firmly behind her

### The Crime
Alexander Reed, owner of Reed Corporation, discovered that his financial advisor Sophia Carter had been embezzling funds through a shell company. He planned to confront her and fire her. Sophia, fearing prison and loss of everything, poisoned his whiskey during a late-night "financial review" meeting. Alexander dropped his glass (the broken glass near the desk) as the poison took effect. Sophia waited for him to die, then left the office. The door's self-locking deadbolt engaged when she closed it firmly, making the room appear locked from the inside. She then removed the incriminating financial document from his desk.

### The Timeline
- 6:00 PM — Victor Hayes (business partner) has a heated final meeting with Alexander; leaves angry
- 7:00 PM — Eleanor Reed (wife) leaves the house for the evening (claims she was at her sister's)
- 7:30 PM — Sophia Carter arrives for a legitimate late financial review
- 7:45 PM — Sophia poisons Alexander's whiskey
- 8:00 PM — Alexander dies; Sophia breaks the wall clock to mislead the time of death
- 8:10 PM — Sophia closes the office door (auto-locks), removes evidence, leaves
- 9:00 PM — Daniel Brooks arrives, finds door locked, assumes Alexander doesn't want to be disturbed
- 9:30 PM — Security footage gap (edited by Michael Stone, security manager, who was covering up Sophia's entry badge usage)
- 10:00 PM — Body discovered by cleaning staff

### Why the Other Four Are Not the Murderer
- Victor Hayes: Angry but left at 6:00 PM; no access after that; no poison
- Eleanor Reed: Was at her sister's house (verifiable alibi); no opportunity
- Daniel Brooks: Arrived at 9:00 PM, after the death; no poison access
- Michael Stone: Edited footage but didn't commit the murder; was covering for Sophia (whom he believed was having an affair with Alexander)

### Key Evidence
- Broken whiskey glass with poison residue
- Stopped clock (broken to show 8:00 PM, misleading)
- Missing financial document (the embezzlement proof Sophia took)
- Security badge log (Sophia's entry at 7:30 PM)
- Fishing line near door frame (used to test/manipulate lock)
- Security footage gap (shows tampering, points to Michael's involvement but not the murder)

### Puzzle Solutions
1. Computer Password: "ReedCorp2026" — from a sticky note hint and company naming pattern
2. Hidden Message: Decoded from a document using first-letter cipher — "SOPHIA TOOK THE LEDGER"
3. Document Comparison: Discrepancy in transfer amounts between two financial documents
4. Timeline Reconstruction: Correct order places Sophia at the office during the death window
5. Contradiction Detection: Sophia claims she left at 7:45 PM, but badge logs show she was there until 8:10 PM

### Accusation Requirements (Perfect Investigation)
1. Murderer: Sophia Carter
2. Motive: Embezzlement / fear of exposure
3. Method: Poisoned whiskey
4. Locked room: Self-locking door closed firmly behind her
5. Proof: Poison residue, badge logs, missing document, stopped clock
6. Timeline: Death at approximately 8:00 PM

### Endings
- A. PERFECT INVESTIGATION: All six elements correct
- B. CASE SOLVED: Correct murderer, missing some supporting deductions
- C. INCOMPLETE INVESTIGATION: Insufficient evidence
- D. WRONG ACCUSATION: Wrong suspect identified

## Project Structure

case-files/
├── index.html
├── css/
│   ├── style.css
│   ├── menu.css
│   ├── game.css
│   ├── evidence.css
│   ├── board.css
│   └── animations.css
├── js/
│   ├── app.js
│   ├── gameState.js
│   ├── gameData.js
│   ├── navigation.js
│   ├── crimeScene.js
│   ├── evidence.js
│   ├── suspects.js
│   ├── dialogue.js
│   ├── investigationBoard.js
│   ├── timeline.js
│   ├── puzzles.js
│   ├── accusation.js
│   ├── saveSystem.js
│   └── settings.js
├── assets/
│   ├── images/
│   ├── portraits/
│   └── audio/
└── README.md

## Development Stages

Stage 1: Project structure, visual design system, main menu and navigation
Stage 2: Crime scene and inspection system
Stage 3: Evidence locker and collection
Stage 4: Suspect profiles and interview system
Stage 5: Investigation board
Stage 6: Case timeline and puzzles
Stage 7: Final accusation and endings
Stage 8: Save system, settings, polish
Stage 9: Testing and bug fixing

## How to Run

Open `index.html` in a modern browser. For best experience, use VS Code with Live Server extension. The game works offline and saves progress to LocalStorage.