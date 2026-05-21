// IXL & Prodigy Style Professional Literacy & Grammar Question Engine
// Enhanced with Dynamic Sentence Templates, AI Error Injection, Smart Distractors, and Student-Specific Personalization.

// Helper to shuffle arrays
const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

// Helper to get random wrong options
const getWrongOptions = (correct, list, count = 3) => {
  const filtered = list.filter(item => item !== correct);
  return shuffle(filtered).slice(0, count);
};

// ==========================================
// CURRICULUM CONCEPTS IDENTIFIERS
// ==========================================
// 1. commaUsage
// 2. clauses
// 3. pronouns
// 4. verbTense
// 5. parallelism

// Dynamic Template Fillers — large pools ensure near-zero question repetition
const SUBJECTS = ["Alex","Jordan","Taylor","Casey","Morgan","Sam","Skyler","Jamie","Riley","Praket",
  "Maya","Ethan","Sofia","Lucas","Zara","Noah","Aria","Liam","Nadia","Devon",
  "Priya","Marcus","Elena","Isaiah","Camille","Finn","Rosa","Omar","Leila","Felix"];
const INTERESTS = ["coding websites","playing chess","solving grammar puzzles","designing avatars",
  "studying astronomy","cooking dinner","playing soccer","writing stories","reading novels",
  "building robots","painting landscapes","learning piano","hiking trails","debating logic",
  "studying biology","composing music","analyzing poetry","playing basketball","filming videos",
  "drawing comics","solving math puzzles","learning French","studying history","writing code"];
const VERBS_PRESENT = ["studies","practices","writes","creates","solves","explores","challenges",
  "reviews","analyzes","builds","designs","tests","develops","researches","teaches","argues",
  "prepares","organizes","evaluates","presents","discusses","demonstrates","applies","improves"];
const VERBS_PAST = ["studied","practiced","wrote","created","solved","explored","challenged",
  "reviewed","analyzed","built","designed","tested","developed","researched","taught","argued",
  "prepared","organized","evaluated","presented","discussed","demonstrated","applied","improved"];
const VERBS_GERUND = ["studying","practicing","writing","creating","solving","exploring","challenging",
  "reviewing","analyzing","building","designing","testing","developing","researching","teaching",
  "arguing","preparing","organizing","evaluating","presenting","discussing","demonstrating"];
const NOUNS = ["project","codebase","assignment","lesson","grammar guide","portfolio","achievement",
  "spelling list","essay","report","presentation","experiment","diagram","algorithm","blueprint",
  "thesis","outline","revision","draft","summary","analysis","evaluation","proposal","manuscript"];
const GROUPS = ["team","class","committee","jury","orchestra","club","squad","staff",
  "council","panel","board","cohort","ensemble","faculty","crew","brigade","league","cohort"];
const ADJECTIVES = ["innovative","challenging","comprehensive","detailed","creative","rigorous",
  "insightful","structured","dynamic","collaborative","advanced","foundational","complex","clear"];
const PLACES = ["the library","school","the lab","the classroom","the studio","the workshop",
  "the auditorium","the computer lab","the science fair","the debate hall","the gym"];
const TIMES = ["yesterday","last week","this morning","earlier today","last semester",
  "during the tournament","after school","before the exam","during practice","over the weekend"];

