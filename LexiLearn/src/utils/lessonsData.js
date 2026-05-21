// Comprehensive IXL & Prodigy Aligned K-12 Literacy Curriculum
// Exactly 50 specific, in-depth lesson guides to lead students from Introductory to SAT level!
// Each lesson now includes a custom micro-quiz with authentic options, answer keys, and dynamic AI explanations!

export const lessonsChapters = [
  {
    id: 1,
    title: "Chapter 1: Early Literacy (Level 1)",
    icon: "👶",
    color: "from-emerald-400 to-teal-500",
    glow: "rgba(16, 185, 129, 0.4)",
    lessons: [
      {
        id: 1,
        title: "1.1 Consonants and Vowels",
        text: "The absolute building blocks of the English alphabet.",
        body: "All 26 letters of the English alphabet are split into two categories:\n\n1. Vowels: A, E, I, O, U (and sometimes Y). Vowels are formed with an open vocal tract, creating a continuous sound.\n2. Consonants: B, C, D, F, G, H, J, K, L, M, N, P, Q, R, S, T, V, W, X, Y, Z. Consonants are created by blocking or restricting airflow with your tongue, teeth, or lips.\n\nExample: In the word 'CAT', 'C' and 'T' are consonants, while 'A' is the vowel that binds the syllable.",
        quiz: {
          question: "Which of the following letters is a consonant?",
          options: ["E", "O", "R", "U"],
          answer: "R",
          explanation: "R is correct! Vowels are A, E, I, O, and U. 'R' requires you to shape the airflow with your tongue, classifying it as a consonant."
        }
      },
      {
        id: 2,
        title: "1.2 Short 'A' and 'E' Vowel Blends",
        text: "Understanding the short vowel sound family.",
        body: "Short vowel sounds are the most common sounds for vowels in simple three-letter words (CVC words):\n\n• Short 'A' makes the sound heard in 'CAT', 'BAT', 'MAP', and 'SAD'.\n• Short 'E' makes the sound heard in 'PEN', 'BED', 'NET', and 'LEG'.\n\nBe careful not to confuse them! 'BAT' (Short A) and 'BET' (Short E) sound very similar, but represent entirely different actions.",
        quiz: {
          question: "Which of the following words contains a short 'E' sound?",
          options: ["BAT", "LEG", "MAP", "SAD"],
          answer: "LEG",
          explanation: "LEG is correct! 'LEG' makes the classic /eh/ short E sound, whereas BAT, MAP, and SAD make the /æ/ short A sound."
        }
      },
      {
        id: 3,
        title: "1.3 Short 'I', 'O', and 'U' Vowel Blends",
        text: "Mastering the remaining short vowel sounds.",
        body: "Let's complete the short CVC vowel family:\n\n• Short 'I' makes the sound in 'PIN', 'SIT', 'WIG', and 'LIP'.\n• Short 'O' makes the sound in 'POT', 'DOG', 'BOX', and 'HOT'.\n• Short 'U' makes the sound in 'BUG', 'SUN', 'MUG', and 'CUP'.\n\nPractice saying: 'A big bug sat in a hot pot.' to hear the variations!",
        quiz: {
          question: "Which word features the short 'O' sound?",
          options: ["BUG", "PIN", "BOX", "MUG"],
          answer: "BOX",
          explanation: "BOX is correct! 'BOX' represents the short O /ɒ/ sound, whereas PIN is short I, and BUG/MUG are short U."
        }
      },
      {
        id: 4,
        title: "1.4 Consonant Digraphs (CH, SH, TH, WH)",
        text: "When two letters blend to create a single unique sound.",
        body: "A digraph is formed when two consonants stand together to represent a single sound:\n\n• 'SH' makes the quiet sound heard in 'SHIP', 'FISH', and 'SHOE'.\n• 'CH' makes the sound heard in 'CHIPS', 'CHAIR', and 'MATCH'.\n• 'TH' makes the breathy sound heard in 'THIN', 'BATH', and 'THAT'.\n• 'WH' makes the airy blow sound heard in 'WHAT', 'WHALE', and 'WHITE'.",
        quiz: {
          question: "In the word 'BATH', which consonant digraph is used?",
          options: ["CH", "SH", "TH", "WH"],
          answer: "TH",
          explanation: "TH is correct! The word 'BATH' ends in 'TH', which represents the breathy unvoiced dental fricative sound."
        }
      },
      {
        id: 5,
        title: "1.5 Starting Sound Identification",
        text: "Learning to map auditory phonemes to written letters.",
        body: "Spelling begins in the ears. To find the starting sound, say the word slowly and isolate the first puff of air:\n\n• CAT starts with the hard /k/ sound. This matches CAR, CUP, and COAT.\n• SUN starts with the soft /s/ sound. This matches SOUP, SOCK, and SEED.\n• DOG starts with the bouncy /d/ sound. This matches DOOR, DUCK, and BALL.",
        quiz: {
          question: "Which of these words starts with the same sound as 'SOUP'?",
          options: ["COAT", "SOCK", "DOOR", "BALL"],
          answer: "SOCK",
          explanation: "SOCK is correct! 'SOCK' and 'SOUP' both start with the soft sibilant /s/ phoneme."
        }
      },
      {
        id: 6,
        title: "1.6 Scrambled CVC Words",
        text: "Mentally sorting phonological sounds to form simple words.",
        body: "Unscrambling helps you recognize that spelling has strict sequential rules:\n\n• Given letters 'T', 'C', 'A' -> Reorder to CAT (a common pet).\n• Given letters 'N', 'S', 'U' -> Reorder to SUN (our star).\n• Given letters 'G', 'D', 'O' -> Reorder to DOG (man's best friend).",
        quiz: {
          question: "Unscramble 'N', 'S', 'U' to form a common sky object:",
          options: ["NUS", "UNS", "SUN", "USN"],
          answer: "SUN",
          explanation: "SUN is correct! Reordering N-S-U yields 'SUN', which is the central star of our solar system."
        }
      },
      {
        id: 7,
        title: "1.7 Standard Plural Rule: Adding -S",
        text: "How to express when there is more than one object.",
        body: "Nouns represent people, places, or things. When we have more than one, we make the noun plural:\n\n• Standard Rule: Simply append the letter '-s' to the end of the word.\n\nExamples:\n- 1 dog → 2 dogs\n- 1 tree → many trees\n- 1 star → millions of stars",
        quiz: {
          question: "What is the standard plural form of the noun 'star'?",
          options: ["stares", "stars", "starse", "staries"],
          answer: "stars",
          explanation: "stars is correct! For standard nouns like 'star', we make them plural by simply appending the suffix '-s'."
        }
      },
      {
        id: 8,
        title: "1.8 Special Plural Rule: Adding -ES",
        text: "Handling words that end in noisy, sibilant letters.",
        body: "If a word already ends in a sibilant (hissing or buzzing) sound, adding just '-s' would make it impossible to pronounce. \n\n• Special Rule: Add '-es' if a word ends in: -s, -x, -ch, -sh, or -z.\n\nExamples:\n- box → boxes\n- bus → buses\n- glass → glasses\n- watch → watches\n- brush → brushes",
        quiz: {
          question: "Which of these nouns requires '-es' to become plural?",
          options: ["dog", "tree", "glass", "star"],
          answer: "glass",
          explanation: "glass is correct! Because 'glass' ends in the double-s sibilant sound, we append '-es' to form 'glasses' for comfortable pronunciation."
        }
      },
      {
        id: 9,
        title: "1.9 Parts of Speech: Nouns vs Verbs",
        text: "Distinguishing between things and actions.",
        body: "The core pillars of any sentence are nouns and verbs:\n\n1. Nouns: A person, place, thing, or idea. (e.g. apple, school, teacher, dream)\n2. Verbs: A physical or mental action. (e.g. run, write, think, jump, fly)\n\nIn a sentence, the noun performs the action described by the verb: 'The bird (noun) flies (verb).'",
        quiz: {
          question: "Identify the VERB in the sentence: 'The swift cheetah runs.'",
          options: ["The", "swift", "cheetah", "runs"],
          answer: "runs",
          explanation: "runs is correct! 'Runs' is the active verb describing the physical action performed by the cheetah."
        }
      },
      {
        id: 10,
        title: "1.10 Sight Words Foundations",
        text: "Words you must memorize visually without sounding out.",
        body: "Many common English words do not follow standard phonetics. You must recognize them instantly 'on sight':\n\n• 'THE': The most common article in English.\n• 'SAID': Past tense of say (rhymes with bed, not paid).\n• 'WAS': Past tense of is (pronounced w-o-z).\n• 'YOU': Refers to the listener (pronounced y-o-o).",
        quiz: {
          question: "Which of the following sight words rhymes with the word 'bed'?",
          options: ["THE", "WAS", "YOU", "SAID"],
          answer: "SAID",
          explanation: "SAID is correct! Although spelled with 'ai', 'SAID' is pronounced as /sɛd/, rhyming perfectly with 'bed' and 'red'."
        }
      }
    ]
  },
  {
    id: 2,
    title: "Chapter 2: Mechanics & Sentences (Level 2)",
    icon: "☀️",
    color: "from-amber-400 to-orange-500",
    glow: "rgba(245, 158, 11, 0.4)",
    lessons: [
      {
        id: 11,
        title: "2.1 The Period (.) for Statements",
        text: "Using the ultimate full-stop punctuation for facts.",
        body: "A period (.) is placed at the end of a declarative sentence. A declarative sentence makes a statement, tells a fact, or explains an idea:\n\n• Fact: 'The Earth orbits the sun.'\n• Opinion: 'Spelling is a highly rewarding skill.'\n\nWhen reading out loud, a period signals a full, comfortable pause before starting the next sentence.",
        quiz: {
          question: "What is the proper name for a sentence that ends with a period?",
          options: ["Interrogative", "Declarative", "Exclamatory", "Affix"],
          answer: "Declarative",
          explanation: "Declarative is correct! Declarative sentences state a fact or detail and end with a period."
        }
      },
      {
        id: 12,
        title: "2.2 The Question Mark (?) for Inquiries",
        text: "How to end a sentence that seeks information.",
        body: "An interrogative sentence asks a direct question and must ALWAYS end with a question mark (?):\n\n• Inquiry: 'Are you ready for the academic spelling bee?'\n• Request: 'Could you explain this punctuation rule?'\n\nTip: Direct questions often start with question words: Who, What, When, Where, Why, or How.",
        quiz: {
          question: "Which of the following sentences must end with a question mark?",
          options: [
            "I wonder where they went",
            "Where did they go",
            "Tell me where they went",
            "They went over there"
          ],
          answer: "Where did they go",
          explanation: "'Where did they go' is correct! This is a direct inquiry requiring a response, whereas 'I wonder...' is a declarative statement of curiosity."
        }
      },
      {
        id: 13,
        title: "2.3 The Exclamation Point (!) for Emotion",
        text: "Expressing excitement, urgency, or strong feelings.",
        body: "An exclamatory sentence conveys intense emotion, excitement, surprise, or physical urgency. It ends with an exclamation point (!):\n\n• Surprise: 'Wow, she made a perfect score!'\n• Excitement: 'I cannot wait to see our results!'\n\nWarning: Use exclamation points sparingly in professional and academic writing to preserve their impact.",
        quiz: {
          question: "Identify the exclamatory sentence:",
          options: [
            "We should study grammar now.",
            "Wow, this is an incredible dashboard!",
            "Do you like spelling games?",
            "Please turn off the lights."
          ],
          answer: "Wow, this is an incredible dashboard!",
          explanation: "Wow, this is an incredible dashboard! is correct because it registers strong excitement and features the exclamation mark."
        }
      },
      {
        id: 14,
        title: "2.4 Sentence Capitalization Rules",
        text: "The mandatory rules for starting any written thought.",
        body: "In written English, capitalized letters mark structural boundaries:\n\n• Rule 1: Always capitalize the VERY FIRST word of a sentence, regardless of what part of speech it is.\n• Rule 2: Always capitalize the singular pronoun 'I' when referring to yourself.\n\nCorrect: 'Yesterday, I studied grammar.'\nIncorrect: 'yesterday, i studied grammar.'",
        quiz: {
          question: "Which word must be capitalized in: 'after the bell rings, i will leave.'?",
          options: ["after and bell", "after and i", "rings and leave", "i and will"],
          answer: "after and i",
          explanation: "'after and i' is correct! 'after' is the first word of the sentence, and 'i' is the singular personal pronoun."
        }
      },
      {
        id: 15,
        title: "2.5 Capitalizing Proper Nouns",
        text: "Distinguishing between general and specific nouns.",
        body: "Nouns are divided into common and proper:\n\n1. Common Nouns: General items (e.g. country, city, language, boy) - do not capitalize.\n2. Proper Nouns: Specific named items (e.g. France, Boston, Spanish, Alex) - ALWAYS capitalize.\n\nCompare:\n- General: 'We visited a historic city.'\n- Specific: 'We visited Paris, France.'",
        quiz: {
          question: "Identify the proper noun in: 'The boy traveled to London for the summer.'",
          options: ["boy", "traveled", "London", "summer"],
          answer: "London",
          explanation: "London is correct! 'London' is a specific geographic city name, classifying it as a proper noun that must be capitalized."
        }
      },
      {
        id: 16,
        title: "2.6 Action Verbs: Past vs Present",
        text: "Timing your action words accurately.",
        body: "Actions happen in different timeline frames:\n\n• Present Tense: Describes what is happening right now. (e.g. 'He plays soccer.')\n• Past Tense (Regular): Completed actions, formed by adding '-ed'. (e.g. 'Yesterday, he played soccer.')\n\nMake sure the verb tenses in a single sentence stay consistent!",
        quiz: {
          question: "Convert the present tense sentence to regular past: 'They push the massive button.'",
          options: [
            "They will push the massive button.",
            "They pushed the massive button.",
            "They pushing the massive button.",
            "They pushes the massive button."
          ],
          answer: "They pushed the massive button.",
          explanation: "They pushed the massive button. is correct because it uses the regular past tense suffix '-ed'."
        }
      },
      {
        id: 17,
        title: "2.7 Expressing Future Actions",
        text: "Talking about events that have not happened yet.",
        body: "Future tense actions represent events expected to occur in the future:\n\n• Formula: Add the helping verb 'will' followed by the base verb.\n\nExamples:\n- Present: 'She studies English.'\n- Future: 'Tomorrow, she will study English.'\n- Future (alternate): 'She is going to study English.'",
        quiz: {
          question: "Which sentence utilizes future tense?",
          options: [
            "Sofia finished the study module.",
            "Sofia is finishing the study module.",
            "Sofia will finish the study module tomorrow.",
            "Sofia finished it yesterday."
          ],
          answer: "Sofia will finish the study module tomorrow.",
          explanation: "'Sofia will finish...' is correct because it combines the helping verb 'will' with the base verb 'finish' to indicate future action."
        }
      },
      {
        id: 18,
        title: "2.8 Irregular Past Tense Verbs",
        text: "When adding '-ed' to past actions does not work.",
        body: "Many common English verbs are irregular and do not use '-ed' in the past tense. You must memorize these changes:\n\n• write → wrote (not writed)\n• go → went (not goed)\n• run → ran (not runned)\n• build → built (not builded)\n• take → took (not taked)",
        quiz: {
          question: "What is the correct past tense of 'run'?",
          options: ["runned", "ran", "runs", "running"],
          answer: "ran",
          explanation: "ran is correct! 'Run' is an irregular verb, changing to 'ran' in the past tense rather than using standard '-ed'."
        }
      },
      {
        id: 19,
        title: "2.9 Basic Contractions with 'Not'",
        text: "Shortening verbal statements using an apostrophe.",
        body: "A contraction merges two words into one. An apostrophe (') replaces the omitted letters:\n\n• do + not = don't (omits 'o')\n• is + not = isn't (omits 'o')\n• should + not = shouldn't (omits 'o')\n• will + not = won't (irregular change!)",
        quiz: {
          question: "What is the correct contraction for the words 'will not'?",
          options: ["willn't", "wont", "won't", "w'not"],
          answer: "won't",
          explanation: "won't is correct! This is an irregular contraction contraction where the root shifts from 'will not' to 'won't'."
        }
      },
      {
        id: 20,
        title: "2.10 Pronoun Contractions",
        text: "Merging nouns or pronouns with helping verbs.",
        body: "You will frequently see pronouns combined with common helping verbs (like 'are', 'is', 'will'):\n\n• they + are = they're\n• she + will = she'll\n• I + am = I'm\n• we + have = we've\n\nNote: 'they're' sounds like 'their' and 'there', which we will study next!",
        quiz: {
          question: "Which of the following contractions stands for 'they are'?",
          options: ["their", "there", "they're", "theyve"],
          answer: "they're",
          explanation: "they're is correct! The apostrophe replaces the 'a' in 'are', merging the pronoun and verb into one word."
        }
      }
    ]
  },
  {
    id: 3,
    title: "Chapter 3: Intermediate Grammar (Level 3)",
    icon: "📖",
    color: "from-rose-400 to-pink-500",
    glow: "rgba(244, 63, 94, 0.4)",
    lessons: [
      {
        id: 21,
        title: "3.1 Homophones: There, Their, They're",
        text: "Conquering the most commonly confused words in English.",
        body: "These three words sound identical but have separate grammatical roles:\n\n1. There: Points to a physical or abstract location. (e.g. 'Put the books over there.')\n2. Their: Possessive pronoun showing ownership by a group. (e.g. 'That is their classroom.')\n3. They're: Contraction of 'they are'. (e.g. 'They're preparing for the test.')",
        quiz: {
          question: "Fill in the blank: '___ going to review the lesson now.'",
          options: ["There", "Their", "They're", "Thier"],
          answer: "They're",
          explanation: "They're is correct because the sentence requires the subject pronoun and helping verb 'they are'."
        }
      },
      {
        id: 22,
        title: "3.2 Homophones: Our, Hour, Are, Or",
        text: "Sorting sounds that cause regular spelling slips.",
        body: "Keep these distinct in your assignments:\n\n• Our: Possessive pronoun belonging to us. ('This is our project.')\n• Hour: A unit of time equal to 60 minutes. ('The bee lasts one hour.')\n• Are: A plural present tense helping verb. ('We are ready.')\n• Or: A conjunction representing choice. ('Do you want tea or coffee?')",
        quiz: {
          question: "Choose the correct spelling: 'We must wait one ___ for the results.'",
          options: ["our", "hour", "are", "or"],
          answer: "hour",
          explanation: "hour is correct! The noun 'hour' (with a silent h) represents the temporal 60-minute duration."
        }
      },
      {
        id: 23,
        title: "3.3 Homophones: Too, To, Two",
        text: "Choosing the correct spelling for numbers, places, and excesses.",
        body: "Study these three distinct meanings:\n\n1. Two: The numerical value 2. ('I have two pencils.')\n2. Too: Means 'also' or represents an excessive amount. ('He studied too hard.' / 'Can I come too?')\n3. To: Directs movement toward a destination. ('We are going to school.')",
        quiz: {
          question: "Choose the correct word: 'I studied ___ much grammar last night!'",
          options: ["to", "two", "too", "tow"],
          answer: "too",
          explanation: "too is correct! In this context, 'too' is used as an adverb indicating an excessive amount."
        }
      },
      {
        id: 24,
        title: "3.4 Sentence Conjunctions: 'But'",
        text: "Introducing contrast and exceptions to your clauses.",
        body: "A coordinating conjunction connects sentences or thoughts. \n\n• 'But' is used to connect opposing ideas or introduce a contrast.\n\nExample: 'The grammar test was extremely challenging, but Sofia achieved a perfect score.'\n\nRule: Place a comma before 'but' if it connects two independent clauses.",
        quiz: {
          question: "What is the primary grammatical purpose of the conjunction 'but'?",
          options: ["To show cause and effect", "To represent a choice", "To introduce contrast", "To list similar items"],
          answer: "To introduce contrast",
          explanation: "To introduce contrast is correct! 'But' connects two clauses that showcase opposing ideas."
        }
      },
      {
        id: 25,
        title: "3.5 Sentence Conjunctions: 'So'",
        text: "Connecting an action to its direct consequence.",
        body: "• 'So' is used to connect a cause to an effect or result.\n\nExample: 'She studied diligently all weekend, so she passed the exam easily.'\n\nUse 'so' when the second part of the sentence happens as a direct consequence of the first part.",
        quiz: {
          question: "Which sentence utilizes 'so' correctly?",
          options: [
            "We were hungry so we ordered pizza.",
            "We were hungry so it was raining outside.",
            "We ate pizza so we were very hungry.",
            "I studied so I failed the test."
          ],
          answer: "We were hungry so we ordered pizza.",
          explanation: "'We were hungry so we ordered pizza' is correct because ordering pizza is the logical consequence of being hungry."
        }
      },
      {
        id: 26,
        title: "3.6 Sentence Conjunctions: 'Because'",
        text: "Explaining the cause, motive, or reason.",
        body: "• 'Because' introduces a dependent clause explaining why something happened.\n\nExample: 'We stayed indoors because a severe thunderstorm was passing through.'\n\nNote: Do not place a comma before 'because' when it appears in the middle of a sentence.",
        quiz: {
          question: "Which question does the conjunction 'because' directly answer?",
          options: ["Where?", "When?", "Why?", "Who?"],
          answer: "Why?",
          explanation: "Why? is correct! 'Because' introduces the dependent clause that states the direct reason or cause behind an event."
        }
      },
      {
        id: 27,
        title: "3.7 Sentence Conjunctions: 'Or'",
        text: "Presenting choices, alternatives, and options.",
        body: "• 'Or' connects multiple choices or possibilities.\n\nExample: 'You can register for the spelling arena, or you can practice study lessons in the library.'\n\nLike other coordinating conjunctions, use a comma before 'or' if it divides two complete sentences.",
        quiz: {
          question: "Fill in the blank: 'We can play multiplayer ___ we can select practice level.'",
          options: ["but", "or", "because", "so"],
          answer: "or",
          explanation: "or is correct! The sentence offers two mutually exclusive options, which are connected using 'or'."
        }
      },
      {
        id: 28,
        title: "3.8 Prefixes: 'un-' and 're-'",
        text: "Modifying word meanings from the beginning.",
        body: "A prefix attaches to the front of a base word to alter its definition:\n\n1. Prefix 'un-' = Not / Opposite. \n   - happy → unhappy (not happy)\n   - lock → unlock (reverse the locking act)\n2. Prefix 're-' = Again.\n   - write → rewrite (write it again)\n   - build → rebuild (construct again)",
        quiz: {
          question: "If 'construct' means to build, what does 'reconstruct' mean?",
          options: ["To destroy a building", "To build something again", "To build before time", "A person who builds"],
          answer: "To build something again",
          explanation: "To build something again is correct! The prefix 're-' shifts the base word's meaning to represent repeating the action."
        }
      },
      {
        id: 29,
        title: "3.9 Suffixes: '-less' and '-ful'",
        text: "Adjusting word categories from the end.",
        body: "A suffix attaches to the end of a base word, often changing its meaning or part of speech:\n\n1. Suffix '-less' = Without.\n   - care → careless (without care)\n   - fear → fearless (without fear)\n2. Suffix '-ful' = Full of / Characterized by.\n   - help → helpful (full of help)\n   - beauty → beautiful (full of beauty)",
        quiz: {
          question: "What does the word 'fearless' mean?",
          options: ["Full of fear", "Scared of something", "Without fear", "Causing fear"],
          answer: "Without fear",
          explanation: "Without fear is correct! The suffix '-less' indicates an absolute lack of the noun attribute ('fear')."
        }
      },
      {
        id: 30,
        title: "3.10 Prefixes: 'pre-' and 'post-'",
        text: "Defining temporal limits in your vocabulary.",
        body: "These classical Latin prefixes describe when an event occurs relative to another:\n\n• Prefix 'pre-' = Before.\n  - view → preview (view before starting)\n  - historic → prehistoric (before written history)\n• Prefix 'post-' = After.\n  - war → postwar (occurring after the war)\n  - script → postscript (P.S. written after a letter)",
        quiz: {
          question: "Which word represents an event occurring AFTER a war?",
          options: ["prewar", "during-war", "postwar", "rewar"],
          answer: "postwar",
          explanation: "postwar is correct! The prefix 'post-' indicates that the state occurs after the root event (the war)."
        }
      }
    ]
  },
  {
    id: 4,
    title: "Chapter 4: Advanced Syntax (Level 4)",
    icon: "⚔️",
    color: "from-purple-400 to-indigo-500",
    glow: "rgba(139, 92, 246, 0.4)",
    lessons: [
      {
        id: 31,
        title: "4.1 The Active Voice Structure",
        text: "Writing clear, direct, and action-oriented sentences.",
        body: "A sentence is in the Active Voice when the subject performs the action directly:\n\n• Formula: Subject + Verb + Object\n\nExample: 'The programmer solved the complex bug.'\n- Subject: 'The programmer' (performs the action)\n- Verb: 'solved'\n- Object: 'the complex bug' (receives the action)\n\nWhy use it? It is strong, concise, and professional.",
        quiz: {
          question: "Identify the sentence written in the Active voice:",
          options: [
            "The spelling trophy was won by Sofia.",
            "Sofia won the spelling trophy.",
            "The trophy will be awarded by the sole creator.",
            "A dashboard was created."
          ],
          answer: "Sofia won the spelling trophy.",
          explanation: "Sofia won the spelling trophy is correct! The subject (Sofia) performs the action (won) directly on the object (trophy)."
        }
      },
      {
        id: 32,
        title: "4.2 The Passive Voice Structure",
        text: "Shifting focus to the receiver of the action.",
        body: "A sentence is in the Passive Voice when the subject receives the action instead of doing it:\n\n• Formula: Object + Helping Verb + Past Participle + 'by' + Subject\n\nExample: 'The complex bug was solved by the programmer.'\n\nWhy avoid it? It is often wordy, slower to read, and obscures who is doing the work.",
        quiz: {
          question: "What is the key indicator of a passive voice construction?",
          options: [
            "The subject performs the action directly.",
            "The subject receives the action, often with a helping verb + 'by'.",
            "The sentence has no verbs.",
            "The sentence is written in future tense."
          ],
          answer: "The subject receives the action, often with a helping verb + 'by'.",
          explanation: "This is correct! Passive sentences invert direct syntax so that the target object receives the action, introduced by a helping verb (e.g. 'was solved by')."
        }
      },
      {
        id: 33,
        title: "4.3 Active to Passive Voice Conversion",
        text: "Learning to refactor sentences programmatically.",
        body: "Let's practice transforming sentences between both structures:\n\n• Active: 'The student wrote the essay.'\n• Passive: 'The essay was written by the student.'\n\n• Active: 'Our team won the school championship.'\n• Passive: 'The school championship was won by our team.'",
        quiz: {
          question: "Convert active 'Praket Gauri coded LexiLearn.' to passive voice:",
          options: [
            "Praket Gauri was coding LexiLearn.",
            "LexiLearn was coded by Praket Gauri.",
            "LexiLearn will be coded by Praket Gauri.",
            "Coding LexiLearn was done by Praket."
          ],
          answer: "LexiLearn was coded by Praket Gauri.",
          explanation: "'LexiLearn was coded by Praket Gauri.' is correct because the active object ('LexiLearn') becomes the subject receiving the verb action."
        }
      },
      {
        id: 34,
        title: "4.4 Greek Root: 'tele-'",
        text: "Unpacking distant and far-reaching words.",
        body: "Etymology studies word origins. Over 60% of English is based on Greek or Latin roots:\n\n• Root 'tele-' (Greek) means distant or far off.\n\nExamples:\n- Telescope: An instrument to view distant objects (scope = view).\n- Telephone: A system to transmit distant sounds (phone = sound).\n- Television: Device to transmit distant images.",
        quiz: {
          question: "What does the word 'telepathy' literally mean based on its root 'tele-'?",
          options: ["Feeling sounds", "Distant feeling or perception", "Writing at a distance", "Looking through gas"],
          answer: "Distant feeling or perception",
          explanation: "'Distant feeling or perception' is correct! 'tele-' means distant, and 'pathy' (Greek pathos) means feeling or disease."
        }
      },
      {
        id: 35,
        title: "4.5 Latin Root: 'scrib' / 'script'",
        text: "The classical origins of writing and notation.",
        body: "• Root 'scrib/script' (Latin) means 'to write'.\n\nExamples:\n- Manuscript: A document written by hand (manu = hand).\n- Scribble: To write quickly or carelessly.\n- Transcribe: To write down speech in textual form (trans = across).",
        quiz: {
          question: "Which of the following words literally translates to 'written by hand'?",
          options: ["Scribble", "Manuscript", "Transcribe", "Telescope"],
          answer: "Manuscript",
          explanation: "Manuscript is correct! 'script' means written, and the Latin prefix 'manu' means by hand."
        }
      },
      {
        id: 36,
        title: "4.6 Greek Roots: 'bio-' and 'geo-'",
        text: "Defining biological and geographical systems.",
        body: "Study these two vital Greek foundations:\n\n1. Root 'bio-' means life.\n   - Biology: The study of life (-logy = study of).\n   - Biography: An account of a person's life (-graphy = writing).\n2. Root 'geo-' means earth.\n   - Geology: The study of the earth's crust.\n   - Geography: Mapping the earth's physical features.",
        quiz: {
          question: "What does the word 'geology' literally mean?",
          options: ["The study of life", "The study of the earth", "Writing about life", "A map of the solar system"],
          answer: "The study of the earth",
          explanation: "The study of the earth is correct! 'geo' represents earth, and the suffix '-logy' means the study of."
        }
      },
      {
        id: 37,
        title: "4.7 Latin Roots: 'aud-' and 'vis-'",
        text: "Mapping visual and auditory senses.",
        body: "These two core roots govern perception:\n\n1. Root 'aud-' means to hear / listen.\n   - Audible: Able to be heard.\n   - Auditorium: A hall where people gather to hear performances.\n2. Root 'vis-' means to see.\n   - Vision: The ability to see.\n   - Invisible: Not able to be seen.",
        quiz: {
          question: "If a noise is 'audible', what does that indicate?",
          options: ["It can be seen", "It can be heard", "It is extremely bright", "It is far away"],
          answer: "It can be heard",
          explanation: "It can be heard is correct! The root 'aud-' means to hear, and '-ible' means capable of being."
        }
      },
      {
        id: 38,
        title: "4.8 Latin Root: 'port-'",
        text: "The root for carrying and moving objects.",
        body: "• Root 'port-' (Latin) means 'to carry'.\n\nExamples:\n- Portable: Easy to carry around.\n- Import: To carry items into a country (im- = in).\n- Export: To carry items out of a country (ex- = out).\n- Porter: A person hired to carry luggage.",
        quiz: {
          question: "What does it mean to 'export' goods?",
          options: ["To buy goods inside", "To carry items out of a country", "To construct items", "To write a trade slip"],
          answer: "To carry items out of a country",
          explanation: "To carry items out of a country is correct! The root 'port-' means to carry, and the prefix 'ex-' means out of."
        }
      },
      {
        id: 39,
        title: "4.9 Pronoun-Antecedent: Singular Rules",
        text: "Handling collective singular indefinite pronouns.",
        body: "A pronoun must agree in number (singular/plural) with its antecedent (the noun it replaces):\n\n• Rule: Words like 'each', 'either', 'neither', 'everyone', and 'someone' are singular and require singular pronouns.\n\nCorrect: 'Each student must bring his or her pencil.'\nIncorrect: 'Each student must bring their pencil.' (Though 'their' is widely accepted in casual speech, formal grammar prefers singular agreement).",
        quiz: {
          question: "Identify the grammatically correct formal sentence:",
          options: [
            "Everyone must submit their homework.",
            "Everyone must submit his or her homework.",
            "Everyone must submit they homework.",
            "Everyone submit their homework."
          ],
          answer: "Everyone must submit his or her homework.",
          explanation: "This is correct! Formal singular agreement dictates that singular indefinite pronouns like 'everyone' match the singular possessive 'his or her'."
        }
      },
      {
        id: 40,
        title: "4.10 Pronoun-Antecedent: Collective Nouns",
        text: "Grammar rules for groups operating as one unit.",
        body: "Collective nouns (like 'jury', 'team', 'class', 'audience') represent groups of people:\n\n• Rule: If the group acts as a single, unified entity, use a singular pronoun ('its'). If members act individually, use a plural pronoun ('their').\n\nUnified: 'The jury reached its decision.'\nIndividual: 'The team members took their individual seats.'",
        quiz: {
          question: "Choose the correct pronoun: 'The basketball team celebrated ___ victory.'",
          options: ["its", "their", "they're", "they"],
          answer: "its",
          explanation: "its is correct! Because the 'team' is acting as a single, unified entity, it requires the singular possessive pronoun 'its'."
        }
      }
    ]
  },
  {
    id: 5,
    title: "Chapter 5: SAT & College Readiness (Level 5)",
    icon: "👑",
    color: "from-indigo-400 to-violet-500",
    glow: "rgba(99, 102, 241, 0.4)",
    lessons: [
      {
        id: 41,
        title: "5.1 SAT Active Reading Strategies",
        text: "How to dissect dense analytical passages rapidly.",
        body: "The SAT Reading section tests structural comprehension rather than memorization:\n\n1. Annotate on first read: Note contrast markers ('however', 'nonetheless', 'conversely').\n2. Differentiate facts from author argument.\n3. Keep predictions active: Before reading choices, formulate a one-sentence summary of the passage's primary intent.",
        quiz: {
          question: "When taking the SAT reading section, what is the best strategy when encountering contrast markers?",
          options: [
            "Ignore them as filler words",
            "Annotate them immediately as they mark key structural shifts",
            "Stop reading and choose option A",
            "Rewrite them in the margin"
          ],
          answer: "Annotate them immediately as they mark key structural shifts",
          explanation: "This is correct! Contrast markers indicate critical pivots in the author's argument, which are heavily tested."
        }
      },
      {
        id: 42,
        title: "5.2 Analyzing Passage Tone",
        text: "Locating structural tone through descriptive verbs.",
        body: "Passage tone is the author's attitude. It is revealed through loaded adjectives and verbs:\n\n• Skeptical: Shown by words like 'alleged', 'questionable', 'purported'.\n• Enthusiastic: Marked by terms like 'profound', 'triumphant', 'pioneering'.\n• Objective: Analytical, neutral, and descriptive without bias.",
        quiz: {
          question: "If an author refers to a claim as 'purported' or 'alleged', the tone is best described as:",
          options: ["Enthusiastic", "Objective", "Skeptical", "Belligerent"],
          answer: "Skeptical",
          explanation: "Skeptical is correct! Words like 'alleged' express hesitation and doubt regarding the absolute validity of the claim."
        }
      },
      {
        id: 43,
        title: "5.3 Identifying Author's Objective",
        text: "Differentiating between supporting facts and primary claims.",
        body: "To find the main idea or objective:\n\n• Look at the intro and conclusion sentences.\n• Ask: What is the single main point the author wants the reader to believe?\n\nTip: Avoid choices that focus on a single paragraph's evidence; the correct answer must cover the entire passage.",
        quiz: {
          question: "Where is the primary thesis or objective of an SAT passage typically located?",
          options: [
            "Only in the middle supporting paragraphs",
            "In the introductory or concluding sections",
            "In the copyright footnote",
            "It is never explicitly stated"
          ],
          answer: "In the introductory or concluding sections",
          explanation: "This is correct! Authors typically frame their primary claims in the introduction and summarize their objectives in the conclusion."
        }
      },
      {
        id: 44,
        title: "5.4 Fallacy: The Slippery Slope",
        text: "Identifying logic chains that collapse into catastrophe.",
        body: "A Slippery Slope fallacy occurs when an arguer claims that a minor initial action will inevitably trigger a catastrophic chain of events, without providing any logical proof:\n\nExample: 'If we allow students to choose their own seats, next they will want to design the curriculum, and eventually the school will descend into total anarchy!'",
        quiz: {
          question: "What characterizes a Slippery Slope fallacy?",
          options: [
            "Attacking the opponent's personal character.",
            "Arguing that one minor step will inevitably lead to an extreme catastrophe without proof.",
            "Repeating the claim in different words to prove it.",
            "Inviting a famous person to endorse an idea."
          ],
          answer: "Arguing that one minor step will inevitably lead to an extreme catastrophe without proof.",
          explanation: "This is correct! The fallacy relies on fear rather than logical proof to suggest an extreme, unstoppable chain reaction."
        }
      },
      {
        id: 45,
        title: "5.5 Fallacy: The Strawman",
        text: "Dismantling distorted versions of an opponent's point.",
        body: "A Strawman fallacy occurs when you misrepresent or exaggerate your opponent's argument to make it much easier to attack and defeat:\n\nExample: \n- Opponent: 'We should allocate more funds to the science lab.'\n- Fallacy: 'My opponent wants to bankrupt our arts program and hates music!'",
        quiz: {
          question: "Which of the following describes a Strawman fallacy?",
          options: [
            "Proving the point by circular reasoning.",
            "Misrepresenting an opponent's argument to make it easier to attack.",
            "Appealing to the emotional fears of the audience.",
            "Invoking celebrity status."
          ],
          answer: "Misrepresenting an opponent's argument to make it easier to attack.",
          explanation: "This is correct! A Strawman sets up a exaggerated, weak caricature of the opponent's true stance to easily knock it down."
        }
      },
      {
        id: 46,
        title: "5.6 Fallacy: Appeal to Authority",
        text: "When celebrity or status overrides logic.",
        body: "An Appeal to Authority fallacy occurs when an argument relies on the status or fame of a person rather than actual scientific evidence or logical reasoning:\n\nExample: 'This skincare brand is scientifically proven to remove wrinkles because a famous movie star recommended it in an interview!'",
        quiz: {
          question: "Why is an 'Appeal to Authority' considered a logical fallacy?",
          options: [
            "Because the authority is always wrong.",
            "Because it relies on status/popularity rather than empirical evidence or logic.",
            "Because it is an active voice structure.",
            "Because it is written in subjunctive mood."
          ],
          answer: "Because it relies on status/popularity rather than empirical evidence or logic.",
          explanation: "This is correct! Prestige or celebrity endorsement is not a logical substitute for actual analytical proof."
        }
      },
      {
        id: 47,
        title: "5.7 The Subjunctive Mood Syntax",
        text: "Mastering conditional and counter-factual clauses.",
        body: "The Subjunctive Mood is used for hypothetical, conditional, or counter-factual situations:\n\n• Rule: Always use the plural verb form 'were' even when the subject is singular (I, he, she, it).\n\nCorrect: 'If I were you, I would accept the scholarship.'\nIncorrect: 'If I was you, I would accept the scholarship.'",
        quiz: {
          question: "Which of the following sentences utilizes the subjunctive mood correctly?",
          options: [
            "If he was here, he would agree.",
            "If he were here, he would agree.",
            "If he is here, he will agree.",
            "If he be here, he would agree."
          ],
          answer: "If he were here, he would agree.",
          explanation: "This is correct! Even though 'he' is singular, subjunctive syntax dictates the plural 'were' to mark the hypothetical, counter-factual state."
        }
      },
      {
        id: 48,
        title: "5.8 Correcting Dangling Modifiers",
        text: "Ensuring your introductory clauses modify the correct noun.",
        body: "A modifier is a word or phrase that describes another part of a sentence. A Dangling Modifier occurs when the introductory phrase describes a noun that is missing or incorrect:\n\n• Dangling: 'Walking to the store, Jane's wallet fell out of her pocket.' (This says the wallet was walking to the store!)\n• Correct: 'Walking to the store, Jane dropped her wallet.'",
        quiz: {
          question: "Identify the grammatically correct sentence that avoids a dangling modifier:",
          options: [
            "Having finished the spelling quiz, a celebration was started.",
            "Having finished the spelling quiz, Praket Gauri celebrated.",
            "Having finished the spelling quiz, the computer was closed.",
            "Finished with the quiz, the trophy was awarded."
          ],
          answer: "Having finished the spelling quiz, Praket Gauri celebrated.",
          explanation: "This is correct! The person who finished the quiz ('Praket Gauri') immediately follows the introductory modifying phrase."
        }
      },
      {
        id: 49,
        title: "5.9 Literary Devices: Simile vs Metaphor",
        text: "Dissecting direct and implicit comparisons.",
        body: "Both devices create visual imagery:\n\n1. Simile: An explicit comparison using 'like' or 'as'.\n   - Example: 'He was as brave as a lion.'\n2. Metaphor: An implicit, direct comparison stating one thing IS another.\n   - Example: 'Time is a thief, stealing our youth.'",
        quiz: {
          question: "Which of the following is a METAPHOR?",
          options: [
            "Her smile was like sunshine.",
            "My mind is as sharp as a tack.",
            "The classroom was a zoo during recess.",
            "He ran like the wind."
          ],
          answer: "The classroom was a zoo during recess.",
          explanation: "This is correct! This is a direct implicit comparison stating the classroom literally WAS a zoo, without using 'like' or 'as'."
        }
      },
      {
        id: 50,
        title: "5.10 Advanced Rhetorical Devices",
        text: "Mastering the structural art of professional persuasion.",
        body: "Let's complete our curriculum with three powerful rhetoric tools:\n\n• Personification: Giving human qualities to objects. ('The wind whispered in the night.')\n• Hyperbole: Exaggeration for dramatic emphasis. ('I have a million emails to read.')\n• Alliteration: Repeating the initial consonant sounds in a sentence. ('Clever cats climbed.')",
        quiz: {
          question: "What literary device is represented in: 'The ancient alarm clock screamed in my ear.'?",
          options: ["Simile", "Metaphor", "Personification", "Alliteration"],
          answer: "Personification",
          explanation: "Personification is correct! The clock is described as performing a human action ('screamed'), giving a non-human object human characteristics."
        }
      }
    ]
  }
];
