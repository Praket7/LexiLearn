import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { ArrowLeft, BookOpen, Play, X, Star, Sparkles, Award, Brain, Compass, Trophy } from 'lucide-react';

export default function LevelSelection() {
  const navigate = useNavigate();
  const { setLevel } = useGame();
  const [activeTab, setActiveTab] = useState('play'); // 'play' | 'study'
  const [selectedLesson, setSelectedLesson] = useState(null); // 1..5 or null

  const levels = [
    { id: 1, title: 'Easy', desc: 'Phonology, Spelling, Plurals', locked: false, color: 'from-emerald-400 to-teal-500', icon: <Brain size={24} /> },
    { id: 2, title: 'Medium', desc: 'Punctuation, Verb Tenses, Contractions', locked: false, color: 'from-amber-400 to-orange-500', icon: <Compass size={24} /> },
    { id: 3, title: 'Hard', desc: 'Homophones, Conjunctions, Affixes', locked: false, color: 'from-rose-400 to-pink-500', icon: <BookOpen size={24} /> },
    { id: 4, title: 'Expert', desc: 'Active/Passive, Roots, Pronoun-Agreement', locked: false, color: 'from-purple-400 to-indigo-500', icon: <Award size={24} /> },
    { id: 5, title: 'Genius', desc: 'SAT, Fallacies, Syntax, Rhetoric', locked: false, color: 'from-indigo-400 to-violet-500', icon: <Trophy size={24} /> }
  ];

  // Comprehensive Study Lesson Guides mapped exactly to the IXL curriculum
  const lessonsData = {
    1: {
      title: "Level 1: Early Literacy Lesson",
      subtitle: "Mastering Phonetics, Visual Spelling, & Plurals",
      theme: "from-emerald-400 to-teal-500",
      sections: [
        {
          heading: "1. Phoneme & Sound Matching",
          body: "Spelling starts with hearing! To identify words correctly, practice matching the starting sounds of letters. For example, the starting sound of CAT (the 'C' sound) matches words like CAR and COAT, but not DOG or FISH."
        },
        {
          heading: "2. Visual Word Blending",
          body: "Blending is when you connect letter sounds together to spell a full word. When spelling a word for a visual object (like an APPLE 🍎), focus on blending each sound: A-P-P-L-E."
        },
        {
          heading: "3. Formulating Noun Plurals",
          body: "To talk about more than one item, we make nouns plural:\n• Standard Rule: Simply add an '-s' to the end of the word (e.g. dog → dogs, cat → cats).\n• Special Ending Rule: If a word ends in -s, -x, -ch, -sh, or -z, you must add '-es' instead (e.g. box → boxes, bus → buses, glass → glasses)."
        }
      ]
    },
    2: {
      title: "Level 2: Core Mechanics Lesson",
      subtitle: "Capitalization, Sentence Punctuation, & Tenses",
      theme: "from-amber-400 to-orange-500",
      sections: [
        {
          heading: "1. Sentence Punctuation",
          body: "Every complete thought needs a proper punctuation mark at the end:\n• Period (.): Used for statements and facts (e.g., 'The library is open.')\n• Question Mark (?): Used when asking for information (e.g., 'Are you coming?')\n• Exclamation Point (!): Used to express strong excitement or surprise (e.g., 'What an amazing game!')"
        },
        {
          heading: "2. Rules of Capitalization",
          body: "Always capitalize the FIRST word of a sentence. You must also capitalize proper nouns, which include names of specific people, countries, and languages (e.g., 'we love italian food' → 'We love Italian food')."
        },
        {
          heading: "3. Verb Tense Agreement",
          body: "Verbs describe actions and must agree with the time they occurred:\n• Past Tense: Completed actions (e.g., 'Yesterday, she wrote a story.')\n• Present Tense: Current actions (e.g., 'He is playing soccer.')\n• Future Tense: Expected actions (e.g., 'Tomorrow, we will go to school.')"
        },
        {
          heading: "4. Building Contractions",
          body: "A contraction is a shortened form of two words combined with an apostrophe:\n• do + not = don't\n• they + are = they're\n• should + not = shouldn't"
        }
      ]
    },
    3: {
      title: "Level 3: Intermediate Grammar Lesson",
      subtitle: "Mastering Homophones, Conjunctions, & Affixes",
      theme: "from-rose-400 to-pink-500",
      sections: [
        {
          heading: "1. Tricky Homophones",
          body: "Homophones sound identical but have completely different spellings and meanings:\n• There: Refers to a location (e.g., 'Put the books over there.')\n• Their: Shows possession/ownership (e.g., 'That is their dog.')\n• They're: A contraction of 'they are' (e.g., 'They're coming over.')\n• Our (belonging to us) vs. Hour (60 minutes of time)."
        },
        {
          heading: "2. Sentence Conjunctions",
          body: "Conjunctions connect independent thoughts and direct sentence flow:\n• But: Introduces a contrast (e.g., 'I wanted to swim, but it rained.')\n• So: Introduces a consequence/result (e.g., 'She was tired, so she went to sleep.')\n• Because: Explains a cause or reason (e.g., 'We stayed inside because of the storm.')\n• Or: Presents choices (e.g., 'You can study English or you can practice math.')"
        },
        {
          heading: "3. Prefix & Suffix Analysis (Affixes)",
          body: "Affixes attach to root words to alter their meaning:\n• Prefix 'un-' = Not (e.g., unhappy = not happy)\n• Prefix 're-' = Again (e.g., rewrite = write again)\n• Prefix 'pre-' = Before (e.g., preview = view before)\n• Suffix '-less' = Without (e.g., careless = without care)\n• Suffix '-ful' = Full of (e.g., helpful = full of help)"
        }
      ]
    },
    4: {
      title: "Level 4: Expert Syntax Lesson",
      subtitle: "Active/Passive Voice, Etymology, & Pronouns",
      theme: "from-purple-400 to-indigo-500",
      sections: [
        {
          heading: "1. Active vs. Passive Voice",
          body: "• Active Voice: The subject performs the action directly. It is strong, concise, and clear (e.g., 'The programmer solved the bug.')\n• Passive Voice: The subject receives the action. It is often wordy and slower (e.g., 'The bug was solved by the programmer.')"
        },
        {
          heading: "2. Greek & Latin Roots (Etymology)",
          body: "Over 60% of English words derive from Greek or Latin. Study these roots:\n• tele- (Greek) = distant / far off (e.g., telescope, telephone)\n• scrib/script (Latin) = to write (e.g., manuscript, scribble)\n• bio- (Greek) = life (e.g., biology, biography)\n• aud- (Latin) = to hear / listen (e.g., auditory, auditorium)\n• port- (Latin) = to carry (e.g., portable, import)"
        },
        {
          heading: "3. Pronoun-Antecedent Agreement",
          body: "Pronouns must agree perfectly with the nouns they replace:\n• Rule 1: Singular nouns like 'each', 'either', and 'neither' require singular pronouns (e.g., 'Each student must bring their own slip.')\n• Rule 2: Collective singular nouns (like 'jury' or 'class') act as a single unit and take singular pronouns (e.g., 'The jury reached its final decision.')"
        }
      ]
    },
    5: {
      title: "Level 5: Genius Reading & Syntax Lesson",
      subtitle: "SAT Comprehension, Fallacies, Grammar, & Rhetoric",
      theme: "from-indigo-400 to-violet-500",
      sections: [
        {
          heading: "1. SAT Reading Comprehension Passages",
          body: "SAT reading tests your structural inference. When reading:\n• Identify Tone: Look for loaded adjectives (e.g., 'ballooning deficits' denotes a Skeptical tone).\n• Locate Objective: Summarize the primary scientific or analytical thesis on the first read."
        },
        {
          heading: "2. Spotting Logical Fallacies",
          body: "Logical fallacies are structural errors in argumentation:\n• Slippery Slope: Falsely claiming a minor event triggers catastrophic consequences (e.g., 'Seat choice leads to curriculum collapse.')\n• Strawman: Misrepresenting or exaggerating an opponent's argument to make it easier to attack.\n• Appeal to Authority: Relying on celebrity or status instead of logical evidence."
        },
        {
          heading: "3. Elite Grammar & Subjunctives",
          body: "• Subjunctive Mood: Used for hypothetical or counter-factual conditions. Always use 'were' (e.g., 'If I were you...' instead of 'If I was you.')\n• Dangling Modifiers: Ensure descriptive intro phrases modify the correct noun directly after the comma."
        },
        {
          heading: "4. Rhetorical & Literary Devices",
          body: "• Simile: Explicit comparison using 'like' or 'as' (e.g., 'as still as a stone')\n• Metaphor: Direct comparison stating one is another (e.g., 'Time is a thief')\n• Personification: Giving human acts to objects (e.g., 'The wind whispered')\n• Hyperbole: Exaggeration for effect (e.g., 'A million emails to read')\n• Alliteration: Repeated starting sounds (e.g., 'Clever cats climbed')"
        }
      ]
    }
  };

  const handleLevelSelect = (id) => {
    setLevel(id);
    navigate('/game');
  };

  return (
    <div className="flex flex-col items-center min-h-screen px-4 py-8 relative bg-slate-50 overflow-x-hidden font-sans">
      
      {/* Top Header */}
      <div className="w-full max-w-6xl flex justify-between items-center mb-8 z-10">
        <button 
          onClick={() => navigate('/')} 
          className="p-3 bg-white hover:bg-slate-100 rounded-full shadow transition-all"
          aria-label="Back"
        >
          <ArrowLeft size={24} className="text-gray-700" />
        </button>
        <h2 className="text-3xl md:text-5xl font-black text-gray-800 tracking-tight">Level Center</h2>
        <div className="w-12" /> {/* Spacer */}
      </div>

      {/* Play vs Study Arena Tabs */}
      <div className="flex bg-slate-200/60 backdrop-blur p-1 rounded-full mb-10 w-full max-w-md shadow-inner border border-slate-200 z-10">
        <button
          onClick={() => setActiveTab('play')}
          className={`flex-1 py-3 px-6 font-extrabold text-sm rounded-full transition-all flex items-center justify-center gap-2 ${
            activeTab === 'play' 
              ? 'bg-white text-blue-600 shadow-md scale-[1.02]' 
              : 'text-gray-500 hover:text-gray-800'
          }`}
        >
          <Play size={16} /> Practice Arena
        </button>
        <button
          onClick={() => setActiveTab('study')}
          className={`flex-1 py-3 px-6 font-extrabold text-sm rounded-full transition-all flex items-center justify-center gap-2 ${
            activeTab === 'study' 
              ? 'bg-white text-purple-600 shadow-md scale-[1.02]' 
              : 'text-gray-500 hover:text-gray-800'
          }`}
        >
          <BookOpen size={16} /> Study Guides
        </button>
      </div>

      {/* Grid of Levels */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 w-full max-w-7xl px-4 z-10 mb-16">
        {levels.map((lvl) => {
          const actionText = activeTab === 'play' ? 'Start Practice 🚀' : 'Study Lesson 📖';
          const themeGradient = activeTab === 'play' ? lvl.color : 'from-indigo-600 to-purple-600';

          return (
            <div
              key={lvl.id}
              onClick={() => {
                if (activeTab === 'play') {
                  handleLevelSelect(lvl.id);
                } else {
                  setSelectedLesson(lvl.id);
                }
              }}
              className={`relative p-6 rounded-3xl shadow-xl flex flex-col justify-between cursor-pointer border border-transparent hover:border-white/20 transition-all duration-300 min-h-[300px] text-white hover:shadow-2xl bg-gradient-to-br ${lvl.color}`}
              style={{ transformOrigin: 'center' }}
            >
              <div>
                <span className="text-4xl bg-white/10 p-2.5 rounded-2xl block w-fit mb-6 select-none">
                  {lvl.icon}
                </span>
                
                <h3 className="text-2xl font-black mb-1">Level {lvl.id}</h3>
                <p className="text-sm font-bold opacity-90 uppercase tracking-widest mb-3">{lvl.title}</p>
                <p className="text-xs opacity-80 leading-relaxed font-medium">{lvl.desc}</p>
              </div>

              {/* Action Indicator */}
              <div className="mt-8 pt-4 border-t border-white/15">
                <span className="text-sm font-extrabold bg-white/15 backdrop-blur px-4 py-2.5 rounded-xl block text-center shadow-inner hover:bg-white/25 transition-all">
                  {actionText}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* LESSON STUDY DIALOG OVERLAY */}
      {selectedLesson && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
            
            {/* Header */}
            <div className={`p-6 md:p-8 bg-gradient-to-r ${lessonsData[selectedLesson].theme} text-white relative`}>
              <button 
                onClick={() => setSelectedLesson(null)} 
                className="absolute top-4 right-4 p-2 bg-black/10 hover:bg-black/20 rounded-full transition"
                aria-label="Close lesson"
              >
                <X size={20} />
              </button>
              <div className="flex items-center gap-2 mb-2">
                <Award size={18} />
                <span className="text-xs font-black uppercase tracking-widest opacity-90">Official IXL Lesson Guide</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-black tracking-tight">{lessonsData[selectedLesson].title}</h3>
              <p className="text-sm opacity-90 font-medium mt-1">{lessonsData[selectedLesson].subtitle}</p>
            </div>

            {/* Scrollable Lesson Body */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
              {lessonsData[selectedLesson].sections.map((sect, i) => (
                <div key={i} className="bg-slate-50 p-5 rounded-2xl border border-slate-100 shadow-sm">
                  <h4 className="text-base font-black text-slate-800 mb-3 flex items-center gap-1.5">
                    <Sparkles size={16} className="text-blue-500" />
                    {sect.heading}
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line font-medium">
                    {sect.body}
                  </p>
                </div>
              ))}
            </div>

            {/* Bottom Actions */}
            <div className="p-6 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row gap-4 justify-between items-center">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                <Star size={12} /> Ready to test your skills?
              </span>
              <div className="flex gap-3 w-full sm:w-auto">
                <button
                  onClick={() => setSelectedLesson(null)}
                  className="flex-1 sm:flex-initial px-6 py-3.5 bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-sm font-extrabold rounded-2xl transition"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    const lId = selectedLesson;
                    setSelectedLesson(null);
                    handleLevelSelect(lId);
                  }}
                  className={`flex-1 sm:flex-initial px-8 py-3.5 bg-gradient-to-r ${lessonsData[selectedLesson].theme} text-white text-sm font-black rounded-2xl shadow-md hover:shadow-lg transition-all`}
                >
                  Start Practice Quiz 🚀
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