// Dynamic sentence templates & generator
const generateDynamicQuestion = (concept, username = "Alex", masteryScore = 50) => {
  const name = SUBJECTS[Math.floor(Math.random() * SUBJECTS.length)];
  const interest = INTERESTS[Math.floor(Math.random() * INTERESTS.length)];
  const n = NOUNS[Math.floor(Math.random() * NOUNS.length)];
  const adj = ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)];
  const place = PLACES[Math.floor(Math.random() * PLACES.length)];
  const time = TIMES[Math.floor(Math.random() * TIMES.length)];
  const vPresent = VERBS_PRESENT[Math.floor(Math.random() * VERBS_PRESENT.length)];
  const vPast1 = VERBS_PAST[Math.floor(Math.random() * VERBS_PAST.length)];
  const vPast2 = VERBS_PAST[(Math.floor(Math.random() * VERBS_PAST.length) + 3) % VERBS_PAST.length];
  const vGerund1 = VERBS_GERUND[Math.floor(Math.random() * VERBS_GERUND.length)];
  const vGerund2 = VERBS_GERUND[(Math.floor(Math.random() * VERBS_GERUND.length) + 2) % VERBS_GERUND.length];
  const vGerund3 = VERBS_GERUND[(Math.floor(Math.random() * VERBS_GERUND.length) + 5) % VERBS_GERUND.length];
  const grp = GROUPS[Math.floor(Math.random() * GROUPS.length)];

  const isHighDifficulty = masteryScore > 80;
  const pad = isHighDifficulty ? `, which requires exceptional patience,` : "";

  const rng = Math.random();

  if (concept === 'commaUsage') {
    const patterns = [
      // Pattern A: introductory clause
      () => {
        const conjunctions = ["Although", "Because", "Since", "When", "While", "After", "Before", "If"];
        const conj = conjunctions[Math.floor(Math.random() * conjunctions.length)];
        const correct = `${conj} ${name} loves ${interest}${pad}, they always finish the ${n}.`;
        const wrong1  = `${conj} ${name} loves ${interest}${pad} they always finish the ${n}.`;
        const wrong2  = `${conj} ${name} loves, ${interest}${pad} they always finish the ${n}.`;
        const wrong3  = `${conj} ${name} loves ${interest}${pad}, and, they always finish the ${n}.`;
        const qType = Math.random() > 0.5;
        return qType ? {
          concept: 'commaUsage', mode: 'comma',
          text: "Choose the correctly punctuated sentence:",
          options: shuffle([correct, wrong1, wrong2, wrong3]),
          answer: correct,
          explanation: `Rule: When a dependent clause starting with '${conj}' opens a sentence, a comma must separate it from the main clause.`,
          correctedText: correct,
        } : {
          concept: 'commaUsage', mode: 'comma',
          text: "Identify the comma error:",
          display: wrong1,
          options: shuffle(["Missing comma after the introductory clause.", "Comma splice before 'they'.", "Extra comma after the verb.", "No error — sentence is correct."]),
          answer: "Missing comma after the introductory clause.",
          explanation: `Rule: Introductory dependent clauses beginning with '${conj}' must be followed by a comma before the main clause.`,
          correctedText: correct,
        };
      },
      // Pattern B: Oxford comma in a list
      () => {
        const correct = `The ${n} included ${vGerund1}, ${vGerund2}, and ${vGerund3}.`;
        const noOxford = `The ${n} included ${vGerund1}, ${vGerund2} and ${vGerund3}.`;
        return {
          concept: 'commaUsage', mode: 'comma',
          text: "Which sentence correctly uses the Oxford (serial) comma?",
          options: shuffle([correct, noOxford, `The ${n} included ${vGerund1} ${vGerund2}, and ${vGerund3}.`, `The ${n} included, ${vGerund1}, ${vGerund2}, and ${vGerund3}.`]),
          answer: correct,
          explanation: "Rule: The Oxford comma is placed before the final 'and' in a list of three or more items to prevent ambiguity.",
          correctedText: correct,
        };
      },
      // Pattern C: Appositive comma
      () => {
        const correct = `${name}, the ${adj} student, ${vPresent} the ${n} at ${place}.`;
        const wrong = `${name} the ${adj} student ${vPresent} the ${n} at ${place}.`;
        return {
          concept: 'commaUsage', mode: 'comma',
          text: "Select the version that correctly punctuates the appositive phrase:",
          options: shuffle([correct, wrong, `${name}, the ${adj} student ${vPresent}, the ${n} at ${place}.`, `${name} the ${adj}, student, ${vPresent} the ${n} at ${place}.`]),
          answer: correct,
          explanation: "Rule: An appositive (renaming phrase) must be set off with commas on both sides.",
          correctedText: correct,
        };
      }
    ];
    return patterns[Math.floor(Math.random() * patterns.length)]();
  }

  if (concept === 'clauses') {
    const patterns = [
      // Pattern A: comma splice fix
      () => {
        const fixedConj = `Because ${name} ${vPast1} the ${adj} ${n}${pad}, they unlocked the achievement.`;
        const splice = `${name} ${vPast1} the ${adj} ${n}${pad}, they unlocked the achievement.`;
        const runOn = `${name} ${vPast1} the ${adj} ${n}${pad} they unlocked the achievement.`;
        const periodFix = `${name} ${vPast1} the ${adj} ${n}. They unlocked the achievement.`;
        const qType = Math.random() > 0.5;
        return qType ? {
          concept: 'clauses', mode: 'clause',
          text: "How should this comma splice be corrected?",
          display: splice,
          options: shuffle(["Add 'Because' at the start and keep the comma.", "Remove the comma entirely.", "Add 'so' after the comma.", "Capitalize 'they'."]),
          answer: "Add 'Because' at the start and keep the comma.",
          explanation: "Rule: A comma splice joins two independent clauses with only a comma. Fix it by adding a subordinating conjunction, a semicolon, or splitting into two sentences.",
          correctedText: fixedConj,
        } : {
          concept: 'clauses', mode: 'clause',
          text: "Which revision correctly fixes this comma splice?",
          display: splice,
          options: shuffle([fixedConj, splice, runOn, periodFix]),
          answer: fixedConj,
          explanation: "Rule: Two independent clauses cannot be joined by a comma alone. Use a subordinating conjunction to make one clause dependent.",
          correctedText: fixedConj,
        };
      },
      // Pattern B: dependent vs. independent
      () => {
        const dep = `Although ${name} ${vPast1} the ${n}`;
        const indep = `${name} ${vPresent} the ${n} every day`;
        return {
          concept: 'clauses', mode: 'clause',
          text: `Which of the following is an INDEPENDENT clause?`,
          options: shuffle([indep, dep, `Because ${vGerund1} takes focus`, `When the ${n} is complete`]),
          answer: indep,
          explanation: "Rule: An independent clause has a subject AND a verb and expresses a complete thought on its own. Dependent clauses begin with subordinating conjunctions and cannot stand alone.",
        };
      }
    ];
    return patterns[Math.floor(Math.random() * patterns.length)]();
  }

  if (concept === 'pronouns') {
    const patterns = [
      // Pattern A: indefinite pronoun agreement
      () => {
        const indef = ["Everyone", "Each", "Someone", "Nobody", "Either"][Math.floor(Math.random() * 5)];
        return {
          concept: 'pronouns', mode: 'pronoun',
          text: `Choose the correct pronoun to agree with '${indef}':`,
          display: `${indef} on the ${grp}${pad} must submit ______ ${n}.`,
          options: shuffle(["their", "his or her", "they", "its"]),
          answer: "his or her",
          explanation: `Rule: '${indef}' is a singular indefinite pronoun. Formal grammar requires a singular pronoun ('his or her'). While 'their' is common in speech, it is technically plural.`,
          correctedText: `${indef} on the ${grp}${pad} must submit his or her ${n}.`,
        };
      },
      // Pattern B: subjective vs objective pronoun
      () => {
        const qType = Math.random() > 0.5;
        return qType ? {
          concept: 'pronouns', mode: 'pronoun',
          text: "Select the correct pronoun in the object position:",
          display: `The teacher praised ${name} and ______ for the ${adj} ${n}.`,
          options: shuffle(["I", "me", "myself", "mine"]),
          answer: "me",
          explanation: "Rule: Object pronouns (me, him, her, us, them) are used after verbs and prepositions. 'I' is a subject pronoun and cannot be used here.",
        } : {
          concept: 'pronouns', mode: 'pronoun',
          text: "Which sentence uses the CORRECT pronoun case?",
          options: shuffle([`${name} and I completed the ${n}.`, `${name} and me completed the ${n}.`, `${name} and myself completed the ${n}.`, `Me and ${name} completed the ${n}.`]),
          answer: `${name} and I completed the ${n}.`,
          explanation: "Rule: When listing yourself with others as a subject, use 'I' (subject pronoun). Remove the other name to test: 'I completed' ✓ vs 'Me completed' ✗.",
        };
      }
    ];
    return patterns[Math.floor(Math.random() * patterns.length)]();
  }

  if (concept === 'verbTense') {
    const patterns = [
      // Pattern A: tense consistency
      () => ({
        concept: 'verbTense', mode: 'verb',
        text: "Pick the verb that keeps tenses logically consistent:",
        display: `${time}, ${name} ${vPast1} the ${n}, and today they ______ the ${adj} revision.`,
        options: shuffle([vPresent, vPast2, vGerund1, "will have studied"]),
        answer: vPresent,
        explanation: `Rule: The time marker '${time}' signals past tense (${vPast1}), while 'today' signals present. You must shift to present tense (${vPresent}) to maintain logical consistency.`,
        correctedText: `${time}, ${name} ${vPast1} the ${n}, and today they ${vPresent} the ${adj} revision.`,
      }),
      // Pattern B: irregular past tense
      () => {
        const irregulars = [
          {base:"go",past:"went",wrong:["goed","gone","goes"]},
          {base:"write",past:"wrote",wrong:["writed","written","writes"]},
          {base:"run",past:"ran",wrong:["runned","ranned","runs"]},
          {base:"teach",past:"taught",wrong:["teached","thought","teachd"]},
          {base:"bring",past:"brought",wrong:["bringed","brung","brings"]},
        ];
        const v = irregulars[Math.floor(Math.random() * irregulars.length)];
        return {
          concept: 'verbTense', mode: 'verb',
          text: `What is the correct past tense of '${v.base}'?`,
          options: shuffle([v.past, ...v.wrong]),
          answer: v.past,
          explanation: `'${v.base}' is an irregular verb. Its past tense is '${v.past}', not '${v.base}d' or any other regular form.`,
        };
      }
    ];
    return patterns[Math.floor(Math.random() * patterns.length)]();
  }

  // Parallelism — multiple patterns
  const patterns = [
    () => {
      const correct = `${name} loves ${vGerund1}, ${vGerund2}, and ${vGerund3}.`;
      const broken  = `${name} loves ${vGerund1}, to ${vGerund2}, and ${vGerund3}.`;
      return {
        concept: 'parallelism', mode: 'parallel',
        text: "Which sentence uses correct parallel structure?",
        options: shuffle([correct, broken, `${name} loves ${vGerund1}, ${vGerund2}, and to ${vGerund3}.`, `${name} loves to ${vGerund1}, to ${vGerund2}, and ${vGerund3}.`]),
        answer: correct,
        explanation: "Rule: All items in a list must share the same grammatical form. If using gerunds (-ing), ALL items must be gerunds.",
        correctedText: correct,
      };
    },
    () => {
      const correct = `The ${n} was ${adj}, thorough, and well-organized.`;
      const broken  = `The ${n} was ${adj}, thorough, and organized with care.`;
      return {
        concept: 'parallelism', mode: 'parallel',
        text: "Identify the sentence with CORRECT parallel structure:",
        options: shuffle([correct, broken, `The ${n} was ${adj}, being thorough, and well-organized.`, `The ${n} was ${adj}, thorough, organizing it well.`]),
        answer: correct,
        explanation: "Rule: Adjectives in a list must all be simple adjectives — not mixed with participial phrases or noun phrases.",
        correctedText: correct,
      };
    }
  ];
  return patterns[Math.floor(Math.random() * patterns.length)]();
};


