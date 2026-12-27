/* ==========================================================================
   CASE FILES: THE SILENT WITNESS
   Game Data — Developer-Only Solution Document
   ==========================================================================

   IMPORTANT: This file contains the predetermined mystery solution.
   The murderer, motive, method, locked-room explanation, and timeline
   are fixed and do not change based on player decisions.

   Player actions only affect what they discover and which ending they receive.
   ========================================================================== */

const GAME_DATA = {

  // ------------------------------------------------------------------
  // 1. DEVELOPER-ONLY SOLUTION (not exposed to player before accusation)
  // ------------------------------------------------------------------
  solution: {
    murderer: 'sophia',
    murdererName: 'Sophia Carter',
    motive: 'Embezzlement — Sophia was stealing from Reed Corporation through a shell company. Alexander discovered it and planned to confront and fire her. She killed him to avoid prison and financial ruin.',
    method: 'Poisoned whiskey — a slow-acting toxin slipped into Alexander\'s drink during their late-night financial review. He dropped the glass as the poison took effect.',
    lockedRoom: "The office door has a self-locking deadbolt. Sophia closed it firmly behind her when she left, and it locked automatically — making the room appear locked from the inside.",
    timeOfDeath: 'Approximately 8:00 PM',
    keyEvidenceIds: ['broken_glass', 'badge_log', 'missing_document', 'stopped_clock', 'fishing_line'],
    requiredDeductions: [
      'murderer',
      'motive',
      'method',
      'locked_room',
      'evidence',
      'timeline'
    ]
  },

  // ------------------------------------------------------------------
  // 2. SUSPECTS
  // ------------------------------------------------------------------
  suspects: [
    {
      id: 'victor',
      name: 'Victor Hayes',
      age: 48,
      role: 'Business Partner',
      portrait: '👔',
      relationship: 'Co-owner of Reed Corporation; Alexander\'s partner of 12 years',
      background: 'Victor and Alexander built Reed Corporation together. Recently, Victor has been pressing Alexander to expand into overseas markets — a move Alexander resisted. Their partnership has grown strained.',
      motive: 'Standing to gain full control of Reed Corporation if Alexander were removed; resentment over Alexander blocking his expansion plans.',
      alibi: 'Claims he had a final business meeting with Alexander at 6:00 PM and left before the murder. No one can verify he left the building.',
      secrets: [
        'He was arguing with Alexander about company direction hours before the death.',
        'He has been secretly negotiating to sell his share to a rival firm.',
        'He owes significant gambling debts.'
      ],
      interviewStatus: 'not_investigated',
      status: 'not_investigated', // not_investigated | under_investigation | suspicious | partially_cleared | cleared
      contradictions: [],
      dialogue: {
        intro: 'I\'ve known Alexander for over a decade. We built this company from nothing. Whatever happened in that office, I had nothing to do with it.',
        topics: {
          alibi: {
            question: 'Where were you at the time of the murder?',
            response: 'I met Alexander at six o\'clock. We argued about the overseas expansion — again. I left his office at six-thirty, and I went home. I was alone all evening.',
            canChallenge: false,
            challengeResponse: null
          },
          relationship: {
            question: 'Describe your relationship with Alexander.',
            response: 'Professional. Partners. Sometimes friends, sometimes not. Lately, more tension than friendship. But I would never harm him.',
            canChallenge: false,
            challengeResponse: null
          },
          motive: {
            question: 'Did you stand to gain from Alexander\'s death?',
            response: 'That\'s absurd. I own half the company already. Why would I risk prison for something I already have access to?',
            canChallenge: false,
            challengeResponse: null
          },
          secrets: {
            question: 'Are you hiding anything from us?',
            response: 'Everyone has secrets, Detective. That doesn\'t make me a killer.',
            canChallenge: false,
            challengeResponse: null
          }
        },
        evidenceReactions: {
          'broken_glass': 'A broken glass? I didn\'t see any broken glass when I left. Alexander was fine when I walked out that door.',
          'badge_log': 'I used my badge to enter the building that evening. Nothing unusual about that — partners have 24-hour access.',
          'missing_document': 'I don\'t know anything about a missing document. You\'ll have to ask Alexander\'s assistant.',
          'fishing_line': 'I have no idea what fishing line is doing near a door frame. That sounds like a stretch.'
        }
      }
    },
    {
      id: 'eleanor',
      name: 'Eleanor Reed',
      age: 42,
      role: 'Wife',
      portrait: '👩',
      relationship: 'Alexander\'s wife of 15 years',
      background: 'Eleanor has been married to Alexander for 15 years. She lives in the Reed estate and manages the household. She claims to have been at her sister\'s house during the evening of the murder.',
      motive: 'Potential inheritance; unhappy marriage; rumors of Alexander\'s infidelity.',
      alibi: 'Claims she was at her sister\'s house from 7:00 PM until late that night. Her sister can confirm she arrived, but not when she left.',
      secrets: [
        'She suspected Alexander was having an affair.',
        'She has been consulting a divorce attorney.',
        'She left her sister\'s house earlier than she admitted.'
      ],
      interviewStatus: 'not_investigated',
      status: 'not_investigated',
      contradictions: [],
      dialogue: {
        intro: 'Alexander and I had a complicated marriage. I loved him, but we both made choices that drove us apart. I want answers, Detective. I really do.',
        topics: {
          alibi: {
            question: 'Where were you on the night of the murder?',
            response: 'I was at my sister\'s house. I arrived around seven and stayed the evening. She can confirm I was there.',
            canChallenge: false,
            challengeResponse: null
          },
          relationship: {
            question: 'Describe your marriage to Alexander.',
            response: 'It had its difficulties. We were polite in public. Behind closed doors, less so. But I loved him. I wanted him to be happy.',
            canChallenge: false,
            challengeResponse: null
          },
          motive: {
            question: 'Did you stand to gain from his death?',
            response: 'I would give up every penny to have him back. Money was never the issue between us.',
            canChallenge: false,
            challengeResponse: null
          },
          secrets: {
            question: 'Are you hiding anything from us?',
            response: 'My marriage is my business, Detective. I don\'t owe you every detail.',
            canChallenge: false,
            challengeResponse: null
          }
        },
        evidenceReactions: {
          'broken_glass': 'I don\'t drink whiskey, Detective. That wasn\'t mine.',
          'badge_log': 'I didn\'t use a badge. I have a key to the estate, not the office.',
          'missing_document': 'I don\'t know what document you\'re referring to.',
          'fishing_line': 'I have never seen that before in my life.'
        }
      }
    },
    {
      id: 'daniel',
      name: 'Daniel Brooks',
      age: 29,
      role: 'Personal Assistant',
      portrait: '🧑‍💼',
      relationship: 'Alexander\'s personal assistant for 3 years',
      background: 'Daniel manages Alexander\'s schedule, correspondence, and daily affairs. He has access to Alexander\'s office and computer. He is ambitious and eager to prove himself.',
      motive: 'Resentment over being underpaid and overworked; desire to step into a more prominent role.',
      alibi: 'Claims he arrived at the office at 9:00 PM and found the door locked. He says he assumed Alexander didn\'t want to be disturbed and left.',
      secrets: [
        'He was embezzling small amounts from expense accounts.',
        'He read Alexander\'s private emails.',
        'He was passed over for a promotion recently.'
      ],
      interviewStatus: 'not_investigated',
      status: 'not_investigated',
      contradictions: [],
      dialogue: {
        intro: 'I worked for Alexander for three years. He was demanding, but fair. I just want to know who did this. The office doesn\'t feel the same without him.',
        topics: {
          alibi: {
            question: 'Where were you at the time of the murder?',
            response: 'I got to the building around nine. The office door was locked. I knocked, but no one answered. I figured Alexander didn\'t want to be disturbed, so I went home.',
            canChallenge: false,
            challengeResponse: null
          },
          relationship: {
            question: 'Describe your relationship with Alexander.',
            response: 'He was my boss. I managed his calendar, his travel, his correspondence. I was always available when he needed me.',
            canChallenge: false,
            challengeResponse: null
          },
          motive: {
            question: 'Did you stand to gain from his death?',
            response: 'I was his assistant. If anything, his death means I\'m out of a job. Why would I want that?',
            canChallenge: false,
            challengeResponse: null
          },
          secrets: {
            question: 'Are you hiding anything from us?',
            response: 'I keep my boss\'s confidences. That\'s my job.',
            canChallenge: false,
            challengeResponse: null
          }
        },
        evidenceReactions: {
          'broken_glass': 'I never saw a broken glass. If there was one, it wasn\'t there when I arrived at nine.',
          'badge_log': 'I used my badge to enter the building at nine. That\'s all I can tell you.',
          'missing_document': 'I organize Alexander\'s files. If a document is missing, someone took it deliberately.',
          'fishing_line': 'I don\'t know what fishing line is. That\'s not something I would have noticed.'
        }
      }
    },
    {
      id: 'sophia',
      name: 'Sophia Carter',
      age: 41,
      role: 'Financial Advisor',
      portrait: '👩‍💼',
      relationship: 'Alexander\'s financial advisor for 6 years',
      background: 'Sophia manages Reed Corporation\'s accounts and investments. She discovered a way to siphon funds through a shell company. Alexander was about to confront her.',
      motive: 'Fear of exposure and prison — Alexander discovered her embezzlement and planned to fire her and report her.',
      alibi: 'Claims she met Alexander for a financial review at 7:30 PM and left at 7:45 PM, before the estimated time of death.',
      secrets: [
        'She has been embezzling funds through a shell company for 18 months.',
        'She was in the office until 8:10 PM, not 7:45 PM.',
        'She took a confidential financial document from the office after the murder.',
        'Michael Stone is covering for her.'
      ],
      interviewStatus: 'not_investigated',
      status: 'not_investigated',
      contradictions: [],
      dialogue: {
        intro: 'I advised Alexander on all financial matters for Reed Corporation. I came in that evening for a routine review. I left before anything happened.',
        topics: {
          alibi: {
            question: 'Where were you at the time of the murder?',
            response: 'I was with Alexander from seven-thirty to seven-forty-five. We reviewed the quarterly figures. Then I left. I was home by eight.',
            canChallenge: true,
            challengeResponse: 'That\'s not what the security badge log shows. Your badge was used to exit the building at 8:10 PM, not 7:45. You were still in the building when Alexander died.'
          },
          relationship: {
            question: 'Describe your professional relationship with Alexander.',
            response: 'Strictly professional. I managed his accounts, prepared his reports, advised on investments. Nothing more.',
            canChallenge: false,
            challengeResponse: null
          },
          motive: {
            question: 'Did you stand to gain from his death?',
            response: 'I lost a client, Detective. That\'s all. I have no reason to want him dead.',
            canChallenge: false,
            challengeResponse: null
          },
          secrets: {
            question: 'Are you hiding anything from us?',
            response: 'My client files are confidential. I can\'t discuss them with you.',
            canChallenge: false,
            challengeResponse: null
          }
        },
        evidenceReactions: {
          'broken_glass': 'I don\'t recall seeing a broken glass when I left. Alexander was alive when I walked out.',
          'badge_log': 'I don\'t know why my badge shows 8:10. That must be an error in the system.',
          'missing_document': 'I didn\'t take any document. You have no proof of that.',
          'fishing_line': 'I have no explanation for that. It sounds like you\'re grasping at straws.'
        }
      }
    },
    {
      id: 'michael',
      name: 'Michael Stone',
      age: 45,
      role: 'Security Manager',
      portrait: '👮',
      relationship: 'Reed Corporation security manager',
      background: 'Michael oversees all security for Reed Corporation, including the badge access system and security cameras. He is loyal to the company but has been covering up Sophia\'s activities.',
      motive: 'Protecting Sophia (whom he believes is having an affair with Alexander); covering up his own failure to secure the building.',
      alibi: 'Claims he was monitoring the security room all evening and noticed nothing unusual.',
      secrets: [
        'He edited the security footage to hide a gap during the murder window.',
        'He knows Sophia used her badge to enter and exit after 7:45 PM.',
        'He falsified the security log to protect Sophia.',
        'He is not having an affair with Sophia — he\'s covering for her out of misplaced loyalty.'
      ],
      interviewStatus: 'not_investigated',
      status: 'not_investigated',
      contradictions: [],
      dialogue: {
        intro: 'My job is to keep this building secure. Whatever happened in that office, it happened under my watch. I take that seriously.',
        topics: {
          alibi: {
            question: 'Where were you at the time of the murder?',
            response: 'I was in the security room, monitoring the cameras. I saw nothing out of the ordinary. The system was functioning normally.',
            canChallenge: false,
            challengeResponse: null
          },
          relationship: {
            question: 'Describe your relationship with Alexander.',
            response: 'He was my employer. I reported to him on security matters. He trusted me with the building\'s safety.',
            canChallenge: false,
            challengeResponse: null
          },
          motive: {
            question: 'Did you stand to gain from his death?',
            response: 'Nothing. If anything, this makes me look incompetent. My entire career is built on keeping this building secure.',
            canChallenge: false,
            challengeResponse: null
          },
          secrets: {
            question: 'Are you hiding anything from us?',
            response: 'Security protocols are confidential. I can\'t reveal them to an outsider.',
            canChallenge: false,
            challengeResponse: null
          }
        },
        evidenceReactions: {
          'broken_glass': 'The security cameras show no one entering or leaving during that window. If a glass broke, it wasn\'t captured.',
          'badge_log': 'The badge system is infallible. If it shows someone entered, they entered.',
          'missing_document': 'I don\'t track documents, Detective. I track people and access.',
          'fishing_line': 'Fishing line near the door frame? That\'s unusual. I\'ll have maintenance check it.'
        }
      }
    }
  ],

  // ------------------------------------------------------------------
  // 3. EVIDENCE
  // ------------------------------------------------------------------
  evidence: [
    {
      id: 'broken_glass',
      title: 'Broken Whiskey Glass',
      category: 'physical',
      description: 'A shattered crystal tumbler found near the executive desk. Forensic analysis detected traces of a slow-acting toxin in the residue.',
      discoveryLocation: 'Crime Scene — Executive Desk',
      discoveryTimeline: '8:00 PM (estimated)',
      relatedSuspects: ['sophia'],
      relatedEvidence: ['missing_document', 'stopped_clock'],
      notes: 'The glass was dropped as the poison took effect. Alexander was drinking whiskey when he died.',
      importance: 'high',
      icon: '🥃',
      collectPuzzle: null
    },
    {
      id: 'stopped_clock',
      title: 'Stopped Wall Clock',
      category: 'physical',
      description: 'The office wall clock has been smashed and stopped at 8:00 PM. Someone broke it to mislead investigators about the time of death.',
      discoveryLocation: 'Crime Scene — Wall',
      discoveryTimeline: '8:00 PM',
      relatedSuspects: ['sophia'],
      relatedEvidence: ['broken_glass'],
      notes: 'Sophia broke the clock to make it appear Alexander died at exactly 8:00 PM, creating a false timeline.',
      importance: 'high',
      icon: '🕰️',
      collectPuzzle: null
    },
    {
      id: 'badge_log',
      title: 'Security Badge Log',
      category: 'digital',
      description: 'Digital access log showing all badge entries and exits. Sophia Carter\'s badge was used to exit the building at 8:10 PM — contradicting her claim of leaving at 7:45 PM.',
      discoveryLocation: 'Security Room',
      discoveryTimeline: '8:10 PM',
      relatedSuspects: ['sophia', 'michael'],
      relatedEvidence: ['security_footage'],
      notes: 'The badge log is the key piece of evidence disproving Sophia\'s alibi. Michael Stone may have altered it.',
      importance: 'high',
      icon: '🪪',
      collectPuzzle: null
    },
    {
      id: 'security_footage',
      title: 'Security Footage Gap',
      category: 'digital',
      description: 'Security camera footage has a 40-minute gap during the suspected time of death. The footage was edited to remove the gap.',
      discoveryLocation: 'Security Room',
      discoveryTimeline: '9:30 PM',
      relatedSuspects: ['michael', 'sophia'],
      relatedEvidence: ['badge_log'],
      notes: 'Michael Stone edited the footage to hide Sophia\'s movements. The gap itself is evidence of tampering.',
      importance: 'medium',
      icon: '📹',
      collectPuzzle: null
    },
    {
      id: 'missing_document',
      title: 'Missing Financial Document',
      category: 'document',
      description: 'A confidential ledger showing embezzlement transfers through a shell company is missing from Alexander\'s desk. Sophia took it after the murder.',
      discoveryLocation: 'Crime Scene — Executive Desk (absence)',
      discoveryTimeline: '8:10 PM',
      relatedSuspects: ['sophia'],
      relatedEvidence: ['broken_glass'],
      notes: 'The document proves Sophia was embezzling. Its absence from the desk is itself a clue — someone removed it deliberately.',
      importance: 'high',
      icon: '📄',
      collectPuzzle: 'document_comparison'
    },
    {
      id: 'fishing_line',
      title: 'Fishing Line Near Door Frame',
      category: 'forensic',
      description: 'A strand of fishing line found near the office door frame. Used to test whether the door could be manipulated from the outside.',
      discoveryLocation: 'Crime Scene — Door Frame',
      discoveryTimeline: '10:00 PM',
      relatedSuspects: ['sophia', 'michael'],
      relatedEvidence: ['stopped_clock'],
      notes: 'The fishing line suggests someone tested the door\'s self-locking mechanism before or after the murder.',
      importance: 'medium',
      icon: '🧵',
      collectPuzzle: null
    },
    {
      id: 'computer_password',
      title: 'Office Computer Access',
      category: 'digital',
      description: 'Alexander\'s office computer is password-protected. The password was discovered through contextual hints in the office.',
      discoveryLocation: 'Crime Scene — Computer',
      discoveryTimeline: '8:30 PM',
      relatedSuspects: ['sophia', 'daniel'],
      relatedEvidence: ['missing_document'],
      notes: 'The computer contains financial records that corroborate the embezzlement.',
      importance: 'medium',
      icon: '💻',
      collectPuzzle: 'computer_password'
    },
    {
      id: 'hidden_message',
      title: 'Hidden Message Note',
      category: 'document',
      description: 'A seemingly innocuous note with a concealed first-letter cipher message: "SOPHIA TOOK THE LEDGER".',
      discoveryLocation: 'Crime Scene — Wastebasket',
      discoveryTimeline: '8:30 PM',
      relatedSuspects: ['sophia'],
      relatedEvidence: ['missing_document'],
      notes: 'Someone tried to destroy this note, but the message survived. It directly implicates Sophia.',
      importance: 'high',
      icon: '📝',
      collectPuzzle: 'hidden_message'
    },
    {
      id: 'poison_report',
      title: 'Toxicology Report',
      category: 'forensic',
      description: 'Official forensic report confirming poison in Alexander\'s system. The toxin matches residue found in the broken whiskey glass.',
      discoveryLocation: 'Forensics Lab',
      discoveryTimeline: 'Next Day',
      relatedSuspects: ['sophia'],
      relatedEvidence: ['broken_glass'],
      notes: 'Confirms the cause of death was poisoning, not natural causes or violence.',
      importance: 'high',
      icon: '🧪',
      collectPuzzle: null
    }
  ],

  // ------------------------------------------------------------------
  // 4. CRIME SCENE OBJECTS
  // ------------------------------------------------------------------
  crimeSceneObjects: [
    {
      id: 'desk',
      name: 'Executive Desk',
      icon: '🏢',
      description: 'A large mahogany desk, neatly organized except for one area. A nameplate reads "Alexander Reed, CEO."',
      initialNotes: 'The desk appears orderly at first glance. Nothing immediately out of place.',
      closeInspection: 'Under a blotter, you find a faint smudge of whiskey and the remains of a shattered glass. The desk was clearly used shortly before death.',
      discoveries: ['broken_glass'],
      canCollect: false,
      stages: {
        initial: 'The desk is clean and orderly.',
        examined: 'You notice a faint ring stain and scattered glass fragments under the desk blotter.',
        close: 'You find the broken whiskey glass. Forensic analysis confirms toxin residue.'
      },
      position: { x: 400, y: 300 }
    },
    {
      id: 'chair',
      name: 'Office Chair',
      icon: '🪑',
      description: 'A leather executive chair positioned behind the desk. It shows signs of recent use.',
      initialNotes: 'The chair is pulled slightly away from the desk, as if someone left in a hurry.',
      closeInspection: 'The chair\'s position suggests Alexander rose abruptly — consistent with sudden illness from poison.',
      discoveries: [],
      canCollect: false,
      stages: {
        initial: 'An executive chair behind the desk.',
        examined: 'The chair is angled away from the desk, suggesting a sudden departure.',
        close: 'The positioning indicates Alexander rose quickly, likely as the poison took effect.'
      },
      position: { x: 330, y: 380 }
    },
    {
      id: 'door',
      name: 'Locked Door',
      icon: '🚪',
      description: 'The office door is closed. It has a self-locking deadbolt that engages when the door is closed firmly.',
      initialNotes: 'The door is locked from the outside. No key visible.',
      closeInspection: 'You notice a strand of fishing line caught near the door frame — someone tested the lock mechanism.',
      discoveries: ['fishing_line'],
      canCollect: true,
      stages: {
        initial: 'The office door is closed and locked.',
        examined: 'The deadbolt is engaged. The door appears to lock automatically when closed firmly.',
        close: 'You find fishing line near the door frame — evidence the lock was tested or manipulated.'
      },
      position: { x: 150, y: 250 }
    },
    {
      id: 'glass',
      name: 'Broken Glass',
      icon: '🥃',
      description: 'Shards of crystal scattered on the floor near the desk. The glass was a whiskey tumbler.',
      initialNotes: 'Broken glass on the floor. A single tumbler, shattered.',
      closeInspection: 'Residue inside the glass contains traces of a slow-acting toxin. This was the murder weapon.',
      discoveries: ['broken_glass'],
      canCollect: true,
      stages: {
        initial: 'Shards of crystal on the floor.',
        examined: 'The glass is a whiskey tumbler, shattered near the desk.',
        close: 'Toxin residue confirmed in the glass. This is the murder weapon.'
      },
      position: { x: 450, y: 420 }
    },
    {
      id: 'clock',
      name: 'Wall Clock',
      icon: '🕰️',
      description: 'A large office wall clock. The hands are frozen at 8:00 PM. The casing is cracked.',
      initialNotes: 'The clock is broken, stopped at exactly 8:00 PM.',
      closeInspection: 'The clock was smashed deliberately — someone broke it to establish a false time of death.',
      discoveries: ['stopped_clock'],
      canCollect: false,
      stages: {
        initial: 'The wall clock is stopped at 8:00 PM.',
        examined: 'The casing is cracked. Someone broke it intentionally.',
        close: 'The clock was broken to mislead investigators about when Alexander died.'
      },
      position: { x: 600, y: 180 }
    },
    {
      id: 'computer',
      name: 'Office Computer',
      icon: '💻',
      description: 'A desktop computer on the desk. Password-protected screen saver is active.',
      initialNotes: 'The computer is locked with a password.',
      closeInspection: 'A sticky note under the keyboard reads "RC + year". The password may be discoverable through clues.',
      discoveries: ['computer_password'],
      canCollect: false,
      stages: {
        initial: 'The computer requires a password.',
        examined: 'A hint under the keyboard suggests the password pattern.',
        close: 'You determine the password is "ReedCorp2026" from contextual clues.'
      },
      position: { x: 470, y: 320 }
    },
    {
      id: 'camera',
      name: 'Security Camera',
      icon: '📹',
      description: 'A dome security camera mounted in the corner of the ceiling, aimed at the door.',
      initialNotes: 'The camera appears functional but has a blind spot near the desk.',
      closeInspection: 'The camera footage has a 40-minute gap during the murder window — it was edited.',
      discoveries: ['security_footage'],
      canCollect: false,
      stages: {
        initial: 'A security camera monitors the office entrance.',
        examined: 'The camera has a blind spot near where the body was found.',
        close: 'Footage from the murder window is missing — someone edited the recordings.'
      },
      position: { x: 650, y: 120 }
    },
    {
      id: 'wastebasket',
      name: 'Wastebasket',
      icon: '🗑️',
      description: 'A wire wastebasket next to the desk. Contains crumpled papers.',
      initialNotes: 'The wastebasket contains crumpled papers that look hastily discarded.',
      closeInspection: 'Among the papers is a note with a concealed message. The first letter of each line spells something.',
      discoveries: ['hidden_message'],
      canCollect: true,
      stages: {
        initial: 'Crumpled papers in a wire basket.',
        examined: 'One paper has typed lines that look deliberate, not random.',
        close: 'You decode a hidden message: "SOPHIA TOOK THE LEDGER".'
      },
      position: { x: 520, y: 450 }
    },
    {
      id: 'bookshelf',
      name: 'Bookshelf',
      icon: '📚',
      description: 'A bookshelf with business books, binders, and a few personal items.',
      initialNotes: 'The bookshelf is organized by topic. Nothing seems out of place.',
      closeInspection: 'One binder is out of alphabetical order — it contains financial records.',
      discoveries: [],
      canCollect: false,
      stages: {
        initial: 'An organized bookshelf with business books.',
        examined: 'One binder is misplaced — a financial ledger.',
        close: 'The ledger corroborates the embezzlement but does not name the culprit directly.'
      },
      position: { x: 700, y: 300 }
    },
    {
      id: 'window',
      name: 'Office Window',
      icon: '🪟',
      description: 'A large window overlooking the city. It is closed and locked from the inside.',
      initialNotes: 'The window is shut and secure. No signs of forced entry.',
      closeInspection: 'No one could have entered or exited through the window without being seen.',
      discoveries: [],
      canCollect: false,
      stages: {
        initial: 'A closed, locked office window.',
        examined: 'The window is secure. No entry or exit possible.',
        close: 'The room was sealed — the killer must have used the door.'
      },
      position: { x: 780, y: 220 }
    },
    {
      id: 'belongings',
      name: 'Personal Belongings',
      icon: '💼',
      description: 'Alexander\'s wallet, phone, and keys on the desk. The phone shows no recent calls.',
      initialNotes: 'Personal items are undisturbed on the desk.',
      closeInspection: 'Nothing missing from the belongings — this wasn\'t a robbery.',
      discoveries: [],
      canCollect: false,
      stages: {
        initial: 'Wallet, phone, and keys on the desk.',
        examined: 'All items present. No signs of theft.',
        close: 'This was not a robbery. The killer had another motive.'
      },
      position: { x: 420, y: 260 }
    }
  ],

  // ------------------------------------------------------------------
  // 5. PUZZLES
  // ------------------------------------------------------------------
  puzzles: [
    {
      id: 'computer_password',
      title: 'Office Computer Password',
      type: 'password',
      instructions: "Alexander's office computer is locked. You found a hint under the keyboard: 'RC + year'. Combine the company initials with the current year to unlock it.",
      hint: "Think about the company name and what year it is.",
      solution: 'ReedCorp2026',
      wrongFeedback: 'That\'s not the correct password. Try again.',
      successFeedback: 'Access granted. The computer unlocks, revealing financial records.',
      solved: false
    },
    {
      id: 'hidden_message',
      title: 'Decoding the Hidden Message',
      type: 'cipher',
      instructions: "You found a crumpled note in the wastebasket. The first letter of each line spells a hidden message. Decode it.",
      hint: "Read the first letter of each line, from top to bottom.",
      solution: 'SOPHIA TOOK THE LEDGER',
      wrongFeedback: 'That doesn\'t match the message. Check the first letters again.',
      successFeedback: 'Message decoded: "SOPHIA TOOK THE LEDGER" — direct evidence of the embezzlement.',
      solved: false
    },
    {
      id: 'document_comparison',
      title: 'Document Comparison',
      type: 'comparison',
      instructions: "Compare the two financial documents. One is from Reed Corporation's records, the other is a copy Sophia provided. Find the discrepancy in the transfer amounts.",
      hint: "Look at the dates and dollar amounts on each document. One figure has been altered.",
      solution: 'amount_discrepancy',
      wrongFeedback: 'The documents match on that detail. Look more closely at the figures.',
      successFeedback: 'You found the discrepancy — Sophia altered the transfer records to hide her embezzlement.',
      solved: false
    },
    {
      id: 'timeline_reconstruction',
      title: 'Timeline Reconstruction',
      type: 'ordering',
      instructions: "Place the evening's events in the correct chronological order based on the evidence you've collected.",
      hint: "Start with the earliest event and work forward to the discovery of the body.",
      solution: [
        'victor_meeting',
        'eleanor_departs',
        'sophia_arrives',
        'poison_administered',
        'alexander_dies',
        'sophia_leaves',
        'daniel_arrives',
        'footage_gap',
        'body_discovered'
      ],
      wrongFeedback: 'That order doesn\'t match the evidence. Check the timestamps again.',
      successFeedback: 'Timeline reconstructed. The death occurred around 8:00 PM, with Sophia in the office during the critical window.',
      solved: false
    },
    {
      id: 'contradiction_detection',
      title: 'Contradiction Detection',
      type: 'contradiction',
      instructions: "Compare Sophia's statement with the security badge log you collected. Identify the contradiction.",
      hint: "Sophia claims she left at 7:45 PM. What does the badge log say?",
      solution: 'badge_log_810',
      wrongFeedback: 'That\'s not the contradiction. Review Sophia\'s alibi and the badge log.',
      successFeedback: 'Contradiction confirmed: Sophia said she left at 7:45 PM, but her badge shows she exited at 8:10 PM — during the murder window.',
      solved: false
    }
  ],

  // ------------------------------------------------------------------
  // 6. TIMELINE EVENTS
  // ------------------------------------------------------------------
  timelineEvents: [
    {
      id: 'victor_meeting',
      time: '6:00 PM',
      title: 'Victor Hayes Meeting',
      description: 'Victor Hayes has a final business meeting with Alexander. They argue about overseas expansion. Victor leaves at 6:30 PM.',
      suspects: ['victor'],
      locked: false
    },
    {
      id: 'eleanor_departs',
      time: '7:00 PM',
      title: 'Eleanor Leaves the Estate',
      description: 'Eleanor Reed leaves the house, claiming to go to her sister\'s. She says she stayed the evening.',
      suspects: ['eleanor'],
      locked: false
    },
    {
      id: 'sophia_arrives',
      time: '7:30 PM',
      title: 'Sophia Carter Arrives',
      description: 'Sophia Carter arrives at the office for a "late financial review" with Alexander.',
      suspects: ['sophia'],
      locked: true,
      unlockEvidence: 'badge_log'
    },
    {
      id: 'poison_administered',
      time: '7:45 PM',
      title: 'Poison Administered',
      description: 'Sophia poisons Alexander\'s whiskey during their meeting.',
      suspects: ['sophia'],
      locked: true,
      unlockEvidence: 'broken_glass'
    },
    {
      id: 'alexander_dies',
      time: '8:00 PM',
      title: 'Alexander Dies',
      description: 'Alexander dies from the poison. He drops his whiskey glass. Sophia breaks the wall clock to show 8:00 PM.',
      suspects: ['sophia'],
      locked: true,
      unlockEvidence: 'broken_glass'
    },
    {
      id: 'sophia_leaves',
      time: '8:10 PM',
      title: 'Sophia Leaves the Office',
      description: 'Sophia closes the office door (it self-locks), removes the financial document, and leaves. Her badge logs exit at 8:10 PM.',
      suspects: ['sophia'],
      locked: true,
      unlockEvidence: 'badge_log'
    },
    {
      id: 'daniel_arrives',
      time: '9:00 PM',
      title: 'Daniel Brooks Arrives',
      description: 'Daniel Brooks arrives at the office and finds the door locked. He assumes Alexander doesn\'t want to be disturbed and leaves.',
      suspects: ['daniel'],
      locked: false
    },
    {
      id: 'footage_gap',
      time: '9:30 PM',
      title: 'Security Footage Gap',
      description: 'Security footage shows a 40-minute gap during the murder window. Michael Stone edited the recordings.',
      suspects: ['michael', 'sophia'],
      locked: true,
      unlockEvidence: 'security_footage'
    },
    {
      id: 'body_discovered',
      time: '10:00 PM',
      title: 'Body Discovered',
      description: 'Cleaning staff discover Alexander\'s body in his office. The door is locked from the outside.',
      suspects: [],
      locked: false
    }
  ],

  // ------------------------------------------------------------------
  // 7. OBJECTIVES
  // ------------------------------------------------------------------
  objectives: [
    { id: 'explore_scene', title: 'Explore the Crime Scene', completed: false },
    { id: 'collect_evidence', title: 'Collect Key Evidence', completed: false },
    { id: 'interview_suspects', title: 'Interview All Suspects', completed: false },
    { id: 'solve_puzzles', title: 'Solve the Puzzles', completed: false },
    { id: 'build_board', title: 'Build the Investigation Board', completed: false },
    { id: 'reconstruct_timeline', title: 'Reconstruct the Timeline', completed: false },
    { id: 'make_accusation', title: 'Make the Final Accusation', completed: false }
  ],

  // ------------------------------------------------------------------
  // 8. ACCUSATION RULES
  // ------------------------------------------------------------------
  accusation: {
    correctMurderer: 'sophia',
    correctMotive: 'embezzlement',
    correctMethod: 'poison',
    correctLockedRoom: 'self_locking_door',
    correctEvidence: ['broken_glass', 'badge_log', 'missing_document', 'stopped_clock'],
    correctTimeline: '8:00pm_death',
    endings: {
      A: {
        title: 'PERFECT INVESTIGATION',
        description: 'You correctly identified the murderer, motive, method, locked-room explanation, key evidence, and timeline. The case is closed with certainty.',
        color: 'success'
      },
      B: {
        title: 'CASE SOLVED',
        description: 'You identified the correct murderer, but missed some supporting deductions. The culprit will be arrested, but some questions remain.',
        color: 'accent'
      },
      C: {
        title: 'INCOMPLETE INVESTIGATION',
        description: 'You have insufficient evidence to support your accusation. The case remains open.',
        color: 'warning'
      },
      D: {
        title: 'WRONG ACCUSATION',
        description: 'You accused the wrong person. The true murderer remains free, and an innocent person may have been implicated.',
        color: 'danger'
      }
    }
  },

  // ------------------------------------------------------------------
  // 9. VERSION
  // ------------------------------------------------------------------
  version: '1.0.0'
};

// Export for use in other modules
if (typeof window !== 'undefined') {
  window.GAME_DATA = GAME_DATA;
}