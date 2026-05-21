import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { generateQuestion } from '../utils/questionEngine';
import { useGame } from '../context/GameContext';
import { ArrowLeft, Trophy, RefreshCcw, Home, Activity, Timer, Shield, Zap, Eye } from 'lucide-react';
import confetti from 'canvas-confetti';

const TURN_TIME = 30; // seconds per turn
const WIN_LEAD = 50;  // point lead to win

export default function Multiplayer() {
  const navigate = useNavigate();
  const { currentUser, userData, updateMatchElo, addXp } = useGame();

  const [scores, setScores] = useState({ p1: 0, p2: 0 });
  const [activePlayer, setActivePlayer] = useState(1);
  const [question, setQuestion] = useState(null);
  const [answeredState, setAnsweredState] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);
  const [winner, setWinner] = useState(null);
  const [winReason, setWinReason] = useState('');
  const [timeLeft, setTimeLeft] = useState(TURN_TIME);
  const timerRef = useRef(null);
  const usedQuestionsRef = useRef([]);
  const activePlayerRef = useRef(1);
  const scoresRef = useRef({ p1: 0, p2: 0 });

  const [p1Powerups, setP1Powerups] = useState({
    shield: { used: false, active: false, label: 'Shield', desc: 'No penalty on wrong answer' },
    double: { used: false, active: false, label: 'Double', desc: 'Double points this turn' },
    reveal: { used: false, active: false, label: 'Reveal', desc: 'Removes two wrong options' },
  });
  const [p2Powerups, setP2Powerups] = useState({
    shield: { used: false, active: false, label: 'Shield', desc: 'No penalty on wrong answer' },
    double: { used: false, active: false, label: 'Double', desc: 'Double points this turn' },
    reveal: { used: false, active: false, label: 'Reveal', desc: 'Removes two wrong options' },
  });
  const [hiddenOptions, setHiddenOptions] = useState([]);

  const maxScore = Math.max(scores.p1, scores.p2);
  const currentLevel = maxScore < 15 ? 1 : maxScore < 30 ? 2 : maxScore < 45 ? 3 : maxScore < 60 ? 4 : 5;

  // Keep refs in sync with state to avoid stale closures in timer callback
  useEffect(() => { activePlayerRef.current = activePlayer; }, [activePlayer]);
  useEffect(() => { scoresRef.current = scores; }, [scores]);

  // Load question when active player changes
  useEffect(() => {
    loadNewQuestion();
  }, [activePlayer]);

  // Per-turn countdown timer
  useEffect(() => {
    if (winner || answeredState) return;
    setTimeLeft(TURN_TIME);
    clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleTimeoutRef.current();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [activePlayer, winner]);

  // Use a ref for handleTimeout so the interval always calls the latest version
  const handleTimeoutRef = useRef(null);
  const handleTimeout = () => {
    // Current player ran out of time — opponent wins a point, switch turns
    const loser = activePlayerRef.current;
    const winnerPlayer = loser === 1 ? 2 : 1;
    setAnsweredState('timeout');
    const newScores = { ...scoresRef.current };
    if (winnerPlayer === 1) newScores.p1 += 10;
    else newScores.p2 += 10;
    setScores(newScores);
    scoresRef.current = newScores;

    const diff = newScores.p1 - newScores.p2;
    if (diff >= WIN_LEAD) { endGame(1, 'Score lead reached!'); return; }
    if (diff <= -WIN_LEAD) { endGame(2, 'Score lead reached!'); return; }

    setTimeout(() => {
      setActivePlayer(p => p === 1 ? 2 : 1);
    }, 1500);
  };
  handleTimeoutRef.current = handleTimeout;

  const loadNewQuestion = () => {
    const q = generateQuestion(currentLevel, usedQuestionsRef.current);
    setQuestion(q);
    if (q) usedQuestionsRef.current.push(q.display || q.text);
    setAnsweredState(null);
    setSelectedOption(null);
    setHiddenOptions([]);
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
        osc.start(); osc.stop(ctx.currentTime + 0.35);
      } else {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(110, ctx.currentTime + 0.25);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
        osc.start(); osc.stop(ctx.currentTime + 0.25);
      }
    } catch (e) { /* noop */ }
  };

  const activatePowerup = (type) => {
    if (answeredState) return;
    const isP1 = activePlayer === 1;
    const powerups = isP1 ? p1Powerups : p2Powerups;
    const setPowerups = isP1 ? setP1Powerups : setP2Powerups;
    if (powerups[type].used) return;

    if (type === 'reveal') {
      const incorrects = question.options.filter(o => o !== question.answer);
      setHiddenOptions([...incorrects].sort(() => 0.5 - Math.random()).slice(0, 2));
    }
    setPowerups(prev => ({ ...prev, [type]: { ...prev[type], used: true, active: true } }));
  };

  const endGame = (winnerNum, reason = '') => {
    clearInterval(timerRef.current);
    setWinner(winnerNum);
    setWinReason(reason);
    triggerConfetti();

    // ELO update if logged in (assume Player 1 is logged-in user in local mode)
    if (currentUser && winnerNum === 1) {
      updateMatchElo('win', 1000);
      addXp(30);
    } else if (currentUser && winnerNum === 2) {
      updateMatchElo('lose', 1000);
    }
  };

  const handleAnswer = (opt) => {
    if (answeredState) return;
    clearInterval(timerRef.current);
    setSelectedOption(opt);
    const isCorrect = opt === question.answer;
    setAnsweredState(isCorrect ? 'correct' : 'incorrect');
    playSound(isCorrect ? 'correct' : 'incorrect');

    const isP1 = activePlayer === 1;
    const powerups = isP1 ? p1Powerups : p2Powerups;
    const setPowerups = isP1 ? setP1Powerups : setP2Powerups;

    let pts = powerups.double.active ? 20 : 10;
    let penalty = powerups.double.active ? 20 : 10;
    if (powerups.shield.active) penalty = 0;

    const newScores = { ...scores };
    if (isCorrect) {
      if (isP1) newScores.p1 += pts; else newScores.p2 += pts;
    } else {
      if (isP1) newScores.p1 = Math.max(0, newScores.p1 - penalty);
      else newScores.p2 = Math.max(0, newScores.p2 - penalty);
    }

    setPowerups(prev => ({
      ...prev,
      shield: { ...prev.shield, active: false },
      double: { ...prev.double, active: false },
      reveal: { ...prev.reveal, active: false },
    }));
    setScores(newScores);

    const diff = newScores.p1 - newScores.p2;
    if (diff >= WIN_LEAD) { setTimeout(() => endGame(1, 'Score lead reached!'), 1200); return; }
    if (diff <= -WIN_LEAD) { setTimeout(() => endGame(2, 'Score lead reached!'), 1200); return; }

    setTimeout(() => setActivePlayer(p => p === 1 ? 2 : 1), 1800);
  };

  const triggerConfetti = () => {
    confetti({ particleCount: 180, spread: 100, origin: { y: 0.5 }, colors: ['#3b82f6', '#ec4899', '#f59e0b', '#10b981'] });
  };

  const resetMultiplayer = () => {
    setScores({ p1: 0, p2: 0 });
    setActivePlayer(1);
    setWinner(null);
    setWinReason('');
    setTimeLeft(TURN_TIME);
    usedQuestionsRef.current = [];
    setAnsweredState(null);
    setSelectedOption(null);
    setHiddenOptions([]);
    const freshPowers = {
      shield: { used: false, active: false, label: 'Shield', desc: 'No penalty on wrong answer' },
      double: { used: false, active: false, label: 'Double', desc: 'Double points this turn' },
      reveal: { used: false, active: false, label: 'Reveal', desc: 'Removes two wrong options' },
    };
    setP1Powerups({ ...freshPowers });
    setP2Powerups({ ...freshPowers });
  };

  const lead = scores.p1 - scores.p2;
  const leadPercent = Math.min(100, Math.max(0, 50 + (lead / WIN_LEAD) * 50));

  // Timer color
  const timerColor = timeLeft > 15 ? 'text-emerald-400' : timeLeft > 8 ? 'text-amber-400' : 'text-rose-400';
  const timerBg = timeLeft > 15 ? 'bg-emerald-500' : timeLeft > 8 ? 'bg-amber-500' : 'bg-rose-500';

  const renderPlayerSection = (playerNum) => {
    const isMyTurn = activePlayer === playerNum;
    const powerups = playerNum === 1 ? p1Powerups : p2Powerups;
    const accentColor = playerNum === 1 ? 'blue' : 'pink';

    if (!isMyTurn) {
      return (
        <div className="flex flex-col items-center justify-center h-full opacity-30 select-none text-center px-4">
          <motion.div animate={{ scale: [1, 1.03, 1] }} transition={{ repeat: Infinity, duration: 2.5 }}
            className="text-lg font-black tracking-widest text-slate-500 uppercase">
            Waiting for Player {activePlayer}...
          </motion.div>
        </div>
      );
    }

    if (!question) return null;

    return (
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center h-full max-w-md mx-auto w-full px-6 gap-4">

        {/* Timer bar */}
        <div className="w-full flex items-center gap-3">
          <Timer size={14} className={timerColor} />
          <div className="flex-1 h-2 bg-black/40 rounded-full overflow-hidden border border-white/5">
            <motion.div
              className={`h-full ${timerBg} transition-all`}
              animate={{ width: `${(timeLeft / TURN_TIME) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <span className={`text-xs font-black tabular-nums ${timerColor}`}>{timeLeft}s</span>
        </div>

        <span className={`bg-white/5 text-xs font-black px-3 py-1.5 rounded-full text-${accentColor}-400 border border-white/5 uppercase tracking-wider`}>
          Level {currentLevel} • {question.mode || 'grammar'}
        </span>

        <h2 className="text-base md:text-lg font-black text-slate-100 text-center tracking-tight leading-snug">{question.text}</h2>

        {question.targetImage && (
          <div className="text-5xl font-bold select-none animate-bounce">{question.targetImage}</div>
        )}
        {question.display && (
          <div className={question.mode === 'spelling' ? `text-2xl font-mono font-extrabold text-${accentColor}-400 tracking-widest text-center` : "text-xs text-slate-300 bg-black/30 border border-white/5 p-4 rounded-xl w-full text-left leading-relaxed font-medium"}>
            {question.display}
          </div>
        )}

        <div className="grid grid-cols-1 gap-3 w-full">
          {question.options.map((opt, i) => {
            const isSelected = selectedOption === opt;
            const isCorrect = opt === question.answer;
            const isHidden = hiddenOptions.includes(opt);

            if (isHidden) return (
              <div key={i} className="py-3 px-6 text-xs font-black rounded-2xl bg-black/20 border border-dashed border-white/10 text-slate-600 text-center uppercase tracking-widest">
                Eliminated
              </div>
            );

            let btnStyle = "bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10 hover:border-white/20";
            if (answeredState) {
              if (isCorrect) btnStyle = "bg-emerald-500/25 border-emerald-500 text-emerald-300 shadow-lg shadow-emerald-500/10";
              else if (isSelected) btnStyle = "bg-rose-500/25 border-rose-500 text-rose-300 shadow-lg shadow-rose-500/10";
              else btnStyle = "bg-black/30 text-slate-600 opacity-40 border-white/5";
            }

            return (
              <motion.button key={i}
                whileHover={answeredState ? {} : { scale: 1.02 }}
                whileTap={answeredState ? {} : { scale: 0.98 }}
                onClick={() => handleAnswer(opt)}
                disabled={!!answeredState}
                animate={answeredState === 'incorrect' && isSelected ? { x: [-6, 6, -6, 6, 0] } : answeredState === 'correct' && isCorrect ? { y: [0, -6, 0] } : {}}
                transition={{ duration: 0.3 }}
                className={`py-3.5 px-6 text-sm font-bold rounded-2xl transition-all duration-200 outline-none uppercase tracking-wide ${btnStyle}`}>
                {opt}
              </motion.button>
            );
          })}
        </div>

        {answeredState === 'timeout' && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-rose-400 text-xs font-black uppercase tracking-widest">
            Time's up! Opponent earns the point.
          </motion.p>
        )}
      </motion.div>
    );
  };

  return (
    <div className="flex flex-col h-screen w-full relative bg-[#03030c] text-slate-100 overflow-hidden font-sans">
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900/5 rounded-full blur-[120px]" />
      </div>

      {/* Top Header */}
      <div className="absolute top-0 left-0 w-full bg-[#03030c]/80 border-b border-white/5 backdrop-blur z-20 py-3.5 px-4 flex flex-col items-center">
        <div className="w-full max-w-4xl flex items-center justify-between">
          <button onClick={() => navigate('/')} className="p-2 bg-white/5 hover:bg-white/10 rounded-full border border-white/5 transition-all text-slate-400 hover:text-slate-200">
            <ArrowLeft size={16} />
          </button>

          {/* Tug-of-War slider */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-black text-blue-400 tracking-wider">P1: {scores.p1}</span>
            <div className="w-28 md:w-44 h-2.5 bg-black/60 rounded-full overflow-hidden relative border border-white/5 shadow-inner">
              <motion.div className="h-full bg-gradient-to-r from-blue-500 to-pink-500"
                animate={{ width: `${leadPercent}%` }}
                transition={{ type: 'spring', stiffness: 90 }} />
              <div className="absolute top-0 left-1/2 w-0.5 h-full bg-white/20 -translate-x-1/2" />
            </div>
            <span className="text-xs font-black text-pink-400 tracking-wider">P2: {scores.p2}</span>
          </div>

          <div className="text-xs font-black text-pink-500 uppercase tracking-widest bg-pink-500/10 px-3 py-1 rounded-full border border-pink-500/20 animate-pulse">
            Lead by {WIN_LEAD}!
          </div>
        </div>
      </div>

      {/* Main Split Screen */}
      <div className="flex flex-col md:flex-row h-full w-full pt-16 z-10 relative">
        {/* Player 1 */}
        <div className={`flex-1 relative transition-all duration-500 ${activePlayer === 1 ? 'bg-blue-500/5 shadow-[inset_0_0_80px_rgba(59,130,246,0.08)] border-b md:border-b-0 md:border-r border-blue-500/25' : 'bg-black/40 border-b md:border-b-0 md:border-r border-white/5'}`}>
          <div className="absolute top-4 left-4 z-10 space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center">
                <span className="text-xs font-black text-blue-400">P1</span>
              </div>
              <div>
                <h3 className="text-sm font-black text-slate-100">{currentUser || 'Player 1'}</h3>
                <p className="text-xs font-bold text-blue-400 uppercase tracking-widest">Score: {scores.p1}</p>
              </div>
            </div>
            <div className="flex gap-1.5">
              {Object.entries(p1Powerups).map(([key, power]) => (
                <button key={key}
                  disabled={activePlayer !== 1 || power.used || !!answeredState}
                  onClick={() => activatePowerup(key)}
                  title={power.desc}
                  className={`px-2 py-1 rounded-lg border text-xs font-black uppercase tracking-wider transition-all ${power.active ? 'bg-blue-500 text-white border-blue-400 animate-pulse' : power.used ? 'bg-black/40 border-white/5 text-slate-600 line-through cursor-not-allowed' : activePlayer === 1 ? 'bg-black/40 border-blue-500/30 text-blue-400 hover:border-blue-500/60' : 'bg-black/20 border-white/5 text-slate-600 cursor-not-allowed opacity-50'}`}>
                  {key === 'shield' ? '🛡️' : key === 'double' ? '💥' : '👁️'} {power.label}
                </button>
              ))}
            </div>
          </div>
          {renderPlayerSection(1)}
        </div>

        {/* Player 2 */}
        <div className={`flex-1 relative transition-all duration-500 ${activePlayer === 2 ? 'bg-pink-500/5 shadow-[inset_0_0_80px_rgba(236,72,153,0.08)]' : 'bg-black/40'}`}>
          <div className="absolute top-4 right-4 z-10 space-y-2 items-end flex flex-col">
            <div className="flex items-center flex-row-reverse gap-2">
              <div className="w-8 h-8 rounded-xl bg-pink-500/20 border border-pink-500/40 flex items-center justify-center">
                <span className="text-xs font-black text-pink-400">P2</span>
              </div>
              <div className="text-right">
                <h3 className="text-sm font-black text-slate-100">Player 2</h3>
                <p className="text-xs font-bold text-pink-400 uppercase tracking-widest">Score: {scores.p2}</p>
              </div>
            </div>
            <div className="flex gap-1.5">
              {Object.entries(p2Powerups).map(([key, power]) => (
                <button key={key}
                  disabled={activePlayer !== 2 || power.used || !!answeredState}
                  onClick={() => activatePowerup(key)}
                  title={power.desc}
                  className={`px-2 py-1 rounded-lg border text-xs font-black uppercase tracking-wider transition-all ${power.active ? 'bg-pink-500 text-white border-pink-400 animate-pulse' : power.used ? 'bg-black/40 border-white/5 text-slate-600 line-through cursor-not-allowed' : activePlayer === 2 ? 'bg-black/40 border-pink-500/30 text-pink-400 hover:border-pink-500/60' : 'bg-black/20 border-white/5 text-slate-600 cursor-not-allowed opacity-50'}`}>
                  {key === 'shield' ? '🛡️' : key === 'double' ? '💥' : '👁️'} {power.label}
                </button>
              ))}
            </div>
          </div>
          {renderPlayerSection(2)}
        </div>
      </div>

      {/* Win Screen */}
      <AnimatePresence>
        {winner && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#03030c]/90 backdrop-blur-md flex items-center justify-center z-50 p-4">
            <motion.div initial={{ scale: 0.95, y: 15 }} animate={{ scale: 1, y: 0 }}
              className="bg-[#0b0a1d]/90 border border-pink-500/20 rounded-3xl p-8 max-w-md w-full shadow-2xl text-center relative overflow-hidden">
              <div className="absolute top-[-30%] left-[-30%] w-full h-full bg-pink-500/10 rounded-full blur-[80px]" />
              <Trophy className="text-pink-500 mx-auto mb-4 animate-bounce" size={70} />
              <h2 className="text-3xl font-black tracking-tight mb-2 bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-indigo-400">
                Player {winner} Wins!
              </h2>
              <p className="text-sm text-slate-400 font-medium mb-2">{winReason}</p>
              {currentUser && (
                <p className="text-xs font-bold text-indigo-400 mb-6">
                  {winner === 1 ? '+ ELO gained! +30 XP awarded!' : '- ELO lost. Practice to improve!'}
                </p>
              )}
              <div className="bg-black/40 border border-white/5 p-5 rounded-2xl mb-6 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-xs text-blue-400 uppercase tracking-wider">Player 1:</span>
                  <span className="font-black text-xl text-blue-300">{scores.p1} pts</span>
                </div>
                <div className="flex justify-between items-center border-t border-white/5 pt-3">
                  <span className="font-bold text-xs text-pink-400 uppercase tracking-wider">Player 2:</span>
                  <span className="font-black text-xl text-pink-300">{scores.p2} pts</span>
                </div>
              </div>
              <div className="flex gap-4">
                <button onClick={resetMultiplayer}
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-pink-500 to-indigo-600 hover:from-pink-600 hover:to-indigo-700 text-white text-xs font-black uppercase tracking-widest rounded-xl shadow-lg transition-all">
                  <RefreshCcw size={14} /> Rematch
                </button>
                <button onClick={() => navigate('/')}
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 text-xs font-black uppercase tracking-widest rounded-xl transition-all">
                  <Home size={14} /> Home
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