// ==========================================
// LEVEL 1: Easy (Phonology, Visual Spelling, Plurals)
// ==========================================
const level1SoundMatching = [
  { text: "Which word starts with the same sound as 🐱 (CAT)?", answer: "CAR", wrong: ["DOG", "FISH", "BIRD"], concept: "commaUsage" },
  { text: "Which word starts with the same sound as ☀️ (SUN)?", answer: "SOUP", wrong: ["MOON", "LAMP", "BOAT"], concept: "commaUsage" },
  { text: "Which word starts with the same sound as 📖 (BOOK)?", answer: "BALL", wrong: ["PEN", "TREE", "STAR"], concept: "clauses" },
  { text: "Which word starts with the same sound as 🐟 (FISH)?", answer: "FIRE", wrong: ["WATER", "HEART", "CLOCK"], concept: "pronouns" },
  { text: "Which word starts with the same sound as 🚗 (CAR)?", answer: "COAT", wrong: ["BIKE", "SHIP", "PLANE"], concept: "verbTense" },
  { text: "Which word starts with the same sound as 🌳 (TREE)?", answer: "TOY", wrong: ["GRASS", "LEAF", "FLOWER"], concept: "parallelism" }
];

const level1Spelling = [
  { word: "APPLE", emoji: "🍎" }, { word: "DOG", emoji: "🐶" }, { word: "CAT", emoji: "🐱" },
  { word: "SUN", emoji: "☀️" }, { word: "MOON", emoji: "🌙" }, { word: "CAR", emoji: "🚗" }
];

