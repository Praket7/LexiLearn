import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { lessonsChapters } from '../utils/lessonsData';
import StudentAvatar from '../components/StudentAvatar';
import { 
  BookOpen, 
  Users, 
  Award, 
  Sparkles, 
  Star, 
  Shield, 
  ArrowRight, 
  ChevronRight, 
  Play, 
  User, 
  Compass, 
  HelpCircle,
  Activity,
  Layers,
  GraduationCap,
  Radio,
  Flame,
  Brain,
  Trophy
} from 'lucide-react';

export function LexiFace({ size = "md" }) {
  return (
    <div className={`relative flex items-center justify-center rounded-2xl bg-slate-950 border border-purple-500/35 shadow-inner overflow-hidden shrink-0 select-none ${size === 'lg' ? 'w-16 h-16' : 'w-12 h-12'}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.2),transparent_70%)] animate-pulse" />
      <svg viewBox="0 0 100 100" className="w-[85%] h-[85%] relative z-10">
        {/* Antenna */}
        <line x1="50" y1="20" x2="50" y2="5" stroke="#a855f7" strokeWidth="4" strokeLinecap="round" />
        <circle cx="50" cy="5" r="5" fill="#f472b6" />
        {/* Head */}
        <rect x="15" y="20" width="70" height="60" rx="15" fill="#1e1b4b" stroke="#a855f7" strokeWidth="4" />
        {/* Eyes */}
        <circle cx="35" cy="45" r="8" fill="#22d3ee" className="animate-pulse" />
        <circle cx="35" cy="45" r="3" fill="#ffffff" />
        <circle cx="65" cy="45" r="8" fill="#22d3ee" className="animate-pulse" />
        <circle cx="65" cy="45" r="3" fill="#ffffff" />
        {/* Glowing mouth display */}
        <rect x="35" y="62" width="30" height="8" rx="4" fill="#a855f7" />
        <line x1="38" y1="66" x2="62" y2="66" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const { currentUser, userData, setLevel, logout, saveGameScore, addXp, updateConceptMastery, getLeaderboard } = useGame();
  
  // Navigation Tabs: 'home' | 'dashboard' | 'multiplayer' | 'learn' | 'shop' | 'team'
  const [activeTab, setActiveTab] = useState('home');
  const [learnSubTab, setLearnSubTab] = useState('practice'); // 'practice' | 'study'
  const [lexiDialogIndex, setLexiDialogIndex] = useState(0);
  
  // Study Guide Lesson details
  const [selectedChapter, setSelectedChapter] = useState(1);
  const [selectedLesson, setSelectedLesson] = useState(null);

  // Micro-Quiz States
  const [showMicroQuiz, setShowMicroQuiz] = useState(false);
  const [quizAnsweredState, setQuizAnsweredState] = useState(null); // 'correct' | 'incorrect' | null
  const [quizSelectedOption, setQuizSelectedOption] = useState(null);

  // Shop States
  const [shopMessage, setShopMessage] = useState(null);

  const handleSelectLesson = (les) => {
    setSelectedLesson(les);
    setShowMicroQuiz(false);
    setQuizAnsweredState(null);
    setQuizSelectedOption(null);
  };

  // Floating star particles array
  const starParticles = [...Array(20)];

  const handleStartPractice = (lvlId) => {
    setLevel(lvlId);
    navigate('/game');
  };

  // Rank calculator helper
  const getRank = (pts) => {
    if (pts < 150) return "Novice Word-Finder";
    if (pts < 500) return "Word Warrior";
    if (pts < 1500) return "Spelling Master";
    return "Grand Lexicographer";
  };

  // Helper to get persistent global leaderboard of all registered users
  const getGlobalLeaderboard = () => {
    const usersMap = JSON.parse(localStorage.getItem('lexilearn_users')) || {};
    return Object.values(usersMap)
      .filter(u => u.totalPoints >= 0)
      .sort((a, b) => b.totalPoints - a.totalPoints)
      .slice(0, 5);
  };

  // Dynamic feedback from Lexi
  const getLexiFeedback = () => {
    if (!userData) return "Welcome to LexiLearn! Let's start with basic CVC words or a quick study guide to earn some XP!";
    
    // Check masteries
    const masteries = userData.conceptMastery || {};
    const lowConcepts = Object.entries(masteries)
      .filter(([_, data]) => data.score < 60)
      .map(([name]) => name);
    
    if (lowConcepts.length > 0) {
      const termMap = {
        commaUsage: "Comma Usage",
        clauses: "Clauses & Structure",
        pronouns: "Pronouns Agreement",
        verbTense: "Verb Tense",
        parallelism: "Parallel Structure"
      };
      const recommended = termMap[lowConcepts[0]] || "Grammar Concepts";
      return `I analyzed your grammar stats: your mastery on ${recommended} needs some polish! Let's do a practice session or review a Study Guide.`;
    }

    const highConcepts = Object.entries(masteries)
      .filter(([_, data]) => data.score >= 80)
      .map(([name]) => name);

    if (highConcepts.length > 0) {
      return "Outstanding work! You're absolutely crushing your clauses and parallelism goals today! Keep up the practice streak!";
    }

    return "You're doing fantastic! You have a solid grasp on spelling and basic vocabulary. Let's unlock Expert level questions next!";
  };

  const lexiDialogs = [
    `Welcome back, ${userData?.username || "Scholar"}! Ready to level up your literacy? You can complete study guides or jump into competitive arenas!`,
    `Did you know? Our Grammar Lab features visual sentence diagrammers and real-time color syntax highlights! Give it a spin.`,
    getLexiFeedback(),
    `Here is a tip: correct answers in the practice arena award you +10 XP. In Multiplayer, double powerups give you double points or double loss!`
  ];

  return (
    <div className="relative min-h-screen bg-[#03030c] text-slate-100 flex flex-col font-sans overflow-x-hidden">
      
      {/* BACKGROUND PARTICLES ENGINE (Drifting ambient starfield) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900/10 rounded-full blur-[120px]" />
        
        {starParticles.map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              opacity: [0.1, 0.6, 0.1],
              scale: [0.8, 1.2, 0.8],
              y: ["0px", `${(i % 2 === 0 ? 10 : -10)}px`, "0px"]
            }}
            transition={{ 
              repeat: Infinity, 
              duration: 3 + (i % 4),
              ease: "easeInOut"
            }}
            className="absolute w-1 h-1 bg-white rounded-full shadow-[0_0_6px_#ffffff]"
            style={{
              top: `${(i * 17) % 95}%`,
              left: `${(i * 23) % 95}%`,
            }}
          />
        ))}
      </div>

      {/* TOP HEADER & NAVBAR */}
      <header className="sticky top-0 z-50 flex flex-col lg:flex-row items-center justify-between p-6 gap-6 max-w-7xl mx-auto w-full border-b border-white/5 bg-[#03030c]/80 backdrop-blur-2xl shadow-xl shadow-black/20">
        <div 
          onClick={() => { setActiveTab('home'); setSelectedLesson(null); }}
          className="flex items-center gap-3 cursor-pointer select-none group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-pink-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-pink-500/20 group-hover:scale-105 transition-all">
            <GraduationCap size={24} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-black tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-slate-50 via-slate-100 to-slate-200">
              LexiLearn
            </h1>
            <p className="text-xs md:text-xs uppercase font-bold tracking-widest text-pink-500">
              Future of Literacy
            </p>
          </div>
        </div>

        {/* TABS NAVIGATION */}
        <nav className="flex items-center gap-1 bg-white/5 border border-white/5 p-1 rounded-2xl backdrop-blur-md flex-wrap w-full lg:w-auto justify-center">
          {[
            { id: 'home', label: 'Home' },
            { id: 'dashboard', label: 'Dashboard' },
            { id: 'multiplayer', label: 'Multiplayer' },
            { id: 'learn', label: 'Learn' },
            { id: 'lab', label: 'Grammar Lab' },
            { id: 'shop', label: 'Point Shop' },
            { id: 'team', label: 'Creators' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                if (tab.id === 'lab') {
                  navigate('/grammar-lab');
                } else {
                  setActiveTab(tab.id);
                  setSelectedLesson(null);
                }
              }}
              className={`px-3 md:px-4 py-2 text-xs md:text-xs font-black uppercase tracking-wider rounded-xl transition-all whitespace-nowrap flex-1 text-center ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-pink-500 to-indigo-600 text-white shadow-md shadow-pink-500/10'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* AUTH BUTTON */}
        <div className="flex gap-3">
          {currentUser ? (
            <button
              onClick={() => navigate('/profile')}
              className="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-xl border border-white/10 transition text-xs font-black uppercase tracking-wider"
            >
              <StudentAvatar avatar={userData?.avatar || 'LX'} size="sm" />
              <span>{userData?.username}</span>
            </button>
          ) : (
            <button
              onClick={() => navigate('/profile')}
              className="flex items-center gap-2 bg-gradient-to-r from-pink-500 to-indigo-600 hover:from-pink-600 hover:to-indigo-700 px-5 py-2 rounded-xl text-xs font-black uppercase tracking-wider text-white shadow shadow-pink-500/10"
            >
              <User size={14} /> Student Login
            </button>
          )}
        </div>
      </header>

      {/* MAIN VIEW AREA */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-8 md:py-12 z-10 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: HOME PANEL (AESTHETIC RESTORED ORIGINAL LANDING) */}
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
            >
              {/* Left Column: Academic Briefing */}
              <div className="lg:col-span-7 space-y-8">
                
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-xs font-extrabold uppercase tracking-widest text-pink-500">
                    <Sparkles size={12} /> Visual Learning Environment
                  </div>
                  <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-none text-glow-pink">
                    The Future of <br className="hidden md:inline" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500">
                      Literacy Training.
                    </span>
                  </h2>
                  <p className="text-slate-400 text-sm md:text-base leading-relaxed font-medium">
                    Harnessing cognitive visual pathways and progressive grammar tracks to scaffold core verbal mastery, helping students transition seamlessly from introductory sound blending to elite SAT-level performance.
                  </p>
                </div>

                {/* About Cards Matrix */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-white/5 border border-white/5 p-5 rounded-2xl">
                    <h3 className="text-sm font-black text-pink-500 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                      <Compass size={14} /> Why called LexiLearn?
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed font-medium">
                      Derived from the ancient Greek word <span className="text-slate-200 font-bold">"Lexis"</span> (meaning speech, word, or dictation) combined with <span className="text-slate-200 font-bold">"Learn"</span>, forming a synthesis dedicated to absolute verbal precision.
                    </p>
                  </div>

                  <div className="bg-white/5 border border-white/5 p-5 rounded-2xl">
                    <h3 className="text-sm font-black text-indigo-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                      <Shield size={14} /> Why We Made It?
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed font-medium">
                      Created as a comprehensive digital syllabus to address the structural learning divide, giving students a beautiful, free, gamified grammar sandbox.
                    </p>
                  </div>

                  <div className="bg-white/5 border border-white/5 p-5 rounded-2xl sm:col-span-2">
                    <h3 className="text-sm font-black text-purple-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                      <GraduationCap size={14} /> Who is it tailored for?
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed font-medium">
                      Dynamically structured for all skill brackets: Level 1 teaches CVC phonics and plurals for elementary students, while Level 5 tests high school graduates on subjunctive syntax, dangling modifiers, and complex logical fallacies.
                    </p>
                  </div>
                </div>

                {/* Buttons Group */}
                <div className="flex flex-wrap gap-4">
                  <button
                    onClick={() => setActiveTab('dashboard')}
                    className="px-8 py-4 bg-gradient-to-r from-pink-500 to-indigo-600 hover:from-pink-600 hover:to-indigo-700 text-white font-black text-sm rounded-xl flex items-center gap-2 shadow-lg shadow-pink-500/10 transition-all active:scale-95 animate-pulse"
                  >
                    Go to Student Dashboard <ArrowRight size={14} />
                  </button>
                  <button
                    onClick={() => setActiveTab('study')}
                    className="px-8 py-4 bg-white/5 hover:bg-white/10 text-slate-200 font-black text-sm rounded-xl border border-white/10 flex items-center gap-2 transition-all"
                  >
                    <BookOpen size={16} /> Browse Lessons (50)
                  </button>
                </div>

                {/* Bottom Stat Cards (Interactive Metrics) */}
                <div className="grid grid-cols-3 gap-3 border-t border-white/5 pt-6">
                  <div className="bg-[#0b0a1d]/60 border border-purple-500/15 p-4 rounded-xl text-center">
                    <h4 className="text-2xl font-black text-pink-500">50</h4>
                    <p className="text-xs uppercase font-bold tracking-wider text-slate-500">Syllabus Lessons</p>
                  </div>
                  <div className="bg-[#0b0a1d]/60 border border-purple-500/15 p-4 rounded-xl text-center">
                    <h4 className="text-2xl font-black text-purple-500">100k+</h4>
                    <p className="text-xs uppercase font-bold tracking-wider text-slate-500">Permutations</p>
                  </div>
                  <div className="bg-[#0b0a1d]/60 border border-purple-500/15 p-4 rounded-xl text-center">
                    <h4 className="text-2xl font-black text-indigo-500">Tug-of-War</h4>
                    <p className="text-xs uppercase font-bold tracking-wider text-slate-500">PvP Multiplayer</p>
                  </div>
                </div>

              </div>

              {/* Right Column: Persistent Global Leaderboard */}
              <div className="lg:col-span-5 space-y-6 lg:pl-6">
                <div className="bg-white/5 border border-white/5 p-6 rounded-3xl backdrop-blur-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-pink-500/5 rounded-full blur-2xl" />
                  
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-base font-black text-slate-200 uppercase tracking-widest flex items-center gap-2">
                      <Award size={18} className="text-pink-500" /> Global Honor Roll
                    </h3>
                    <span className="text-xs font-black uppercase text-pink-500 tracking-wider">Top Students</span>
                  </div>

                  <div className="space-y-4">
                    {getGlobalLeaderboard().length > 0 ? (
                      getGlobalLeaderboard().map((user) => (
                        <div 
                          key={user.username} 
                          className={`flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 ${
                            currentUser === user.username.toLowerCase()
                              ? 'border-pink-500/30 bg-pink-500/10 shadow-md shadow-pink-500/5'
                              : 'border-white/5 bg-white/5 hover:border-white/10'
                          }`}
                        >
                          <div className="flex items-center gap-4">
                            <StudentAvatar avatar={user.avatar || 'LX'} size="md" />
                            <div>
                              <h4 className="text-sm font-black text-slate-100">{user.username}</h4>
                              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{getRank(user.totalPoints)}</p>
                            </div>
                          </div>
                          <span className="text-sm font-extrabold text-pink-500 font-mono">{user.totalPoints} pts</span>
                        </div>
                      ))
                    ) : (
                      <div className="py-8 px-4 text-center space-y-2 border border-dashed border-white/5 rounded-2xl bg-black/20">
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">No active scores recorded</p>
                        <p className="text-[11px] text-slate-400 font-medium leading-relaxed">
                          Complete quizzes or win online duels to secure your place in the honor roll! 🏆
                        </p>
                      </div>
                    )}

                    {/* Active User Card */}
                    <div className="border-t border-white/5 pt-4 mt-4">
                      {currentUser ? (
                        <div className="bg-gradient-to-r from-pink-500/10 to-indigo-600/10 border border-pink-500/10 p-4 rounded-2xl flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <StudentAvatar avatar={userData?.avatar || 'LX'} size="sm" />
                            <div>
                              <h4 className="text-xs font-black text-slate-100">{userData?.username} (You)</h4>
                              <p className="text-xs font-bold text-pink-500/80 uppercase tracking-wider">{getRank(userData?.totalPoints)}</p>
                            </div>
                          </div>
                          <button
                            onClick={() => navigate('/profile')}
                            className="p-2 bg-white/5 hover:bg-white/10 rounded-xl transition text-xs font-black uppercase text-slate-300 border border-white/5"
                          >
                            My Stats
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => navigate('/profile')}
                          className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/5 rounded-2xl text-xs font-black uppercase tracking-widest text-slate-400 text-center transition-all"
                        >
                          Login to claim high scores!
                        </button>
                      )}
                    </div>

                  </div>

                </div>
              </div>

            </motion.div>
          )}

          {/* TAB 1.5: STUDENT DASHBOARD PANEL (MASCOT, STATS, MASTERY, BADGES) */}
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
            >
              {/* Left Column: Mascot & Daily Progress */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* 1. LEXI THE Mascot GUIDE CHARACTER CARD */}
                <motion.div 
                  onClick={() => setLexiDialogIndex((lexiDialogIndex + 1) % lexiDialogs.length)}
                  whileHover={{ scale: 1.01 }}
                  className="bg-gradient-to-r from-purple-900/25 to-indigo-950/25 border border-purple-500/20 p-6 rounded-3xl backdrop-blur-xl relative overflow-hidden shadow-2xl flex gap-4 items-center cursor-pointer group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-transparent pointer-events-none" />
                  
                  {/* Replaced robot emoji with custom visual animated robot face! */}
                  <LexiFace size="lg" />

                  {/* Speech bubble dialog */}
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-1.5 text-xs uppercase font-black tracking-widest text-purple-400">
                      <span>AI Mascot Guide</span> • <span>Click to cycle tips</span>
                    </div>
                    <p className="text-sm font-semibold text-slate-200 leading-relaxed italic">
                      "{lexiDialogs[lexiDialogIndex]}"
                    </p>
                  </div>
                </motion.div>

                {/* 2. DAILY GOAL PROGRESS & STREAK BAR */}
                <div className="bg-white/5 border border-white/5 p-6 rounded-3xl backdrop-blur-xl space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="space-y-0.5">
                      <h3 className="text-sm font-black text-slate-200 uppercase tracking-widest">Daily XP Goal</h3>
                      <p className="text-xs text-slate-400 font-medium">Earn 50 XP today to hit your targeted review metrics</p>
                    </div>
                    <div className="flex items-center gap-1 bg-pink-500/10 border border-pink-500/20 px-3 py-1 rounded-full text-xs font-black text-pink-500">
                      <Flame size={12} className="animate-pulse" /> {userData?.loginStreak || 1} Day Streak
                    </div>
                  </div>

                  {/* Progress bar with smooth ease */}
                  <div className="space-y-2">
                    <div className="w-full h-3 bg-black/40 rounded-full overflow-hidden border border-white/5 shadow-inner">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(100, ((userData?.dailyXpEarned || 0) / 50) * 100)}%` }}
                        transition={{ type: "spring", stiffness: 60, damping: 15 }}
                        className="h-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 shadow-md shadow-pink-500/20"
                      />
                    </div>
                    <div className="flex justify-between items-center text-xs font-bold text-slate-400 uppercase tracking-widest">
                      <span>Progress</span>
                      <span className="text-pink-500 font-extrabold">{userData?.dailyXpEarned || 0} / 50 XP</span>
                    </div>
                  </div>
                </div>

                {/* 3. CORE EXPLAIN MODES CARDS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Enter grammar lab */}
                  <div 
                    onClick={() => navigate('/grammar-lab')}
                    className="bg-gradient-to-br from-indigo-500/5 to-purple-600/5 border border-purple-500/10 hover:border-purple-500/35 p-5 rounded-2xl cursor-pointer transition-all hover:scale-[1.01] flex flex-col justify-between min-h-[140px] group"
                  >
                    <div>
                      <span className="text-2xl bg-black/40 p-2 rounded-xl border border-white/5 inline-flex items-center justify-center text-purple-500"><Layers size={20} /></span>
                      <h4 className="text-sm font-black text-slate-200 mt-3 uppercase tracking-wide">Grammar Laboratory</h4>
                      <p className="text-xs text-slate-400 leading-relaxed mt-1 font-medium">
                        Visual sentence diagramming tasks, interactive syntax highlighters, and structural text-editor compilers.
                      </p>
                    </div>
                    <span className="text-xs font-black uppercase text-purple-400 tracking-wider mt-3 flex items-center gap-1 group-hover:text-purple-300">
                      Open Sandbox <ArrowRight size={12} />
                    </span>
                  </div>

                  {/* Competitive multiplayer */}
                  <div 
                    onClick={() => setActiveTab('multiplayer')}
                    className="bg-gradient-to-br from-pink-500/5 to-rose-600/5 border border-pink-500/10 hover:border-pink-500/35 p-5 rounded-2xl cursor-pointer transition-all hover:scale-[1.01] flex flex-col justify-between min-h-[140px] group"
                  >
                    <div>
                      <span className="text-2xl bg-black/40 p-2 rounded-xl border border-white/5 inline-flex items-center justify-center text-pink-500"><Activity size={20} /></span>
                      <h4 className="text-sm font-black text-slate-200 mt-3 uppercase tracking-wide">Multiplayer Arena</h4>
                      <p className="text-xs text-slate-400 leading-relaxed mt-1 font-medium">
                        Alternating turn duels with live ELO matchmaking, real-time power-ups, and anti-frustration streaks.
                      </p>
                    </div>
                    <span className="text-xs font-black uppercase text-pink-400 tracking-wider mt-3 flex items-center gap-1 group-hover:text-pink-300">
                      View Arenas <ArrowRight size={12} />
                    </span>
                  </div>

                </div>

                {/* Buttons Group */}
                <div className="flex flex-wrap gap-4 pt-2">
                  <button
                    onClick={() => setActiveTab('practice')}
                    className="px-8 py-4 bg-gradient-to-r from-pink-500 to-indigo-600 hover:from-pink-600 hover:to-indigo-700 text-white font-black text-sm rounded-xl flex items-center gap-2 shadow-lg shadow-pink-500/10 transition-all active:scale-95"
                  >
                    <Play size={16} fill="white" /> Launch Practice
                  </button>
                  <button
                    onClick={() => setActiveTab('study')}
                    className="px-8 py-4 bg-white/5 hover:bg-white/10 text-slate-200 font-black text-sm rounded-xl border border-white/10 flex items-center gap-2 transition-all"
                  >
                    <BookOpen size={16} /> Course Chapters
                  </button>
                </div>

              </div>

              {/* Right Column: Student Insights & Badges Shelf */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* 1. ADAPTIVE LEARNING INSIGHTS DASHBOARD */}
                <div className="bg-white/5 border border-white/5 p-6 rounded-3xl backdrop-blur-xl space-y-4">
                  <h3 className="text-sm font-black text-slate-200 uppercase tracking-widest flex items-center gap-2">
                    <Brain size={16} className="text-indigo-400 animate-pulse" /> Adaptive Insights
                  </h3>
                  
                  <div className="space-y-3.5">
                    {[
                      { key: 'commaUsage', label: '📘 Comma Usage' },
                      { key: 'clauses', label: '📙 Clauses & Clauses' },
                      { key: 'pronouns', label: '📗 Pronouns Agreement' },
                      { key: 'verbTense', label: '📕 Verb Tense' },
                      { key: 'parallelism', label: '🔮 Parallel Structure' }
                    ].map((concept) => {
                      const score = userData?.conceptMastery?.[concept.key]?.score ?? 0;
                      
                      // Map consistent difficulty colors:
                      // Green = basic (<50), Blue = intermediate (50-75), Purple = advanced (75-90), Red = challenge (>=90)
                      let colorClass = "bg-emerald-500 shadow-emerald-500/20";
                      let colorText = "text-emerald-400";
                      let difficultyText = "Basic";
                      
                      if (score >= 90) {
                        colorClass = "bg-rose-500 shadow-rose-500/20";
                        colorText = "text-rose-400";
                        difficultyText = "Challenge";
                      } else if (score >= 75) {
                        colorClass = "bg-purple-500 shadow-purple-500/20";
                        colorText = "text-purple-400";
                        difficultyText = "Advanced";
                      } else if (score >= 50) {
                        colorClass = "bg-blue-500 shadow-blue-500/20";
                        colorText = "text-blue-400";
                        difficultyText = "Intermediate";
                      }

                      return (
                        <div key={concept.key} className="space-y-1">
                          <div className="flex justify-between items-center text-xs font-black uppercase tracking-wider text-slate-400">
                            <span>{concept.label}</span>
                            <span className={`${colorText} font-extrabold`}>{difficultyText} • {score}% Mastery</span>
                          </div>
                          
                          <div className="w-full h-2 bg-black/40 rounded-full overflow-hidden border border-white/5">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${score}%` }}
                              className={`h-full ${colorClass} shadow-md`}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 2. PROGRESSION BADGES DRAW BAR */}
                <div className="bg-white/5 border border-white/5 p-6 rounded-3xl backdrop-blur-xl space-y-4">
                  <h3 className="text-sm font-black text-slate-200 uppercase tracking-widest flex items-center gap-2">
                    <Trophy size={16} className="text-pink-500" /> Achievement Badges
                  </h3>

                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { id: 'Comma Commander', label: 'Comma Commander', desc: '100 commas correct', icon: <Trophy size={18} /> },
                      { id: 'Clause Crusher', label: 'Clause Crusher', desc: '50 clauses correct', icon: <Award size={18} /> },
                      { id: 'Streak Master', label: 'Streak Master', desc: '7-day login streak', icon: <Flame size={18} /> },
                      { id: 'Tutor in Training', label: 'Tutor in Training', desc: '90%+ accuracy rate', icon: <Brain size={18} /> }
                    ].map((badge) => {
                      const isUnlocked = userData?.badges?.includes(badge.id);
                      
                      return (
                        <div 
                          key={badge.id}
                          className={`p-3 rounded-2xl border transition-all ${
                            isUnlocked
                              ? 'bg-gradient-to-tr from-pink-500/10 to-indigo-600/10 border-pink-500/30 text-slate-200 shadow-md'
                              : 'bg-black/30 border-white/5 text-slate-600 opacity-60'
                          }`}
                          title={badge.desc}
                        >
                          <div className="flex items-center gap-2">
                            <span className={`flex items-center justify-center text-pink-500 ${isUnlocked ? 'scale-105 animate-bounce' : 'grayscale opacity-40'}`}>{badge.icon}</span>
                            <div className="min-w-0">
                              <h5 className="text-xs font-black uppercase tracking-wider truncate leading-tight">{badge.label}</h5>
                              <p className="text-xs font-bold text-slate-500 truncate mt-0.5">{badge.desc}</p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Honor Roll Section */}
                <div className="bg-white/5 border border-white/5 p-6 rounded-3xl backdrop-blur-xl space-y-4">
                  <h3 className="text-xs font-black text-slate-200 uppercase tracking-widest flex items-center gap-2">
                    <Award size={14} className="text-pink-500" /> Honor Roll Leaderboard
                  </h3>

                  <div className="space-y-4">
                    {currentUser && userData?.totalPoints > 0 ? (
                      <div className="flex items-center justify-between p-4 rounded-2xl border border-pink-500/20 bg-pink-500/5 transition-all duration-300">
                        <div className="flex items-center gap-4">
                          <StudentAvatar avatar={userData?.avatar || 'LX'} size="md" />
                          <div>
                            <h4 className="text-sm font-black text-slate-100">{userData?.username}</h4>
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{getRank(userData?.totalPoints)}</p>
                          </div>
                        </div>
                        <span className="text-sm font-extrabold text-pink-500 font-mono">{userData?.totalPoints} pts</span>
                      </div>
                    ) : (
                      <div className="py-6 px-4 text-center space-y-2 border border-dashed border-white/5 rounded-2xl bg-black/20">
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">No active scores recorded</p>
                        <p className="text-[11px] text-slate-400 font-medium leading-relaxed">
                          Complete quizzes or win online duels to secure your place in the honor roll! 🏆
                        </p>
                      </div>
                    )}
                  </div>
                </div>

              </div>
            </motion.div>
          )}

          {/* TAB 2: MULTIPLAYER PANEL */}
          {activeTab === 'multiplayer' && (
            <motion.div
              key="multiplayer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-2xl mx-auto text-center space-y-8"
            >
              <div className="w-16 h-16 rounded-3xl bg-pink-500/10 border border-pink-500/20 mx-auto flex items-center justify-center shadow-lg shadow-pink-500/5">
                <Users size={32} className="text-pink-500" />
              </div>

              <div className="space-y-3">
                <h2 className="text-3xl md:text-5xl font-black text-glow-pink">
                  Split Screen Tug-of-War
                </h2>
                <p className="text-slate-400 text-sm md:text-base leading-relaxed font-medium">
                  Challenge your friend sitting next to you! The game divides the screen, alternating turns. Correct answers move the gauge in your direction. The first to pull the lead to 50 points wins the duel!
                </p>
              </div>

              {/* Rules Cards grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                <div className="bg-white/5 border border-white/5 p-5 rounded-2xl flex flex-col justify-center">
                  <Users size={20} className="text-pink-500" />
                  <h4 className="text-sm font-black text-slate-200 mt-2 uppercase tracking-wide">1v1 PvP</h4>
                  <p className="text-xs text-slate-400 mt-1 font-medium">Local couch play on a single screen.</p>
                </div>
                <div className="bg-white/5 border border-white/5 p-5 rounded-2xl flex flex-col justify-center">
                  <Activity size={20} className="text-pink-500" />
                  <h4 className="text-sm font-black text-slate-200 mt-2 uppercase tracking-wide">Progressive Levels</h4>
                  <p className="text-xs text-slate-400 mt-1 font-medium">Questions adapt from Level 1 up to Level 5 as the score climbs!</p>
                </div>
                <div className="bg-white/5 border border-white/5 p-5 rounded-2xl flex flex-col justify-center">
                  <Trophy size={20} className="text-pink-500" />
                  <h4 className="text-sm font-black text-slate-200 mt-2 uppercase tracking-wide">Tug-of-War</h4>
                  <p className="text-xs text-slate-400 mt-1 font-medium">No repeats, pure competitive standard questions.</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-2">
                <button
                  onClick={() => navigate('/multiplayer')}
                  className="w-full sm:w-auto px-8 py-4 bg-[#0b0a1d] hover:bg-[#0b0a1d]/85 text-slate-200 border border-white/10 hover:border-pink-500/35 font-black text-xs uppercase tracking-widest rounded-2xl transition-all flex items-center justify-center gap-2"
                >
                  ⚔️ Local Split-Screen Duel
                </button>
                <button
                  onClick={() => navigate('/online-multiplayer')}
                  className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-pink-500 to-indigo-600 hover:from-pink-600 hover:to-indigo-700 text-white font-black text-xs uppercase tracking-widest rounded-2xl shadow-xl shadow-pink-500/15 transition-all flex items-center justify-center gap-2 hover:scale-[1.02]"
                >
                  <Radio size={14} className="animate-pulse" /> Launch Online Matchmaking
                </button>
              </div>
            </motion.div>
          )}

          {/* TAB 3: UNIFIED LEARN PANEL (Practice + Study Guide with internal sub-tabs) */}
          {activeTab === 'learn' && (
            <motion.div
              key="learn"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Learn sub-tab switcher */}
              <div className="flex items-center gap-2 bg-white/5 border border-white/5 p-1.5 rounded-2xl w-full max-w-sm mx-auto">
                {['practice', 'study'].map(sub => (
                  <button
                    key={sub}
                    onClick={() => setLearnSubTab(sub)}
                    className={`flex-1 py-2.5 text-xs font-black uppercase tracking-wider rounded-xl transition-all ${
                      learnSubTab === sub
                        ? 'bg-gradient-to-r from-pink-500 to-indigo-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {sub === 'practice' ? 'Practice' : 'Study Guide'}
                  </button>
                ))}
              </div>

              {/* PRACTICE SUB-SECTION */}
              <AnimatePresence mode="wait">
              {learnSubTab === 'practice' && (
                <motion.div
                  key="practice-sub"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-8"
                >
                  <div className="text-center space-y-2">
                    <h2 className="text-3xl md:text-4xl font-black text-glow-pink">Select Practice Level</h2>
                    <p className="text-slate-400 text-sm font-medium leading-relaxed">
                      Challenge yourself with AI-generated grammar questions. No two sessions are alike.
                    </p>
                  </div>

                  {/* Difficulty color legend */}
                  <div className="flex flex-wrap justify-center gap-3">
                    {[
                      { label: 'Basic', color: 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400' },
                      { label: 'Intermediate', color: 'bg-blue-500/20 border-blue-500/40 text-blue-400' },
                      { label: 'Advanced', color: 'bg-purple-500/20 border-purple-500/40 text-purple-400' },
                      { label: 'Challenge', color: 'bg-rose-500/20 border-rose-500/40 text-rose-400' },
                    ].map(d => (
                      <span key={d.label} className={`px-3 py-1 rounded-full border text-xs font-black uppercase tracking-wider ${d.color}`}>{d.label}</span>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                    {[
                      { id: 1, title: 'Easy', label: 'Basic', desc: 'Phonetics, spelling CVC blends, and noun plurals.', icon: <Brain size={24} />, bg: 'from-emerald-500/10 to-teal-600/10 border-emerald-500/20 hover:border-emerald-500/40', accent: 'text-emerald-400' },
                      { id: 2, title: 'Medium', label: 'Intermediate', desc: 'Punctuation, contractions, and verb tenses.', icon: <Compass size={24} />, bg: 'from-blue-500/10 to-cyan-600/10 border-blue-500/20 hover:border-blue-500/40', accent: 'text-blue-400' },
                      { id: 3, title: 'Hard', label: 'Intermediate', desc: 'Homophones, conjunctions, and root affixes.', icon: <BookOpen size={24} />, bg: 'from-blue-500/10 to-indigo-600/10 border-blue-500/20 hover:border-blue-500/40', accent: 'text-blue-400' },
                      { id: 4, title: 'Expert', label: 'Advanced', desc: 'Active/passive, Greek/Latin roots, pronoun agreement.', icon: <Activity size={24} />, bg: 'from-purple-500/10 to-indigo-600/10 border-purple-500/20 hover:border-purple-500/40', accent: 'text-purple-400' },
                      { id: 5, title: 'Genius', label: 'Challenge', desc: 'SAT passages, logical fallacies, subjunctive mood.', icon: <Trophy size={24} />, bg: 'from-rose-500/10 to-pink-600/10 border-rose-500/20 hover:border-rose-500/40', accent: 'text-rose-400' }
                    ].map((lvl) => (
                      <div
                        key={lvl.id}
                        onClick={() => handleStartPractice(lvl.id)}
                        className={`relative p-6 rounded-3xl border bg-gradient-to-br ${lvl.bg} cursor-pointer transition-all duration-300 hover:scale-[1.03] flex flex-col justify-between group min-h-[260px]`}
                      >
                        <div>
                          <span className={`inline-flex items-center justify-center mb-4 bg-black/40 p-2.5 rounded-xl border border-white/5 ${lvl.accent}`}>{lvl.icon}</span>
                          <h4 className="text-lg font-black text-slate-200 leading-none">Level {lvl.id}</h4>
                          <p className={`text-xs uppercase font-bold tracking-widest ${lvl.accent} mt-1`}>{lvl.title} • {lvl.label}</p>
                          <p className="text-xs text-slate-400 leading-relaxed font-medium mt-3">{lvl.desc}</p>
                        </div>
                        <div className="mt-6 pt-3 border-t border-white/5">
                          <span className="text-xs font-black uppercase tracking-wider text-slate-400 group-hover:text-slate-200 flex items-center gap-1">
                            Start Test <ArrowRight size={10} />
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* STUDY GUIDE SUB-SECTION */}
              {learnSubTab === 'study' && (
                <motion.div
                  key="study-sub"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                >
                  {/* Left Column: Chapters Menu Selector */}
                  <div className="lg:col-span-4 space-y-4">
                    <div className="bg-white/5 border border-white/5 p-4 rounded-2xl">
                      <h3 className="text-sm font-black text-slate-300 uppercase tracking-widest flex items-center gap-2 mb-3">
                        <BookOpen size={16} /> Course Syllabus
                      </h3>
                      <p className="text-xs text-slate-400 font-medium">Select a chapter to reveal its 10 structured lesson guides (50 total):</p>
                    </div>
                    <div className="space-y-2">
                      {lessonsChapters.map((ch) => (
                        <button
                          key={ch.id}
                          onClick={() => { setSelectedChapter(ch.id); setSelectedLesson(null); }}
                          className={`w-full flex items-center justify-between p-4 rounded-2xl border text-left transition-all ${
                            selectedChapter === ch.id
                              ? 'bg-gradient-to-r from-pink-500/10 to-indigo-600/10 border-pink-500/30'
                              : 'bg-white/5 border-white/5 hover:bg-white/10'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-2xl bg-black/40 p-1.5 rounded-xl border border-white/5">{ch.icon}</span>
                            <div>
                              <h4 className="text-xs font-black text-slate-100">{ch.title}</h4>
                              <p className="text-xs font-bold text-slate-500">10 Lessons</p>
                            </div>
                          </div>
                          <ChevronRight size={14} className={selectedChapter === ch.id ? 'text-pink-500' : 'text-slate-500'} />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Lessons Index & Reader */}
                  <div className="lg:col-span-8 space-y-6">
                    <AnimatePresence mode="wait">
                      {!selectedLesson ? (
                        <motion.div
                          key="lessons-list"
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          className="bg-white/5 border border-white/5 p-6 rounded-3xl space-y-4"
                        >
                          <div className="flex justify-between items-center border-b border-white/5 pb-4">
                            <div>
                              <h3 className="text-xl font-black text-slate-200">
                                {lessonsChapters.find(c => c.id === selectedChapter).title}
                              </h3>
                              <p className="text-xs text-pink-500 font-bold uppercase tracking-wider">Expandable Lessons</p>
                            </div>
                            <span className="text-xs font-extrabold px-3 py-1 bg-white/5 border border-white/10 rounded-full">10 Lessons</span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[500px] overflow-y-auto pr-1">
                            {lessonsChapters.find(c => c.id === selectedChapter).lessons.map((les) => (
                              <div
                                key={les.id}
                                onClick={() => handleSelectLesson(les)}
                                className="bg-[#0b0a1d]/60 border border-white/5 hover:border-pink-500/30 p-4 rounded-xl cursor-pointer transition-all hover:scale-[1.02] flex flex-col justify-between min-h-[120px] group"
                              >
                                <div>
                                  <h4 className="text-xs font-black text-slate-200 group-hover:text-pink-400 transition-colors">{les.title}</h4>
                                  <p className="text-xs text-slate-400 font-medium mt-1 leading-relaxed">{les.text}</p>
                                </div>
                                <span className="text-xs font-black uppercase text-pink-500 tracking-widest mt-3 flex items-center gap-0.5">
                                  Read Lesson <ChevronRight size={10} />
                                </span>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="lesson-reader"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="bg-white/5 border border-white/5 p-6 md:p-8 rounded-3xl space-y-6"
                        >
                          <div className="border-b border-white/5 pb-5">
                            <p className="text-xs font-black uppercase tracking-widest text-pink-500 mb-1">
                              Lesson {selectedLesson.id}
                            </p>
                            <h3 className="text-2xl font-black text-slate-100 leading-tight">{selectedLesson.title}</h3>
                          </div>

                          <div className="prose prose-invert max-w-none">
                            <p className="text-sm text-slate-300 leading-loose font-medium">{selectedLesson.text}</p>
                            {selectedLesson.example && (
                              <div className="mt-4 bg-black/40 border border-white/5 p-4 rounded-xl">
                                <p className="text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Example</p>
                                <p className="text-sm text-indigo-300 font-mono">{selectedLesson.example}</p>
                              </div>
                            )}
                            {selectedLesson.rule && (
                              <div className="mt-4 bg-emerald-950/20 border border-emerald-500/20 p-4 rounded-xl">
                                <p className="text-xs font-black uppercase tracking-widest text-emerald-500 mb-1">Grammar Rule</p>
                                <p className="text-xs text-emerald-300 font-semibold leading-relaxed">{selectedLesson.rule}</p>
                              </div>
                            )}
                          </div>

                          {/* Micro-quiz section */}
                          {selectedLesson.quiz && selectedLesson.quiz.length > 0 ? (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-t border-white/5 pt-6">
                              <div className="flex items-center justify-between mb-4">
                                <h4 className="text-sm font-black text-slate-200 uppercase tracking-wider flex items-center gap-2">
                                  <Sparkles size={16} className="text-pink-500" /> Quick Check
                                </h4>
                                {!showMicroQuiz && (
                                  <button
                                    onClick={() => setShowMicroQuiz(true)}
                                    className="px-4 py-2 bg-gradient-to-r from-pink-500 to-indigo-600 text-white text-xs font-black uppercase tracking-wider rounded-xl"
                                  >
                                    Start Quiz
                                  </button>
                                )}
                              </div>
                              <AnimatePresence>
                                {showMicroQuiz && (
                                  <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    className="space-y-3"
                                  >
                                    {selectedLesson.quiz.slice(0, 1).map((q, qi) => (
                                      <div key={qi} className="bg-black/30 border border-white/5 p-5 rounded-2xl space-y-4">
                                        <p className="text-sm font-semibold text-slate-200 leading-relaxed">{q.question}</p>
                                        <div className="grid grid-cols-1 gap-2">
                                          {q.options.map((opt, oi) => {
                                            const isCorrect = opt === q.answer;
                                            const isSelected = quizSelectedOption === opt;
                                            let style = 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10';
                                            if (quizAnsweredState) {
                                              style = isCorrect ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300' : isSelected ? 'bg-rose-500/20 border-rose-500 text-rose-300' : 'bg-black/30 border-white/5 text-slate-600 opacity-40';
                                            }
                                            return (
                                              <motion.button
                                                key={oi}
                                                whileHover={quizAnsweredState ? {} : { scale: 1.01 }}
                                                animate={quizAnsweredState === 'incorrect' && isSelected ? { x: [-6, 6, -6, 6, 0] } : {}}
                                                transition={{ duration: 0.3 }}
                                                disabled={!!quizAnsweredState}
                                                onClick={() => {
                                                  setQuizSelectedOption(opt);
                                                  setQuizAnsweredState(opt === q.answer ? 'correct' : 'incorrect');
                                                }}
                                                className={`py-2.5 px-4 text-xs font-bold rounded-xl border transition-all text-left ${style}`}
                                              >
                                                {opt}
                                              </motion.button>
                                            );
                                          })}
                                        </div>
                                        {quizAnsweredState && (
                                          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`text-xs font-semibold leading-relaxed p-3 rounded-xl ${quizAnsweredState === 'correct' ? 'bg-emerald-950/30 text-emerald-300 border border-emerald-500/20' : 'bg-rose-950/30 text-rose-300 border border-rose-500/20'}`}>
                                            {q.explanation}
                                          </motion.p>
                                        )}
                                      </div>
                                    ))}
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </motion.div>
                          ) : null}

                          {/* Lesson footer */}
                          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center pt-4 border-t border-white/5">
                            <span className="text-xs font-black text-slate-500 uppercase tracking-widest">Completed reading?</span>
                            <div className="flex gap-3 w-full sm:w-auto">
                              <button
                                onClick={() => setSelectedLesson(null)}
                                className="flex-1 sm:flex-initial px-5 py-3 bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-black uppercase tracking-wider rounded-xl border border-white/5"
                              >
                                Back
                              </button>
                              <button
                                onClick={() => handleStartPractice(selectedChapter)}
                                className="flex-1 sm:flex-initial px-6 py-3 bg-gradient-to-r from-pink-500 to-indigo-600 hover:from-pink-600 hover:to-indigo-700 text-white text-xs font-black uppercase tracking-wider rounded-xl shadow-lg shadow-pink-500/10"
                              >
                                Practice This Chapter
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* TAB 4: TEAM / CREATOR PANEL */}
          {activeTab === 'team' && (

            <motion.div
              key="team"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto space-y-8"
            >
              <div className="text-center space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-xs font-extrabold uppercase tracking-widest text-pink-500 animate-pulse">
                  <Activity size={12} /> Project Lead & Sole Architect
                </div>
                <h2 className="text-3xl md:text-5xl font-black text-glow-pink">
                  Meet the Creator
                </h2>
                <p className="text-slate-400 text-sm font-medium leading-relaxed max-w-xl mx-auto">
                  LexiLearn is conceptualized, designed, and fully engineered by a single developer to bridge the critical verbal educational divide with clean code and high-end visual feedback.
                </p>
              </div>

              {/* Creator Centerpiece Dashboard */}
              <div className="bg-gradient-to-br from-pink-500/5 to-indigo-600/5 border border-white/10 p-8 rounded-3xl backdrop-blur-2xl relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="flex flex-col md:flex-row items-center gap-8">
                  {/* Avatar Icon */}
                  <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 to-indigo-600 rounded-full blur opacity-70 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                    <div className="relative w-28 h-28 rounded-full bg-slate-950 border-2 border-white/10 flex items-center justify-center text-5xl shadow-inner select-none">
                      👨‍💻
                    </div>
                  </div>

                  {/* Core details */}
                  <div className="flex-1 text-center md:text-left space-y-3">
                    <div>
                      <h3 className="text-2xl md:text-3xl font-black text-slate-100 tracking-tight">Praket Gauri</h3>
                      <p className="text-sm font-extrabold text-pink-500 uppercase tracking-widest mt-1">
                        Creator • Idea Maker • Coder • Designer
                      </p>
                    </div>
                    <p className="text-sm text-slate-300 font-medium leading-relaxed">
                      "I designed and coded LexiLearn from the ground up as a unified, gamified grammar environment. My goal was to create a beautifully responsive application that makes mastering vocabulary and advanced syntax intuitive, engaging, and fully accessible to students worldwide."
                    </p>
                  </div>
                </div>

                {/* Sub-contributions Matrix */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mt-8 border-t border-white/5 pt-8">
                  <div className="bg-black/30 border border-white/5 p-4 rounded-2xl text-center">
                    <h4 className="text-lg font-black text-pink-500">Idea Maker</h4>
                    <p className="text-xs uppercase font-bold tracking-wider text-slate-500 mt-0.5">Concept & Layouts</p>
                  </div>
                  <div className="bg-black/30 border border-white/5 p-4 rounded-2xl text-center">
                    <h4 className="text-lg font-black text-purple-500">Lead Coder</h4>
                    <p className="text-xs uppercase font-bold tracking-wider text-slate-500 mt-0.5">React & Logic Engines</p>
                  </div>
                  <div className="bg-black/30 border border-white/5 p-4 rounded-2xl text-center">
                    <h4 className="text-lg font-black text-indigo-500">UI Designer</h4>
                    <p className="text-xs uppercase font-bold tracking-wider text-slate-500 mt-0.5">Futuristic Styling</p>
                  </div>
                  <div className="bg-black/30 border border-white/5 p-4 rounded-2xl text-center">
                    <h4 className="text-lg font-black text-teal-500">50 Lessons</h4>
                    <p className="text-xs uppercase font-bold tracking-wider text-slate-500 mt-0.5">Syllabus Compiler</p>
                  </div>
                </div>
              </div>

              {/* Development Tech Stack Callout */}
              <div className="bg-[#0b0a1d]/60 border border-purple-500/15 p-6 rounded-3xl text-center space-y-2 relative overflow-hidden">
                <div className="absolute top-[-50%] left-[-20%] w-[60%] h-[200%] bg-pink-500/5 rounded-full blur-[100px] pointer-events-none" />
                <h3 className="text-xs font-black text-slate-200 uppercase tracking-widest">Architectural Pillars</h3>
                <p className="text-xs text-slate-400 max-w-2xl mx-auto leading-relaxed font-medium">
                  LexiLearn uses standard vanilla styling paradigms, Vite fast bundling, React contextual client engines, and local secure browser databases to deliver zero-latency educational response times.
                </p>
              </div>

            </motion.div>
          )}

          {/* TAB 6: PROGRESSION POINT SHOP */}
          {activeTab === 'shop' && (
            <motion.div
              key="shop"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto space-y-8"
            >
              <div className="text-center space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-xs font-extrabold uppercase tracking-widest text-pink-500 animate-pulse">
                  🛒 Store & Progression Rewards
                </div>
                <h2 className="text-3xl md:text-5xl font-black text-glow-pink">
                  Progression Point Shop
                </h2>
                <p className="text-slate-400 text-sm font-medium leading-relaxed max-w-xl mx-auto">
                  Unlock premium, high-energy futuristic profile avatars by spending your study points! Equip unlocked avatars to showcase your status in the Multiplayer Arena.
                </p>

                {currentUser ? (
                  <div className="inline-block bg-[#0b0a1d] border border-pink-500/20 px-6 py-2.5 rounded-full shadow-lg">
                    <span className="text-xs font-black uppercase text-slate-300 tracking-wider">
                      Your Total Balance: <span className="text-pink-500 font-extrabold text-sm">{userData?.totalPoints || 0} Points</span> 🪙
                    </span>
                  </div>
                ) : (
                  <div className="inline-block bg-pink-500/10 border border-pink-500/20 px-6 py-2.5 rounded-full">
                    <span className="text-xs font-black uppercase text-pink-400 tracking-wider">
                      ⚠️ Please log in or sign up to earn points and unlock avatars!
                    </span>
                  </div>
                )}
              </div>

              {/* Toast Message popup */}
              <AnimatePresence>
                {shopMessage && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className={`p-4 rounded-xl border max-w-md mx-auto text-center text-xs font-black uppercase tracking-wider ${
                      shopMessage.type === 'success'
                        ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-400 shadow-md shadow-emerald-500/5'
                        : 'bg-pink-950/20 border-pink-500/30 text-pink-400 shadow-md shadow-pink-500/5'
                    }`}
                  >
                    {shopMessage.text}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Shop Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {[
                  { avatar: 'EP', label: 'Electro-Pulse', cost: 50, desc: 'Supercharge your presence in matchmaking with rapid sparks of energy.' },
                  { avatar: 'SW', label: 'Spellshield Warden', cost: 100, desc: 'Specialize in defensive word magic. Protect your points streak in duels.' },
                  { avatar: 'AI', label: 'AI Cyber-Tutor', cost: 200, desc: 'Harness artificial intelligence to solve complex puzzles and grammar nodes.' },
                  { avatar: 'SG', label: 'Spelling Gladiator', cost: 350, desc: 'A seasoned veteran of the local split-screen and multiplayer arena battles.' },
                  { avatar: 'LS', label: 'Lexicon Sorcerer', cost: 500, desc: 'Master of runic syntax, grammar theory, and advanced spelling formations.' },
                  { avatar: 'GC', label: 'Grand Master Champion', cost: 800, desc: 'The absolute pinnacle of lexicographical status. Reserved for absolute masters.' }
                ].map((item) => {
                  const unlocked = userData?.unlockedAvatars?.includes(item.avatar) || false;
                  const active = userData?.avatar === item.avatar;
                  const canAfford = (userData?.totalPoints || 0) >= item.cost;

                  let actionBtnStyle = "";
                  let actionBtnText = "";
                  
                  if (!currentUser) {
                    actionBtnStyle = "bg-white/5 border border-white/10 text-slate-500 cursor-not-allowed";
                    actionBtnText = "Login to Buy";
                  } else if (active) {
                    actionBtnStyle = "bg-pink-500/20 border border-pink-500/40 text-pink-400 shadow-lg shadow-pink-500/5";
                    actionBtnText = "Equipped";
                  } else if (unlocked) {
                    actionBtnStyle = "bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20";
                    actionBtnText = "Equip Avatar";
                  } else if (canAfford) {
                    actionBtnStyle = "bg-gradient-to-r from-pink-500 to-indigo-600 hover:from-pink-600 hover:to-indigo-700 text-white shadow-md shadow-pink-500/10";
                    actionBtnText = `Unlock (${item.cost} pts)`;
                  } else {
                    actionBtnStyle = "bg-black/40 border border-white/5 text-slate-600 cursor-not-allowed";
                    actionBtnText = `Locked (Need ${item.cost} Pts)`;
                  }

                  return (
                    <div
                      key={item.label}
                      className="bg-gradient-to-br from-white/5 to-[#0b0a1d]/60 border border-white/10 p-6 rounded-3xl backdrop-blur-md flex flex-col justify-between items-center text-center relative overflow-hidden transition-all duration-300 hover:scale-[1.03] hover:border-pink-500/20 group"
                    >
                      <div className="absolute top-[-30%] right-[-20%] w-24 h-24 bg-pink-500/5 rounded-full blur-2xl pointer-events-none group-hover:bg-pink-500/10 transition-all duration-300" />
                      
                      <div className="mb-4 transition-transform duration-300 group-hover:scale-110">
                        <StudentAvatar avatar={item.avatar} size="lg" />
                      </div>

                      <div className="space-y-1 mb-5">
                        <h4 className="text-sm font-black text-slate-200 tracking-wide">{item.label}</h4>
                        <p className="text-xs text-slate-500 font-extrabold uppercase tracking-widest">{item.cost} Points Required</p>
                        <p className="text-[11px] text-slate-400 font-medium leading-relaxed mt-2 line-clamp-2">
                          {item.desc}
                        </p>
                      </div>

                      <button
                        disabled={!currentUser || (!unlocked && !canAfford)}
                        onClick={() => {
                          if (unlocked) {
                            updateAvatar(item.avatar);
                            setShopMessage({ type: 'success', text: `Equipped ${item.label} avatar! 👤` });
                            setTimeout(() => setShopMessage(null), 3000);
                          } else {
                            const res = purchaseAvatar(item.avatar, item.cost);
                            if (res.success) {
                              try {
                                const ctx = new (window.AudioContext || window.webkitAudioContext)();
                                const osc = ctx.createOscillator();
                                const gain = ctx.createGain();
                                osc.connect(gain);
                                gain.connect(ctx.destination);
                                osc.frequency.setValueAtTime(440, ctx.currentTime);
                                osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15);
                                gain.gain.setValueAtTime(0.12, ctx.currentTime);
                                gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
                                osc.start();
                                osc.stop(ctx.currentTime + 0.35);
                              } catch (e) {
                                console.error(e);
                              }
                              setShopMessage({ type: 'success', text: `Unlocked ${item.label}! 🎉` });
                            } else {
                              setShopMessage({ type: 'error', text: res.message });
                            }
                            setTimeout(() => setShopMessage(null), 3000);
                          }
                        }}
                        className={`w-full py-3 text-xs font-black uppercase tracking-wider rounded-xl transition-all ${actionBtnStyle}`}
                      >
                        {actionBtnText}
                      </button>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* FOOTER */}
      <footer className="relative w-full max-w-7xl mx-auto px-6 py-6 border-t border-white/5 text-center text-xs md:text-xs text-slate-500 font-bold uppercase tracking-widest z-10">
        <p>
          LexiLearn • Future of Literacy
        </p>
      </footer>

    </div>
  );
}
