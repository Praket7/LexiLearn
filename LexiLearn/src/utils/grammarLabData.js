// Interactive Visual Grammar Tools Dataset

export const diagrammingSentences = [
  {
    id: 1,
    fullSentence: "The swift cheetah runs quickly across the open savanna because it hunts prey.",
    hint: "Identify Subject, Predicate, Modifiers, and Dependent clauses.",
    chunks: [
      { text: "The swift cheetah", slot: "Subject" },
      { text: "runs quickly", slot: "Predicate" },
      { text: "across the open savanna", slot: "Modifier" },
      { text: "because it hunts prey", slot: "Dependent Clause" }
    ],
    slots: ["Subject", "Predicate", "Modifier", "Dependent Clause"]
  },
  {
    id: 2,
    fullSentence: "Although Praket loves coding website code, he tests each component diligently.",
    hint: "Scaffold complex sentence structure.",
    chunks: [
      { text: "Although Praket loves coding website code", slot: "Dependent Clause" },
      { text: "he", slot: "Subject" },
      { text: "tests each component", slot: "Predicate" },
      { text: "diligently", slot: "Modifier" }
    ],
    slots: ["Dependent Clause", "Subject", "Predicate", "Modifier"]
  },
  {
    id: 3,
    fullSentence: "The old computer crashed yesterday because the memory was overloaded.",
    hint: "Analyze the cause-and-effect compound clause.",
    chunks: [
      { text: "The old computer", slot: "Subject" },
      { text: "crashed", slot: "Predicate" },
      { text: "yesterday", slot: "Modifier" },
      { text: "because the memory was overloaded", slot: "Dependent Clause" }
    ],
    slots: ["Subject", "Predicate", "Modifier", "Dependent Clause"]
  }
];

export const fixSentenceTasks = [
  {
    id: 1,
    flawed: "Although Sofia studied all night but she forgot to write the final summary.",
    model: "Although Sofia studied all night, she forgot to write the final summary.",
    explanation: "Do not double-up conjunctions: having both 'Although' (subordinating) and 'but' (coordinating) in a single sentence is redundant.",
    rule: "Redundant Conjunctions Rule"
  },
  {
    id: 2,
    flawed: "The team celebrated it's victory after the match ended.",
    model: "The team celebrated its victory after the match ended.",
    explanation: "Use the possessive pronoun 'its' (no apostrophe) to show ownership; 'it's' is only a contraction of 'it is'.",
    rule: "Possessive Pronoun Agreement"
  },
  {
    id: 3,
    flawed: "We wanted to launch matchmaking, it was too late.",
    model: "We wanted to launch matchmaking, but it was too late.",
    explanation: "Joined two independent sentences with just a comma, creating a comma splice. Insert a coordinating conjunction like 'but' or a semicolon.",
    rule: "Comma Splice Prevention"
  },
  {
    id: 4,
    flawed: "Praket loves coding, to write syntax rules, and designing widgets.",
    model: "Praket loves coding, writing syntax rules, and designing widgets.",
    explanation: "Pattern broken: Keep all items in a list matching (gerund -ing verbs) to achieve proper parallel structure.",
    rule: "Parallel Structure Rule"
  }
];

export const animatedRules = [
  {
    id: "comma_splice",
    title: "Comma Splice Fix",
    description: "Two complete independent clauses trying to join with just a comma will fail. A coordinating conjunction or period will fix it!",
    steps: [
      {
        state: "flawed",
        leftText: "The code compiles",
        midText: ",",
        rightText: "it runs perfectly.",
        status: "⚠️ Comma Splice! Two sentences joined by just a comma."
      },
      {
        state: "fix_conjunction",
        leftText: "The code compiles",
        midText: ", so",
        rightText: "it runs perfectly.",
        status: "✅ Fixed with a coordinating conjunction (, so)!"
      },
      {
        state: "fix_period",
        leftText: "The code compiles.",
        midText: "",
        rightText: "It runs perfectly.",
        status: "✅ Fixed by splitting into two sentences using a period!"
      }
    ]
  },
  {
    id: "dangling_modifier",
    title: "Dangling Modifier Fix",
    description: "An introductory descriptive phrase must immediately describe the correct noun directly after the comma.",
    steps: [
      {
        state: "flawed",
        leftText: "Walking to the gym,",
        midText: "Jane's keys",
        rightText: "fell out of her pocket.",
        status: "⚠️ Dangling Modifier! Makes it sound like keys were walking to the gym."
      },
      {
        state: "fixed",
        leftText: "Walking to the gym,",
        midText: "Jane",
        rightText: "dropped her keys.",
        status: "✅ Fixed! The person walking ('Jane') is now the direct subject."
      }
    ]
  }
];