const level1Plurals = [
  { text: "Select the correct plural form of 'dog'.", answer: "dogs", wrong: ["doges", "doggies", "dogse"], concept: "pronouns" },
  { text: "Select the correct plural form of 'box'.", answer: "boxes", wrong: ["boxs", "boxies", "boxses"], concept: "pronouns" },
  { text: "Select the correct plural form of 'cat'.", answer: "cats", wrong: ["cates", "catts", "catse"], concept: "pronouns" }
];

// ==========================================
// LEVEL 2: Medium (Punctuation, Verb Tense, Contractions)
// ==========================================
const level2Punctuation = [
  { text: "Which punctuation mark belongs at the end?\n'Are you coming to the spelling bee today'", answer: "? (Question Mark)", wrong: [". (Period)", "! (Exclamation)", ", (Comma)"], concept: "clauses" },
  { text: "Which punctuation mark belongs at the end?\n'Wow, that was an amazing spelling streak'", answer: "! (Exclamation)", wrong: [". (Period)", "? (Question Mark)", '; (Semicolon)'], concept: "clauses" },
  { text: "Which word needs a CAPITAL letter in this sentence?\n'we visited the grand canyon last summer.'", answer: "we", wrong: ["visited", "grand", "summer"], concept: "clauses" }
];

const level2VerbTense = [
  { text: "Yesterday, she ___ a beautiful story in class.", answer: "wrote", wrong: ["write", "writes", "written"], concept: "verbTense" },
  { text: "Tomorrow, our class ___ to the zoo.", answer: "will go", wrong: ["went", "goes", "gone"], concept: "verbTense" },
  { text: "He has ___ all his homework already.", answer: "done", wrong: ["did", "do", "doing"], concept: "verbTense" }
];

