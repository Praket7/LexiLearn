import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { generateQuestion } from '../utils/questionEngine';
import { ArrowLeft, Volume2, Sparkles, CheckCircle2, AlertTriangle, Play } from 'lucide-react';
import { LexiFace } from './Home';

export default function Game() {
  const navigate = useNavigate();
  const { level, score, streak, addScore, settings, addXp, updateConceptMastery, saveGameScore, currentUser } = useGame();
  const answerStartRef = useRef(Date.now());
  const [question, setQuestion] = useState(null);
  const [answeredState, setAnsweredState] = useState(null); // 'correct', 'incorrect', or null
  const [selectedOption, setSelectedOption] = useState(null);
  const [questionCount, setQuestionCount] = useState(0);
  const [lexiSpeech, setLexiSpeech] = useState("");
  const usedQuestionsRef = useRef([]);

  const difficultyColors = {
    1: { text: "text-emerald-400", bg: "bg-emerald-500", border: "border-emerald-500/20", progress: "bg-emerald-500", gradient: "from-emerald-950/20 to-slate-900" },
    2: { text: "text-cyan-400", bg: "bg-cyan-500", border: "border-cyan-500/20", progress: "bg-cyan-500", gradient: "from-cyan-950/20 to-slate-900" },
    3: { text: "text-blue-400", bg: "bg-blue-500", border: "border-blue-500/20", progress: "bg-blue-500", gradient: "from-blue-950/20 to-slate-900" },
    4: { text: "text-purple-400", bg: "bg-purple-500", border: "border-purple-500/20", progress: "bg-purple-500", gradient: "from-purple-950/20 to-slate-900" },
    5: { text: "text-rose-400", bg: "bg-rose-500", border: "border-rose-500/20", progress: "bg-rose-500", gradient: "from-rose-950/25 to-slate-950" }
  };

  const colors = difficultyColors[level] || difficultyColors[1];

  useEffect(() => {
    loadNewQuestion();
  }, []);

  const loadNewQuestion = () => {
    const q = generateQuestion(level, usedQuestionsRef.current);
    setQuestion(q);
    if (q) usedQuestionsRef.current.push(q.display || q.text);
    setAnsweredState(null);
    setSelectedOption(null);
    answerStartRef.current = Date.now();
    
    // Set initial welcome Speech
    const welcomeSpeech = [
      `You are on Level ${level}! Solve this grammar query to advance.`,
      `Let's tackle this ${q.mode || 'verbal'} question together!`,
      `Focus up! Level ${level} challenges await your input.`
    ];
    setLexiSpeech(welcomeSpeech[Math.floor(Math.random() * welcomeSpeech.length)]);
  };

  const playSound = (type) => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      if (type === 'correct') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1046.50, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
        osc.start();
        osc.stop(ctx.currentTime + 0.35);
      } else {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(110, ctx.currentTime + 0.25);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
      }
    } catch (e) {
      console.error("Audio not supported");
    }
  };

  const handleSpeech = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleAnswer = (opt) => {
    if (answeredState) return;
    setSelectedOption(opt);
    const isCorrect = opt === question.answer;
    const responseTimeMs = Date.now() - answerStartRef.current;

    setAnsweredState(isCorrect ? 'correct' : 'incorrect');
    playSound(isCorrect ? 'correct' : 'incorrect');
    
    // XP rewards
    const streakBonus = streak >= 10 ? 20 : 0;
    const multiplier = streak >= 3 ? 2 : 1;
    addScore(isCorrect ? (10 * multiplier) : 0, isCorrect);
    if (isCorrect) addXp(10 + streakBonus);
    else addXp(0);

    // Adaptive mastery tracking
    if (question.concept) {
      updateConceptMastery(question.concept, isCorrect, responseTimeMs);
    }

    // Dynamic Lexi Mascot dialog speech logic
    if (isCorrect) {
      const correctSpeeches = [
        "Excellent choice!",
        "You're crushing clauses today!",
        "Spot on, grammarian!",
        "Superb syntax!",
        "Perfect accuracy! You've got this."
      ];
      setLexiSpeech(correctSpeeches[Math.floor(Math.random() * correctSpeeches.length)]);
    } else {
      // Feed rule explanation directly to lexi feedback speechbubble!
      setLexiSpeech(question.explanation || "Ah, that is incorrect. Take a close look at the grammatical rules!");
    }

    if (settings.tts && isCorrect) {
      handleSpeech('Correct!');
    } else if (settings.tts && !isCorrect) {
      handleSpeech('Oops, try again next time.');
    }

    setTimeout(() => {
      if (questionCount >= 9) {
        // Lesson complete: +50 XP and save score
        addXp(50);
        saveGameScore(score + (isCorrect ? 10 : 0));
        navigate('/results');
      } else {
        setQuestionCount(c => c + 1);
        loadNewQuestion();
      }
    }, 3800); // 3.8s to give them ample time to read the detailed visual feedback!
  };

  if (!question) return null;

  return (
    <div className={`min-h-screen w-full bg-[#03030c] bg-gradient-to-br ${colors.gradient} transition-all duration-1000 flex flex-col relative overflow-hidden font-sans`}>
      
      {/* Drifting space starfield */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              opacity: [0.15, 0.75, 0.15],
              y: ["-8px", "8px", "-8px"]
            }}
            transition={{ 
              repeat: Infinity, 
              duration: 2 + (i % 3),
              ease: "easeInOut"
            }}
            className="absolute w-1.5 h-1.5 bg-indigo-300 rounded-full shadow-[0_0_8px_#c7d2fe]"
            style={{
              top: `${(i * 7) % 95}%`,
              left: `${(i * 13) % 95}%`
            }}
          />
        ))}
      </div>

      <div className="flex flex-col flex-1 px-4 py-6 max-w-2xl mx-auto w-full z-10 justify-center">
        
        {/* Header Block */}
        <div className="flex justify-between items-center mb-6 bg-black/40 border border-white/5 p-4 rounded-2xl shadow-lg backdrop-blur-md relative overflow-hidden text-slate-100 z-10">
          <button 
            onClick={() => navigate('/levels')} 
            className="p-2.5 bg-white/5 hover:bg-white/10 rounded-full border border-white/5 transition text-slate-300 hover:text-white"
            aria-label="Exit Game"
          >
            <ArrowLeft size={18} />
          </button>
          
          <div className="flex space-x-6 text-sm font-black uppercase tracking-wider items-center z-10">
            <div className={colors.text}>Score: {score}</div>
            <div className="text-orange-500 font-extrabold flex items-center relative">
              Streak: {streak} 🔥
              {streak >= 3 && (
                <motion.span 
                  initial={{ opacity: 0, y: 10, scale: 0.5 }}
                  animate={{ opacity: 1, y: -25, scale: 1.2 }}
                  className="absolute -top-4 right-0 text-red-500 font-extrabold text-xs"
                >
                  2x SCORE!
                </motion.span>
              )}
            </div>
            <div className="text-slate-400">{questionCount + 1}/10</div>
          </div>
          
          {/* Combo background glow */}
          {streak >= 3 && (
             <motion.div 
               animate={{ opacity: [0.3, 0.6, 0.3] }} 
               transition={{ repeat: Infinity, duration: 1 }}
               className="absolute inset-0 bg-gradient-to-r from-orange-400/10 to-red-500/10 z-0 pointer-events-none"
             />
          )}
        </div>

        {/* 1. LEXI THE Mascot GUIDE CHARACTER CARD */}
        <motion.div 
          className="bg-black/35 border border-white/5 p-5 rounded-2xl backdrop-blur-md relative overflow-hidden mb-6 flex gap-4 items-center"
          layout
        >
          <div className={`absolute left-0 top-0 bottom-0 w-1 ${colors.bg}`} />
          
          <div className="relative shrink-0 select-none">
            <div className={`absolute -inset-1 ${colors.bg} rounded-xl blur opacity-35`}></div>
            <LexiFace size="md" />
          </div>

          <div className="space-y-0.5 flex-1 min-w-0">
            <span className={`text-xs font-black uppercase tracking-widest ${colors.text}`}>AI Guide mascot Dialogue</span>
            <p className="text-xs font-semibold text-slate-200 leading-relaxed italic">
              "{lexiSpeech}"
            </p>
          </div>
        </motion.div>

        {/* Card Arena */}
        <div className="flex-1 flex flex-col items-center justify-center">
          <motion.div
            key={questionCount}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full bg-[#0b0a1d]/60 border border-white/5 p-6 md:p-8 rounded-3xl shadow-2xl text-center relative backdrop-blur-xl z-10"
          >
            {/* Smooth spring progress bar inside the question card! */}
            <div className="w-full h-1.5 bg-black/40 rounded-full overflow-hidden mb-6 border border-white/5">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(questionCount / 10) * 100}%` }}
                transition={{ type: "spring", stiffness: 60, damping: 15 }}
                className={`h-full ${colors.progress}`}
              />
            </div>

            {settings.tts && (
              <button 
                onClick={() => handleSpeech(question.text)} 
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-blue-500"
                aria-label="Text to speech"
              >
                <Volume2 size={18} />
              </button>
            )}

            <span className={`text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded-full ${colors.text} bg-white/5 border border-white/5 inline-block mb-4`}>
              Level {level} • {question.mode}
            </span>

            <h2 className="text-base md:text-lg font-black text-slate-100 mb-6 leading-snug tracking-tight px-2">
              {question.text}
            </h2>
            
            {question.display && (
              <div className={
                question.mode === 'spelling' || question.mode === 'scramble'
                  ? `text-2xl md:text-3xl font-mono font-extrabold ${colors.text} mb-8 tracking-widest text-center`
                  : "text-xs md:text-sm text-slate-300 bg-black/40 border border-white/5 p-4 rounded-xl mb-6 text-left leading-relaxed shadow-inner font-medium"
              }>
                {question.display}
              </div>
            )}

            {question.targetImage && (
              <div className="text-5xl md:text-6xl font-bold mb-6 drop-shadow-md select-none animate-bounce">
                {question.targetImage}
              </div>
            )}

            {/* Answer option buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
              {question.options.map((opt, i) => {
                const isSelected = selectedOption === opt;
                const isCorrect = opt === question.answer;

                let btnStyle = "bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10 hover:border-white/20";
                
                // Active animate states via state conditional rather than dynamic string
                if (answeredState) {
                  if (isCorrect) {
                    btnStyle = "bg-emerald-500/25 border-emerald-500 text-emerald-300 shadow-lg shadow-emerald-500/10";
                  } else if (isSelected && !isCorrect) {
                    btnStyle = "bg-rose-500/25 border-rose-500 text-rose-300 shadow-lg shadow-rose-500/10";
                  } else {
                    btnStyle = "bg-black/30 border-white/5 text-slate-600 opacity-40";
                  }
                }

                return (
                  <motion.button
                    key={i}
                    whileHover={answeredState ? {} : { scale: 1.02 }}
                    whileTap={answeredState ? {} : { scale: 0.98 }}
                    onClick={() => handleAnswer(opt)}
                    disabled={!!answeredState}
                    animate={
                      answeredState === 'incorrect' && isSelected && !isCorrect
                        ? { x: [-8, 8, -8, 8, 0] }
                        : answeredState && isCorrect
                        ? { y: [0, -10, 0] }
                        : {}
                    }
                    transition={{ duration: answeredState === 'incorrect' ? 0.3 : 0.4 }}
                    className={`py-3.5 px-6 text-sm font-black rounded-2xl transition-all duration-200 outline-none uppercase tracking-wide cursor-pointer flex items-center justify-center gap-1.5 ${btnStyle}`}
                  >
                    {/* Micro-animation Checkmark */}
                    {answeredState && isCorrect && isSelected && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="text-emerald-400"
                      >
                        <CheckCircle2 size={16} />
                      </motion.span>
                    )}
                    {opt}
                  </motion.button>
                );
              })}
            </div>

            {/* AI TUTOR SPECIFIC RULES EXPLANATION BOX */}
            <AnimatePresence>
              {answeredState && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-6 pt-4 border-t border-white/5 text-left space-y-3"
                >
                  <div className={`p-4 rounded-xl border text-xs font-semibold leading-relaxed ${
                    answeredState === 'correct'
                      ? 'bg-emerald-950/20 border-emerald-500/20 text-emerald-300'
                      : 'bg-rose-950/20 border-rose-500/20 text-rose-300'
                  }`}>
                    <h5 className="flex items-center gap-1 font-black uppercase tracking-wider text-xs mb-1">
                      {answeredState === 'correct' ? <CheckCircle2 size={12} className="text-emerald-400" /> : <AlertTriangle size={12} className="text-rose-400" />}
                      AI Tutor Explanation
                    </h5>
                    {question.explanation || "Analyzed successfully! Learn this syntax rule to strengthen your verbal fluency."}
                  </div>

                  {/* Show corrected version directly under user answer */}
                  {question.correctedText && (
                    <div className="bg-[#0b0a1d] border border-white/5 p-4 rounded-xl">
                      <p className="text-xs font-black uppercase text-slate-500 tracking-widest mb-1">Corrected Sentence representation</p>
                      <p className="text-xs font-bold text-slate-200 italic">
                        "{question.correctedText}"
                      </p>
                    </div>
                  )}

                  <div className="flex items-center justify-center pt-2">
                    <p className="text-xs uppercase font-black text-slate-500 tracking-widest animate-pulse">
                      Loading next verbal query in a moment...
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>
        </div>
      </div>
    </div>
  );
}
