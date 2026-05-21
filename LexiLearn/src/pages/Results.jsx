import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { Trophy, RefreshCcw, Home, Star, Sparkles, Award } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Results() {
  const navigate = useNavigate();
  const { score, highScore, results, resetGame, saveGameScore, addXp, userData } = useGame();

  const accuracy = results.total > 0 ? Math.round((results.correct / results.total) * 100) : 0;
  
  let message = "Keep Practicing!";
  if (accuracy >= 90) message = "Outstanding Mastery!";
  else if (accuracy >= 70) message = "Great Performance!";

  useEffect(() => {
    saveGameScore(score);
    // Award +50 XP completion bonus!
    addXp(50);
  }, []);

  useEffect(() => {
    if (accuracy >= 70) {
      confetti({
        particleCount: 180,
        spread: 100,
        origin: { y: 0.55 },
        colors: ['#ec4899', '#8b5cf6', '#3b82f6', '#10b981']
      });
    }
  }, [accuracy]);

  const handleRestart = () => {
    resetGame();
    navigate('/levels');
  };

  const handleHome = () => {
    resetGame();
    navigate('/');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#03030c] bg-gradient-to-br from-purple-950/20 to-slate-950 px-4 py-8 relative overflow-hidden font-sans">
      
      {/* Drifting Space Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              opacity: [0.1, 0.5, 0.1],
              y: ["-10px", "10px", "-10px"]
            }}
            transition={{ 
              repeat: Infinity, 
              duration: 3 + (i % 3),
              ease: "easeInOut"
            }}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              top: `${(i * 7) % 95}%`,
              left: `${(i * 13) % 95}%`
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 80, damping: 15 }}
        className="w-full max-w-2xl bg-[#0b0a1d]/60 border border-white/5 p-8 md:p-10 rounded-3xl backdrop-blur-xl shadow-2xl text-center z-10 relative overflow-hidden"
      >
        <div className="absolute top-[-30%] left-[-20%] w-[50%] h-[120%] bg-pink-500/5 rounded-full blur-[90px] pointer-events-none" />

        <div className="w-20 h-20 bg-pink-500/10 border border-pink-500/20 rounded-3xl mx-auto flex items-center justify-center mb-6 shadow-lg shadow-pink-500/5">
          <Trophy size={40} className="text-pink-500 animate-bounce" />
        </div>
        
        <h1 className="text-3xl md:text-5xl font-black text-glow-pink uppercase tracking-tight mb-2">
          {message}
        </h1>
        <p className="text-sm text-slate-400 font-semibold mb-8">Lesson successfully completed!</p>

        {/* Progression rewards showcase */}
        <div className="bg-gradient-to-r from-pink-500/10 to-indigo-600/10 border border-pink-500/20 p-4 rounded-2xl mb-8 flex items-center justify-center gap-3">
          <Sparkles className="text-pink-400 animate-pulse" size={16} />
          <span className="text-xs font-black uppercase text-pink-400 tracking-wider">
            🎉 Completion Reward: +50 XP Added to Account!
          </span>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <div className="bg-black/40 border border-white/5 p-5 rounded-2xl">
            <p className="text-slate-500 font-bold uppercase text-[9px] tracking-wider mb-1">Final Score</p>
            <p className="text-2xl font-black text-pink-500 font-mono">{score}</p>
          </div>
          <div className="bg-black/40 border border-white/5 p-5 rounded-2xl">
            <p className="text-slate-500 font-bold uppercase text-[9px] tracking-wider mb-1 flex justify-center items-center gap-1">
              <Star size={10} className="text-yellow-400" /> High Score
            </p>
            <p className="text-2xl font-black text-yellow-500 font-mono">{highScore}</p>
          </div>
          <div className="bg-black/40 border border-white/5 p-5 rounded-2xl">
            <p className="text-slate-500 font-bold uppercase text-[9px] tracking-wider mb-1">Accuracy</p>
            <p className="text-2xl font-black text-emerald-400 font-mono">{accuracy}%</p>
          </div>
          <div className="bg-black/40 border border-white/5 p-5 rounded-2xl">
            <p className="text-slate-500 font-bold uppercase text-[9px] tracking-wider mb-1">Best Streak</p>
            <p className="text-2xl font-black text-indigo-400 font-mono">{results.maxStreak}</p>
          </div>
        </div>

        {/* Badges Earned Shelf */}
        {userData?.badges && userData.badges.length > 0 && (
          <div className="bg-black/40 border border-white/5 p-5 rounded-2xl mb-8 space-y-3">
            <h3 className="text-[10px] font-black uppercase text-slate-400 tracking-widest flex items-center justify-center gap-1.5">
              <Award size={14} className="text-pink-500" /> Unlocked Achievement Badges
            </h3>
            <div className="flex flex-wrap gap-2 justify-center">
              {userData.badges.map((badge) => (
                <span 
                  key={badge} 
                  className="px-3.5 py-1.5 bg-gradient-to-r from-pink-500/10 to-indigo-600/10 border border-pink-500/25 rounded-xl text-[9px] font-black text-pink-400 uppercase tracking-widest"
                >
                  🏅 {badge}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row justify-center gap-4 border-t border-white/5 pt-6">
          <button
            onClick={handleRestart}
            className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-pink-500 to-indigo-600 hover:from-pink-600 hover:to-indigo-700 text-white text-xs font-black uppercase tracking-widest rounded-xl shadow-lg transition-all"
          >
            <RefreshCcw size={14} /> Practice Again
          </button>
          <button
            onClick={handleHome}
            className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 text-xs font-black uppercase tracking-widest rounded-xl transition-all"
          >
            <Home size={14} /> Back to Dashboard
          </button>
        </div>
      </motion.div>
    </div>
  );
}