const level2Contractions = [
  { text: "What is the correct contraction for 'do not'?", answer: "don't", wrong: ["dont", "do'nt", "dnot"], concept: "pronouns" },
  { text: "What is the correct contraction for 'they are'?", answer: "they're", wrong: ["their", "there", "they'r"], concept: "pronouns" }
];

// ==========================================
// LEVEL 3: Hard (Homophones, Conjunctions, Prefixes/Suffixes)
// ==========================================
const level3Homophones = [
  { text: "Choose the correct word:\n'We need to buy ___ tickets for the game soon.'", answer: "our", wrong: ["hour", "are", "or"], concept: "pronouns" },
  { text: "Choose the correct word:\n'Please put the books over ___ on the table.'", answer: "there", wrong: ["their", "they're", "thr"], concept: "pronouns" }
];

const level3Conjunctions = [
  { text: "Fill in the blank with the correct conjunction:\n'I wanted to go swimming, ___ it started to rain.'", answer: "but", wrong: ["or", "so", "because"], concept: "commaUsage" },
  { text: "Fill in the blank with the correct conjunction:\n'She was tired, ___ she went to sleep early.'", answer: "so", wrong: ["but", "or", "although"], concept: "commaUsage" }
];

const level3Affixes = [
  { text: "What does the suffix '-less' in the word 'careless' mean?", answer: "without", wrong: ["full of", "capable of", "before"], concept: "parallelism" },
  { text: "What does the prefix 're-' in the word 'rewrite' mean?", answer: "again", wrong: ["not", "before", "against"], concept: "parallelism" }
];

// ==========================================
// LEVEL 4: Expert (Active vs Passive, Roots, Pronoun Agreement)
// ==========================================
const level4ActivePassive = [
  { text: "Which of the following sentences is written in the ACTIVE voice?", answer: "The chef prepared a wonderful dinner.", wrong: ["A wonderful dinner was prepared by the chef.", "Dinner was being prepared by the chef.", "A wonderful dinner had been prepared."], concept: "parallelism" },
  { text: "Which of the following sentences is written in the PASSIVE voice?", answer: "The school championship was won by our team.", wrong: ["Our team won the school championship.", "Our team is winning the championship.", "We will win the school championship tomorrow."], concept: "parallelism" }
];

const level4GreekLatinRoots = [
  { text: "The Greek root 'tele' (as in telephone or telescope) means:", answer: "distant / far off", wrong: ["sound / noise", "to write / draw", "life / living"], concept: "parallelism" },
  { text: "The Latin root 'scrib/script' (as in scribble or manuscript) means:", answer: "to write", wrong: ["to speak", "to see / look", "to build"], concept: "parallelism" }
];

const level4PronounAgreement = [
  { text: "Choose the correct pronoun:\n'Neither of the girls has finished ___ science project yet.'", answer: "her", wrong: ["their", "theirs", "them"], concept: "pronouns" },
  { text: "Choose the correct pronoun:\n'The jury has reached ___ final decision on the case.'", answer: "its", wrong: ["their", "it's", "theirs"], concept: "pronouns" }
];

// ==========================================
// LEVEL 5: Genius (SAT Passages, Fallacies, Subjunctive, Advanced Syntax)
// ==========================================
const level5SATPassages = [
  { 
    passage: "Although the Mayor touted the new transit initiative as a resounding success, subsequent audits revealed ballooning budget deficits and negligible rider increases.", 
    question: "What is the primary tone of the passage?", 
    answer: "Skeptical", 
    wrong: ["Enthusiastic", "Indifferent", "Belligerent"],
    concept: "clauses"
  }
];

const level5LogicalFallacies = [
  {
    scenario: "If we allow students to choose their own seats, next they will want to design the curriculum, and eventually the school will descend into total anarchy!",
    question: "Which logical fallacy is demonstrated in this argument?",
    answer: "Slippery Slope",
    wrong: ["Ad Hominem", "Strawman", "Circular Reasoning"],
    concept: "parallelism"
  }
];

const level5GrammarSyntax = [
  { text: "Which sentence correctly utilizes the SUBJUNCTIVE mood?", answer: "If I were you, I would accept the scholarship.", wrong: ["If I was you, I would accept the scholarship.", "If I am you, I will accept the scholarship.", "If I be you, I would accept the scholarship."], concept: "verbTense" }
];


// ==========================================
// CENTRAL GENERATOR ENGINE (WITH CONCEPT AND PERSONALIZATION)
// ==========================================
export const generateQuestion = (level, usedSignatures = [], username = "Alex", masteryScore = 50) => {
  // 35% chance to generate a completely dynamic, personalized templated question
  // In Level 5, this increases to 60% for a highly tailored challenging experience!
  const generativeThreshold = level === 5 ? 0.6 : 0.35;
  if (Math.random() < generativeThreshold) {
    const concepts = ['commaUsage', 'clauses', 'pronouns', 'verbTense', 'parallelism'];
    // Try up to 10 times to get a unique dynamic question
    let dynAttempts = 0;
    while (dynAttempts < 10) {
      const chosenConcept = concepts[Math.floor(Math.random() * concepts.length)];
      const q = generateDynamicQuestion(chosenConcept, username, masteryScore);
      const signature = q.display || q.text;
      if (!usedSignatures.includes(signature)) {
        return q;
      }
      dynAttempts++;
    }
    // If all dynamic attempts were duplicates, fall through to static questions
  }

  let attempts = 0;
  let q = null;

  while (attempts < 20) {
    q = buildQuestion(level);
    const signature = q.display || q.text;
    if (!usedSignatures.includes(signature)) {
      break; // Found a unique question
    }
    attempts++;
  }
  return q;
};

function buildQuestion(level) {
  if (level === 1) {
    const modes = ['sound', 'spelling', 'plurals'];
    const mode = modes[Math.floor(Math.random() * modes.length)];

    if (mode === 'sound') {
      const q = level1SoundMatching[Math.floor(Math.random() * level1SoundMatching.length)];
      return {
        concept: q.concept || 'commaUsage',
        mode: 'sound',
        text: q.text,
        answer: q.answer,
        options: shuffle([q.answer, ...q.wrong]),
        explanation: "Starting sounds map directly to starting letters. Identify where phonemes match."
      };
    } 
    else if (mode === 'plurals') {
      const q = level1Plurals[Math.floor(Math.random() * level1Plurals.length)];
      return {
        concept: q.concept || 'pronouns',
        mode: 'plurals',
        text: q.text,
        answer: q.answer,
        options: shuffle([q.answer, ...q.wrong]),
        explanation: "Plural nouns are standard (-s) unless ending in noisy sounds (ch, sh, x, s, z) which need -es."
      };
    } 
    else {
      // Spelling (Scrambled Emojis)
      const item = level1Spelling[Math.floor(Math.random() * level1Spelling.length)];
      const allWords = level1Spelling.map(e => e.word);
      const wrongOptions = getWrongOptions(item.word, allWords, 3);
      
      let scrambled = item.word;
      while (scrambled === item.word && item.word.length > 2) {
        scrambled = shuffle(item.word.split('')).join('');
      }

      return {
        concept: 'pronouns',
        mode: 'spelling',
        text: "Unscramble the word for this image:",
        targetImage: item.emoji,
        display: scrambled,
        answer: item.word,
        options: shuffle([item.word, ...wrongOptions]),
        explanation: `Rearranging letter blocks sequential order spell word: ${item.word}.`
      };
    }
  } 
  
  else if (level === 2) {
    const modes = ['punctuation', 'verbTense', 'contractions'];
    const mode = modes[Math.floor(Math.random() * modes.length)];

    if (mode === 'punctuation') {
      const q = level2Punctuation[Math.floor(Math.random() * level2Punctuation.length)];
      return {
        concept: q.concept || 'clauses',
        mode: 'punctuation',
        text: q.text,
        answer: q.answer,
        options: shuffle([q.answer, ...q.wrong]),
        explanation: "Direct questions end in a question mark, declarative statements end in a period, and strong emotions end in an exclamation mark."
      };
    } else if (mode === 'verbTense') {
      const q = level2VerbTense[Math.floor(Math.random() * level2VerbTense.length)];
      return {
        concept: q.concept || 'verbTense',
        mode: 'verbTense',
        text: "Fill in the blank:",
        display: q.text,
        answer: q.answer,
        options: shuffle([q.answer, ...q.wrong]),
        explanation: "Ensure the verb matches the specified time in the sentence (Yesterday = Past, Tomorrow = Future)."
      };
    } else {
      const q = level2Contractions[Math.floor(Math.random() * level2Contractions.length)];
      return {
        concept: q.concept || 'pronouns',
        mode: 'contraction',
        text: q.text,
        answer: q.answer,
        options: shuffle([q.answer, ...q.wrong]),
        explanation: "Contractions merge two words, utilizing an apostrophe to replace missing characters."
      };
    }
  } 
  
  else if (level === 3) {
    const modes = ['homophones', 'conjunctions', 'affixes'];
    const mode = modes[Math.floor(Math.random() * modes.length)];

    if (mode === 'homophones') {
      const q = level3Homophones[Math.floor(Math.random() * level3Homophones.length)];
      return {
        concept: q.concept || 'pronouns',
        mode: 'homophone',
        text: q.text,
        answer: q.answer,
        options: shuffle([q.answer, ...q.wrong]),
        explanation: "Homophones sound identical. Choose based on meaning: 'their' = possessive, 'there' = place, 'they're' = they are."
      };
    } else if (mode === 'conjunctions') {
      const q = level3Conjunctions[Math.floor(Math.random() * level3Conjunctions.length)];
      return {
        concept: q.concept || 'commaUsage',
        mode: 'conjunction',
        text: q.text,
        answer: q.answer,
        options: shuffle([q.answer, ...q.wrong]),
        explanation: "Conjunctions direct logic: 'but' = contrast, 'so' = result, 'because' = cause."
      };
    } else {
      const q = level3Affixes[Math.floor(Math.random() * level3Affixes.length)];
      return {
        concept: q.concept || 'parallelism',
        mode: 'affixes',
        text: q.text,
        answer: q.answer,
        options: shuffle([q.answer, ...q.wrong]),
        explanation: "Prefixes modify word fronts: 'un-' = not, 're-' = again. Suffixes modify backs: '-less' = without, '-ful' = full."
      };
    }
  } 
  
  else if (level === 4) {
    const modes = ['activePassive', 'roots', 'pronouns'];
    const mode = modes[Math.floor(Math.random() * modes.length)];

    if (mode === 'activePassive') {
      const q = level4ActivePassive[Math.floor(Math.random() * level4ActivePassive.length)];
      return {
        concept: q.concept || 'parallelism',
        mode: 'activePassive',
        text: q.text,
        answer: q.answer,
        options: shuffle([q.answer, ...q.wrong]),
        explanation: "Active Voice: Subject directly does action. Passive: Target receives action, using helper verb + 'by'."
      };
    } else if (mode === 'roots') {
      const q = level4GreekLatinRoots[Math.floor(Math.random() * level4GreekLatinRoots.length)];
      return {
        concept: q.concept || 'parallelism',
        mode: 'roots',
        text: q.text,
        answer: q.answer,
        options: shuffle([q.answer, ...q.wrong]),
        explanation: "Etymology: Greek/Latin roots encode meaning (tele = distant, script = write, bio = life, aud = hear, port = carry)."
      };
    } else {
      const q = level4PronounAgreement[Math.floor(Math.random() * level4PronounAgreement.length)];
      return {
        concept: q.concept || 'pronouns',
        mode: 'pronounAgreement',
        text: q.text,
        answer: q.answer,
        options: shuffle([q.answer, ...q.wrong]),
        explanation: "Pronouns must agree in number: indefinite singular nouns like 'each' or unified collective nouns take singular agreement."
      };
    }
  } 
  
  else {
    // Level 5 (Genius)
    const modes = ['satPassages', 'logicalFallacies', 'grammarSyntax'];
    const mode = modes[Math.floor(Math.random() * modes.length)];

    if (mode === 'satPassages') {
      const q = level5SATPassages[Math.floor(Math.random() * level5SATPassages.length)];
      return {
        concept: q.concept || 'clauses',
        mode: 'satPassage',
        text: q.text,
        display: q.passage,
        answer: q.answer,
        options: shuffle([q.answer, ...q.wrong]),
        explanation: "Analyzing passages requires identifying tone from biased verbs/adjectives (e.g. 'audits revealed deficits' denotes a Skeptical tone)."
      };
    } else if (mode === 'logicalFallacies') {
      const q = level5LogicalFallacies[Math.floor(Math.random() * level5LogicalFallacies.length)];
      return {
        concept: q.concept || 'parallelism',
        mode: 'logicalFallacy',
        text: q.text,
        display: q.scenario,
        answer: q.answer,
        options: shuffle([q.answer, ...q.wrong]),
        explanation: "Fallacies: 'Slippery Slope' predicts catastrophe without link. 'Strawman' exaggerates points to easily strike down."
      };
    } else {
      const q = level5GrammarSyntax[Math.floor(Math.random() * level5GrammarSyntax.length)];
      return {
        concept: q.concept || 'verbTense',
        mode: 'grammarSyntax',
        text: q.text,
        answer: q.answer,
        options: shuffle([q.answer, ...q.wrong]),
        explanation: "Subjunctive mood denotes hypothetical actions, mandating counter-factual 'were' over standard indicative 'was'."
      };
    }
  }
}
