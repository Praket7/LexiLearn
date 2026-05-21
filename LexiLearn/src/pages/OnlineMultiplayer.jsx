import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { generateQuestion } from '../utils/questionEngine';
import { useGame } from '../context/GameContext';
import { supabase } from '../utils/supabase';
import { ArrowLeft, Trophy, RefreshCcw, Home, Activity, Shield, Zap, Eye, Radio, Send, Users, Wifi } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function OnlineMultiplayer() {
  const navigate = useNavigate();
  const { currentUser, userData, saveGameScore } = useGame();
  
  // Navigation & Matchmaking state
  const [matchState, setMatchState] = useState('matchmaking'); // 'matchmaking' | 'found' | 'playing' | 'finished'
  const [matchmakingProgress, setMatchmakingProgress] = useState(0);
  const [matchmakingLog, setMatchmakingLog] = useState('Searching for spelling signals...');
  
  const [scores, setScores] = useState({ p1: 0, p2: 0 });
  const [activePlayer, setActivePlayer] = useState(1); // 1 = P1, 2 = P2
  const [question, setQuestion] = useState(null);
  const [answeredState, setAnsweredState] = useState(null); // 'correct' | 'incorrect' | null
  const [selectedOption, setSelectedOption] = useState(null);
  const [winner, setWinner] = useState(null);
  
  const [matchId, setMatchId] = useState(null);
  const [isPlayer1, setIsPlayer1] = useState(true);
  const [connectionMode, setConnectionMode] = useState('Simulation Mode');
  const [dbError, setDbError] = useState(null);
  
  const usedQuestionsRef = useRef([]);
  const matchStateRef = useRef(matchState);
  useEffect(() => {
    matchStateRef.current = matchState;
  }, [matchState]);

  const [hiddenOptions, setHiddenOptions] = useState([]);
  const [activeEmojis, setActiveEmojis] = useState([]);

  // Power-Ups States
  const [p1Powerups, setP1Powerups] = useState({
    shield: { used: false, active: false, label: "🛡️ Shield", desc: "No penalty on wrong answer" },
    double: { used: false, active: false, label: "💥 Double", desc: "Double points or double loss" },
    reveal: { used: false, active: false, label: "👁️ Half-Out", desc: "Removes two incorrect options" }
  });
  const [p2Powerups, setP2Powerups] = useState({
    shield: { used: false, active: false, label: "🛡️ Shield", desc: "No penalty on wrong answer" },
    double: { used: false, active: false, label: "💥 Double", desc: "Double points or double loss" },
    reveal: { used: false, active: false, label: "👁️ Half-Out", desc: "Removes two incorrect options" }
  });

  // Opponent Profile
  const [opponent, setOpponent] = useState({
    username: 'LexiconLord_99',
    avatar: '🛡️',
    rating: 1420
  });

  const [oppThinking, setOppThinking] = useState(false);

  // Progressive Level scale
  const maxScore = Math.max(scores.p1, scores.p2);
  const currentLevel = maxScore < 15 ? 1 : maxScore < 30 ? 2 : maxScore < 45 ? 3 : maxScore < 60 ? 4 : 5;

  const myUsername = currentUser || 'Guest Player';
  const myAvatar = userData?.avatar || '👶';
  const myRating = userData?.totalPoints || 0;

  // Active Supabase Matchmaking & Subscription Effect
  useEffect(() => {
    if (matchState !== 'matchmaking') return;

    if (supabase) {
      setConnectionMode('Live Server');
      setMatchmakingLog('Connecting to Supabase production server...');
      
      const performLiveMatchmaking = async () => {
        try {
          // 1. Search for a waiting lobby
          const { data: openMatches, error: queryError } = await supabase
            .from('matches')
            .select('*')
            .eq('status', 'waiting')
            .order('created_at', { ascending: true })
            .limit(1);

          if (queryError) throw queryError;

          if (openMatches && openMatches.length > 0) {
            const activeMatch = openMatches[0];
            setIsPlayer1(false);
            setMatchId(activeMatch.id);
            setOpponent({
              username: activeMatch.p1_id,
              avatar: '🤖',
              rating: 1200
            });
            
            // Join match
            const { error: joinError } = await supabase
              .from('matches')
              .update({
                p2_id: myUsername,
                status: 'active'
              })
              .eq('id', activeMatch.id);

            if (joinError) throw joinError;
            
            setMatchmakingProgress(100);
            setMatchState('found');
            setTimeout(() => {
              setMatchState('playing');
              // Player 2 waits for Player 1 to generate and sync question
            }, 2000);

          } else {
            // No waiting match. Create a new lobby
            const { data: newMatch, error: createError } = await supabase
              .from('matches')
              .insert({
                p1_id: myUsername,
                status: 'waiting',
                p1_score: 0,
                p2_score: 0,
                active_player: 1
              })
              .select()
              .single();

            if (createError) throw createError;

            setIsPlayer1(true);
            setMatchId(newMatch.id);
            setMatchmakingLog('Lobby created. Waiting for opponent to connect...');
            setMatchmakingProgress(50);
          }
        } catch (err) {
          console.error('Matchmaking failed, falling back to local simulation:', err);
          setDbError(err.message || String(err));
          setConnectionMode('Connection Error');
          
          setTimeout(() => {
            setConnectionMode('Simulation Mode');
            startSimulationMatchmaking();
          }, 4000);
        }
      };

      performLiveMatchmaking();
    } else {
      setConnectionMode('Simulation Mode');
      startSimulationMatchmaking();
    }
  }, [matchState]);

  // Handle Supabase Realtime Channels subscription for live duel
  useEffect(() => {
    if (!matchId || !supabase) return;

    // 1. Subscribe to database modifications on the match row
    const dbChannel = supabase
      .channel(`db-match-${matchId}`)
      .on('postgres_changes', {
        event: 'UPDATE',
        schema: 'public',
        table: 'matches',
        filter: `id=eq.${matchId}`
      }, (payload) => {
        const match = payload.new;
        
        // Sync Scores
        if (isPlayer1) {
          setScores({ p1: match.p1_score, p2: match.p2_score });
          setActivePlayer(match.active_player);
        } else {
          // Player 2 swaps orientation locally
          setScores({ p1: match.p2_score, p2: match.p1_score });
          setActivePlayer(match.active_player === 2 ? 1 : 2);
        }

        // Sync Question generated by Player 1
        if (!isPlayer1 && match.current_question) {
          setQuestion(match.current_question);
          setAnsweredState(null);
          setSelectedOption(null);
          setHiddenOptions([]);
        }

        // Win state check
        if (match.winner) {
          setWinner(match.winner === (isPlayer1 ? 1 : 2) ? 1 : 2);
          if (match.winner === (isPlayer1 ? 1 : 2)) {
            triggerConfetti();
            if (currentUser) saveGameScore(25);
          }
        }

        // Update matchmaking found state if P2 connects
        if (match.status === 'active' && matchStateRef.current === 'matchmaking') {
          setOpponent({
            username: match.p2_id || 'LexiconLord_99',
            avatar: '🛡️',
            rating: 1350
          });
          setMatchmakingProgress(100);
          setMatchState('found');
          setTimeout(() => {
            setMatchState('playing');
            if (isPlayer1) {
              generateAndSyncNewQuestion();
            }
          }, 2000);
        }
      })
      .subscribe();

    // 2. Subscribe to transient Broadcast Channel
    const broadcastChannel = supabase.channel(`arena-broadcast-${matchId}`);

    broadcastChannel
      .on('broadcast', { event: 'powerup-triggered' }, ({ payload }) => {
        playSound('powerup');
        setP2Powerups(prev => ({
          ...prev,
          [payload.type]: { ...prev[payload.type], used: true, active: true }
        }));
      })
      .on('broadcast', { event: 'emoji-sent' }, ({ payload }) => {
        sendEmoji(payload.emoji, false);
      })
      .subscribe();

    return () => {
      supabase.removeChannel(dbChannel);
      supabase.removeChannel(broadcastChannel);
    };
  }, [matchId, isPlayer1]);

  // Generate and upload new question to database row
  const generateAndSyncNewQuestion = async () => {
    if (!supabase || !matchId) return;
    const q = generateQuestion(currentLevel, usedQuestionsRef.current);
    if (q) {
      usedQuestionsRef.current.push(q.display || q.text);
    }
    setQuestion(q);
    setAnsweredState(null);
    setSelectedOption(null);
    setHiddenOptions([]);

    await supabase
      .from('matches')
      .update({ current_question: q })
      .eq('id', matchId);
  };

  // Local Simulation matchmaker fallback
  const startSimulationMatchmaking = () => {
    const logs = [
      'Searching for spelling signals...',
      'Ping: 24ms • Server: US-EAST-1',
      'Establishing secure websocket tunnel...',
      'Matching by skill rating...',
      'Opponent Found! Connecting to session...'
    ];

    let progress = 0;
    const interval = setInterval(() => {
      progress += 20;
      setMatchmakingProgress(progress);
      const logIndex = Math.min(logs.length - 1, Math.floor(progress / 20));
      setMatchmakingLog(logs[logIndex]);
      
      if (progress >= 100) {
        clearInterval(interval);
        
        const pool = [
          { username: 'CyberGrammar_X', avatar: '🤖', rating: 1350 },
          { username: 'SpellingWarden_42', avatar: '🛡️', rating: 1420 },
          { username: 'RunicMaster', avatar: '🔮', rating: 1510 },
          { username: 'SyntaxSlasher', avatar: '⚡', rating: 1280 }
        ];
        setOpponent(pool[Math.floor(Math.random() * pool.length)]);
        
        setTimeout(() => {
          setMatchState('found');
          setTimeout(() => {
            setMatchState('playing');
            loadNewQuestion();
          }, 2000);
        }, 800);
      }
    }, 800);
  };

  const loadNewQuestion = () => {
    const q = generateQuestion(currentLevel, usedQuestionsRef.current);
    setQuestion(q);
    if (q) {
      usedQuestionsRef.current.push(q.display || q.text);
    }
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
        osc.start();
        osc.stop(ctx.currentTime + 0.35);
      } else if (type === 'incorrect') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(110, ctx.currentTime + 0.25);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
      } else {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(330, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(660, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
        osc.start();
        osc.stop(ctx.currentTime + 0.2);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const activatePowerup = async (type) => {
    if (answeredState || activePlayer !== 1) return;
    if (p1Powerups[type].used) return;

    playSound('powerup');

    if (type === 'reveal') {
      const incorrects = question.options.filter(opt => opt !== question.answer);
      const shuffled = [...incorrects].sort(() => 0.5 - Math.random());
      const toHide = shuffled.slice(0, 2);
      setHiddenOptions(toHide);
    }

    setP1Powerups(prev => ({
      ...prev,
      [type]: { ...prev[type], used: true, active: true }
    }));

    // Broadcast powerup triggers to opponent in live lobbies
    if (supabase && matchId) {
      await supabase.channel(`arena-broadcast-${matchId}`).send({
        type: 'broadcast',
        event: 'powerup-triggered',
        payload: { type }
      });
    }
  };

  const handleAnswer = async (opt) => {
    if (answeredState || activePlayer !== 1) return;
    setSelectedOption(opt);
    const isCorrect = opt === question.answer;

    setAnsweredState(isCorrect ? 'correct' : 'incorrect');
    playSound(isCorrect ? 'correct' : 'incorrect');

    let pointsChange = 10;
    if (p1Powerups.double.active) {
      pointsChange = 20;
    }

    let newScores = { ...scores };
    if (isCorrect) {
      newScores.p1 += pointsChange;
    } else {
      let penalty = 10;
      if (p1Powerups.double.active) {
        penalty = 20;
      }
      if (p1Powerups.shield.active) {
        penalty = 0;
      }
      newScores.p1 = Math.max(0, newScores.p1 - penalty);
    }

    // Reset local P1 active flags
    setP1Powerups(prev => ({
      ...prev,
      shield: { ...prev.shield, active: false },
      double: { ...prev.double, active: false },
      reveal: { ...prev.reveal, active: false }
    }));

    setScores(newScores);

    // Live Server Submission
    if (supabase && matchId) {
      const scoreDiff = newScores.p1 - newScores.p2;
      let finalWinner = null;
      let status = 'active';

      if (scoreDiff >= 50) {
        finalWinner = isPlayer1 ? 1 : 2;
        status = 'finished';
      } else if (scoreDiff <= -50) {
        finalWinner = isPlayer1 ? 2 : 1;
        status = 'finished';
      }

      const p1ScoreDb = isPlayer1 ? newScores.p1 : newScores.p2;
      const p2ScoreDb = isPlayer1 ? newScores.p2 : newScores.p1;
      const nextPlayerDb = isPlayer1 ? 2 : 1;

      await supabase
        .from('matches')
        .update({
          p1_score: p1ScoreDb,
          p2_score: p2ScoreDb,
          active_player: nextPlayerDb,
          winner: finalWinner,
          status: status
        })
        .eq('id', matchId);

      // If game is active, Player 1 handles generating next question on turn handoff
      if (status === 'active' && isPlayer1) {
        setTimeout(() => {
          generateAndSyncNewQuestion();
        }, 1800);
      }
    } else {
      // Local Simulation Handoff
      const scoreDiff = newScores.p1 - newScores.p2;
      if (scoreDiff >= 50) {
        setWinner(1);
        if (currentUser) saveGameScore(25);
        triggerConfetti();
        return;
      } else if (scoreDiff <= -50) {
        setWinner(2);
        return;
      }

      setTimeout(() => {
        setActivePlayer(2);
        triggerOpponentTurn();
      }, 1800);
    }
  };

  // Simulate Opponent's Turn Logic
  const triggerOpponentTurn = () => {
    setOppThinking(true);
    const delay = 2500 + Math.random() * 2000;
    
    setTimeout(() => {
      const avail = Object.keys(p2Powerups).filter(k => !p2Powerups[k].used);
      let powerActivated = null;
      if (avail.length > 0 && Math.random() < 0.35) {
        powerActivated = avail[Math.floor(Math.random() * avail.length)];
        setP2Powerups(prev => ({
          ...prev,
          [powerActivated]: { ...prev[powerActivated], used: true, active: true }
        }));
        playSound('powerup');
      }

      setTimeout(() => {
        const isCorrect = Math.random() < (0.85 - (currentLevel * 0.03));
        const ans = isCorrect ? question.answer : question.options.find(o => o !== question.answer);
        
        setSelectedOption(ans);
        setAnsweredState(isCorrect ? 'correct' : 'incorrect');
        playSound(isCorrect ? 'correct' : 'incorrect');

        let pointsChange = 10;
        if (powerActivated === 'double') {
          pointsChange = 20;
        }

        let newScores = { ...scores };
        if (isCorrect) {
          newScores.p2 += pointsChange;
        } else {
          let penalty = 10;
          if (powerActivated === 'double') {
            penalty = 20;
          }
          if (powerActivated === 'shield') {
            penalty = 0;
          }
          newScores.p2 = Math.max(0, newScores.p2 - penalty);
        }

        setP2Powerups(prev => ({
          ...prev,
          shield: { ...prev.shield, active: false },
          double: { ...prev.double, active: false },
          reveal: { ...prev.reveal, active: false }
        }));

        setScores(newScores);
        setOppThinking(false);

        const scoreDiff = newScores.p1 - newScores.p2;
        if (scoreDiff >= 50) {
          setWinner(1);
          if (currentUser) saveGameScore(25);
          triggerConfetti();
          return;
        } else if (scoreDiff <= -50) {
          setWinner(2);
          return;
        }

        if (Math.random() < 0.5) {
          setTimeout(() => {
            const emojis = ['👍', '😮', '🧠', '💥'];
            sendEmoji(emojis[Math.floor(Math.random() * emojis.length)], false);
          }, 600);
        }

        setTimeout(() => {
          setActivePlayer(1);
          loadNewQuestion();
        }, 1800);

      }, 1000);
    }, delay);
  };

  const sendEmoji = async (emoji, isP1 = true) => {
    const newEmoji = {
      id: Date.now() + Math.random(),
      char: emoji,
      side: isP1 ? 'left' : 'right'
    };
    setActiveEmojis(prev => [...prev, newEmoji]);
    setTimeout(() => {
      setActiveEmojis(prev => prev.filter(e => e.id !== newEmoji.id));
    }, 2000);

    // Sync Emoji to remote player in live matchmaking lobbies
    if (isP1 && supabase && matchId) {
      await supabase.channel(`arena-broadcast-${matchId}`).send({
        type: 'broadcast',
        event: 'emoji-sent',
        payload: { emoji }
      });
    }
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 180,
      spread: 100,
      origin: { y: 0.5 },
      colors: ['#3b82f6', '#ec4899', '#f59e0b', '#10b981']
    });
  };

  const resetGameSession = () => {
    setScores({ p1: 0, p2: 0 });
    setActivePlayer(1);
    setWinner(null);
    usedQuestionsRef.current = [];
    setMatchState('matchmaking');
    setMatchmakingProgress(0);
    setMatchId(null);
    setP1Powerups({
      shield: { used: false, active: false, label: "🛡️ Shield", desc: "No penalty on wrong answer" },
      double: { used: false, active: false, label: "💥 Double", desc: "Double points or double loss" },
      reveal: { used: false, active: false, label: "👁️ Half-Out", desc: "Removes two incorrect options" }
    });
    setP2Powerups({
      shield: { used: false, active: false, label: "🛡️ Shield", desc: "No penalty on wrong answer" },
      double: { used: false, active: false, label: "💥 Double", desc: "Double points or double loss" },
      reveal: { used: false, active: false, label: "👁️ Half-Out", desc: "Removes two incorrect options" }
    });
  };

  const lead = scores.p1 - scores.p2;
  const leadPercent = 50 + (lead / 50) * 50;

  return (
    <div className="flex flex-col h-screen w-full relative bg-[#03030c] text-slate-100 overflow-hidden font-sans">
      
      {/* Space Particles Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900/5 rounded-full blur-[120px]" />
      </div>

      {/* Floating Emoji Layer */}
      <div className="absolute inset-0 pointer-events-none z-30">
        <AnimatePresence>
          {activeEmojis.map((e) => (
            <motion.div
              key={e.id}
              initial={{ opacity: 0, y: 300, x: e.side === 'left' ? 100 : 900 }}
              animate={{ opacity: 1, y: 100, x: e.side === 'left' ? 120 + Math.random()*50 : 800 + Math.random()*50 }}
              exit={{ opacity: 0, scale: 1.5 }}
              transition={{ duration: 1.5 }}
              className="absolute text-5xl select-none"
            >
              {e.char}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* 1. MATCHMAKING SCREEN */}
      {matchState === 'matchmaking' && (
        <div className="flex-1 flex flex-col items-center justify-center p-6 z-10">
          <div className="max-w-md w-full text-center space-y-8 bg-black/40 border border-white/5 p-8 rounded-3xl backdrop-blur-2xl relative overflow-hidden shadow-2xl">
            
            {/* Spinning Radar Grid */}
            <div className="relative w-40 h-40 mx-auto rounded-full border border-pink-500/25 flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500/20 to-transparent"
                style={{ transformOrigin: 'center' }}
              />
              <Radio size={48} className="text-pink-500 animate-pulse" />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-center gap-1.5 text-xs text-glow-pink text-pink-500 font-extrabold tracking-widest uppercase">
                <Wifi size={12} /> {connectionMode}
              </div>
              <h2 className="text-2xl font-black tracking-tight">Matchmaking Lobby</h2>
              
              {dbError ? (
                <div className="my-2 p-3 bg-red-950/40 border border-red-500/30 text-red-300 rounded-xl text-left">
                  <p className="text-[10px] font-extrabold tracking-wider uppercase text-red-400 mb-1">⚠️ Database Error Detected:</p>
                  <p className="text-[11px] font-mono leading-tight break-all">{dbError}</p>
                  <p className="text-[10px] text-slate-400 mt-2 font-medium">Falling back to local simulation in a moment...</p>
                </div>
              ) : (
                <p className="text-[11px] text-slate-400 font-medium leading-relaxed px-4">{matchmakingLog}</p>
              )}
            </div>

            <div className="space-y-2">
              <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden border border-white/5 shadow-inner">
                <motion.div 
                  className="h-full bg-gradient-to-r from-pink-500 to-indigo-600"
                  animate={{ width: `${matchmakingProgress}%` }}
                />
              </div>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Connection Progress {matchmakingProgress}%</span>
            </div>

            <button
              onClick={() => navigate('/')}
              className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 text-xs font-black uppercase tracking-widest rounded-xl transition-all"
            >
              Cancel Match
            </button>
          </div>
        </div>
      )}

      {/* 2. MATCH FOUND STAGE */}
      {matchState === 'found' && (
        <div className="flex-1 flex flex-col items-center justify-center p-6 z-10">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="max-w-2xl w-full bg-black/40 border border-pink-500/25 p-8 rounded-3xl backdrop-blur-2xl text-center space-y-8 relative overflow-hidden shadow-2xl"
          >
            <div className="absolute top-[-30%] left-[-30%] w-full h-full bg-pink-500/10 rounded-full blur-[100px] pointer-events-none" />
            
            <h2 className="text-3xl font-black text-glow-pink tracking-tight animate-pulse">Match Established!</h2>

            <div className="flex flex-col sm:flex-row items-center justify-around gap-6">
              {/* P1 Profile */}
              <div className="space-y-3">
                <div className="w-20 h-20 rounded-2xl bg-black/40 border border-white/5 flex items-center justify-center text-4xl shadow-inner mx-auto relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl blur opacity-30"></div>
                  <span className="relative z-10">{myAvatar}</span>
                </div>
                <div>
                  <h4 className="text-base font-black text-slate-100">{myUsername}</h4>
                  <p className="text-[10px] text-blue-400 font-extrabold uppercase tracking-widest">Rating: {myRating}</p>
                </div>
              </div>

              <div className="text-3xl font-black text-slate-500 italic">VS</div>

              {/* P2 Profile */}
              <div className="space-y-3">
                <div className="w-20 h-20 rounded-2xl bg-black/40 border border-white/5 flex items-center justify-center text-4xl shadow-inner mx-auto relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl blur opacity-30"></div>
                  <span className="relative z-10">{opponent.avatar}</span>
                </div>
                <div>
                  <h4 className="text-base font-black text-slate-100">{opponent.username}</h4>
                  <p className="text-[10px] text-pink-400 font-extrabold uppercase tracking-widest">Rating: {opponent.rating}</p>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest animate-bounce mt-4">Entering the Arena in 2 seconds...</p>
          </motion.div>
        </div>
      )}

      {/* 3. ACTIVE ARENA STAGE */}
      {matchState === 'playing' && (
        <>
          {/* Top Header / Score Lead Tracker */}
          <div className="absolute top-0 left-0 w-full bg-[#03030c]/70 border-b border-white/5 backdrop-blur z-20 py-3.5 px-4 flex flex-col items-center">
            <div className="w-full max-w-4xl flex items-center justify-between">
              <button 
                onClick={() => navigate('/')} 
                className="p-2 bg-white/5 hover:bg-white/10 rounded-full border border-white/5 transition-all text-slate-400 hover:text-slate-200"
                aria-label="Exit Game"
              >
                <ArrowLeft size={16} />
              </button>
              
              {/* Tug-of-War Slider */}
              <div className="flex items-center gap-3">
                <span className="text-xs font-black text-blue-400 tracking-wider">YOU: {scores.p1}</span>
                <div className="w-28 md:w-44 h-2.5 bg-black/60 rounded-full overflow-hidden relative border border-white/5 shadow-inner">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-blue-500 to-pink-500 shadow-md shadow-pink-500/20"
                    animate={{ width: `${leadPercent}%` }}
                    transition={{ type: "spring", stiffness: 90 }}
                  />
                  <div className="absolute top-0 left-1/2 w-0.5 h-full bg-white/20 -translate-x-1/2" />
                </div>
                <span className="text-xs font-black text-pink-400 tracking-wider">OPP: {scores.p2}</span>
              </div>

              {/* Chat React Actions */}
              <div className="flex gap-1 bg-white/5 border border-white/10 px-2 py-1 rounded-full">
                {['👍', '😮', '🧠', '💥'].map((emo) => (
                  <button
                    key={emo}
                    onClick={() => sendEmoji(emo, true)}
                    className="hover:scale-125 transition-transform text-xs p-0.5"
                  >
                    {emo}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Dual Grid */}
          <div className="flex flex-col md:flex-row h-full w-full pt-16 z-10 relative">
            
            {/* Left Side: You */}
            <div className={`flex-1 relative transition-all duration-500 ${
              activePlayer === 1 
                ? 'bg-blue-500/5 shadow-[inset_0_0_80px_rgba(59,130,246,0.08)] border-b md:border-b-0 md:border-r border-blue-500/25' 
                : 'bg-black/40 border-b md:border-b-0 md:border-r border-white/5'
            }`}>
              <div className="absolute top-4 left-6 flex flex-col gap-1.5 z-10">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center text-xl shadow-inner">
                    {myAvatar}
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-slate-100 tracking-tight leading-none">{myUsername}</h3>
                    <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mt-0.5">Score: {scores.p1}</p>
                  </div>
                </div>

                {/* Powerups render row */}
                <div className="flex gap-1.5 mt-2">
                  {Object.entries(p1Powerups).map(([key, power]) => (
                    <button
                      key={key}
                      disabled={activePlayer !== 1 || power.used || !!answeredState}
                      onClick={() => activatePowerup(key)}
                      className={`px-2.5 py-1 rounded-lg border text-[9px] font-black uppercase tracking-wider transition-all duration-300 ${
                        power.active
                          ? 'bg-blue-500 text-white border-blue-400 animate-pulse shadow-lg shadow-blue-500/30'
                          : power.used
                          ? 'bg-black/40 border-white/5 text-slate-600 cursor-not-allowed line-through'
                          : activePlayer === 1
                          ? 'bg-[#0b0a1d] border-blue-500/20 text-blue-400 hover:border-blue-500/40 hover:scale-[1.03]'
                          : 'bg-black/30 border-white/5 text-slate-600 opacity-60 cursor-not-allowed'
                      }`}
                      title={power.desc}
                    >
                      {power.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Render Question Board */}
              {activePlayer === 1 ? (
                question ? (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center justify-center h-full max-w-md mx-auto w-full px-6"
                  >
                    <span className="bg-white/5 backdrop-blur text-[10px] font-black px-3 py-1.5 rounded-full text-pink-500 border border-white/5 uppercase tracking-wider mb-4">
                      Level {currentLevel} • {question.mode}
                    </span>

                    <h2 className="text-base md:text-lg font-black text-slate-100 text-center mb-5 tracking-tight leading-snug">
                      {question.text}
                    </h2>

                    {question.targetImage && (
                      <div className="text-5xl md:text-6xl font-bold mb-4 drop-shadow-md select-none animate-bounce">
                        {question.targetImage}
                      </div>
                    )}

                    {question.display && (
                      <div className={
                        question.mode === 'spelling' || question.mode === 'scramble'
                          ? "text-2xl md:text-3xl font-mono font-extrabold text-glow-pink text-pink-500 mb-6 tracking-widest text-center"
                          : "text-xs md:text-sm text-slate-300 bg-black/30 border border-white/5 p-4 rounded-xl mb-5 text-left leading-relaxed shadow-inner font-medium"
                      }>
                        {question.display}
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-3 w-full">
                      {question.options.map((opt, i) => {
                        const isSelected = selectedOption === opt;
                        const isCorrect = opt === question.answer;
                        const isHidden = hiddenOptions.includes(opt);

                        if (isHidden) {
                          return (
                            <div 
                              key={i} 
                              className="py-3 px-6 text-xs font-black rounded-2xl bg-black/20 border border-dashed border-white/5 text-slate-600 select-none flex items-center justify-center gap-1.5 uppercase tracking-widest"
                            >
                              🚫 Half-Out Blocked
                            </div>
                          );
                        }

                        let btnStyle = "bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10 hover:border-white/20 shadow-sm";
                        if (answeredState) {
                          if (isCorrect) {
                            btnStyle = "bg-emerald-500/25 border-emerald-500 text-emerald-300 shadow-lg shadow-emerald-500/10";
                          } else if (isSelected && !isCorrect) {
                            btnStyle = "bg-pink-500/25 border-pink-500 text-pink-300 shadow-lg shadow-pink-500/10";
                          } else {
                            btnStyle = "bg-black/30 text-slate-600 opacity-40 border-white/5";
                          }
                        }

                        return (
                          <motion.button
                            key={i}
                            whileHover={answeredState ? {} : { scale: 1.02 }}
                            whileTap={answeredState ? {} : { scale: 0.98 }}
                            onClick={() => handleAnswer(opt)}
                            disabled={!!answeredState}
                            className={`py-3.5 px-6 text-sm font-bold rounded-2xl transition-all duration-200 outline-none uppercase tracking-wide ${btnStyle}`}
                          >
                            {opt}
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-center px-4">
                    <p className="text-xs text-slate-500 font-extrabold uppercase tracking-widest animate-pulse">
                      Generating turn spell node...
                    </p>
                  </div>
                )
              ) : (
                <div className="flex flex-col items-center justify-center h-full opacity-30 select-none text-center px-4">
                  <motion.div
                    animate={{ scale: [1, 1.03, 1] }}
                    transition={{ repeat: Infinity, duration: 2.5 }}
                    className="text-lg font-black tracking-widest text-slate-500 uppercase"
                  >
                    Opponent's Active Turn...
                  </motion.div>
                </div>
              )}
            </div>

            {/* Right Side: Opponent */}
            <div className={`flex-1 relative transition-all duration-500 ${
              activePlayer === 2 
                ? 'bg-pink-500/5 shadow-[inset_0_0_80px_rgba(236,72,153,0.08)] border-pink-500/25' 
                : 'bg-black/40'
            }`}>
              <div className="absolute top-4 right-6 flex flex-col items-end gap-1.5 z-10">
                <div className="flex items-center flex-row-reverse gap-2">
                  <div className="w-9 h-9 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center text-xl shadow-inner">
                    {opponent.avatar}
                  </div>
                  <div className="text-right">
                    <h3 className="text-sm font-black text-slate-100 tracking-tight leading-none">{opponent.username}</h3>
                    <p className="text-[10px] font-bold text-pink-400 uppercase tracking-widest mt-0.5">Score: {scores.p2}</p>
                  </div>
                </div>

                {/* Powerups render row */}
                <div className="flex gap-1.5 mt-2">
                  {Object.entries(p2Powerups).map(([key, power]) => (
                    <button
                      key={key}
                      disabled
                      className={`px-2.5 py-1 rounded-lg border text-[9px] font-black uppercase tracking-wider transition-all duration-300 ${
                        power.active
                          ? 'bg-pink-500 text-white border-pink-400 animate-pulse shadow-lg shadow-pink-500/30'
                          : power.used
                          ? 'bg-black/40 border-white/5 text-slate-600 line-through'
                          : 'bg-black/30 border-white/5 text-slate-600 opacity-60'
                      }`}
                      title={power.desc}
                    >
                      {power.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Render Opponent Thinking Panel */}
              {activePlayer === 2 ? (
                <div className="flex flex-col items-center justify-center h-full max-w-md mx-auto w-full px-6 text-center space-y-4">
                  {connectionMode === 'Simulation Mode' ? (
                    oppThinking ? (
                      <div className="space-y-4">
                        <div className="w-16 h-16 rounded-full border-t-2 border-pink-500 border-r-2 border-transparent animate-spin mx-auto" />
                        <p className="text-xs font-black uppercase tracking-widest text-pink-400 animate-pulse">
                          {opponent.username} is analyzing spell node...
                        </p>
                      </div>
                    ) : (
                      question && (
                        <motion.div
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="w-full text-center space-y-4"
                        >
                          <h2 className="text-base md:text-lg font-black text-slate-100 tracking-tight leading-snug">
                            {question.text}
                          </h2>
                          <p className="text-[10px] text-pink-500 font-extrabold uppercase tracking-widest animate-pulse">
                            Submitting choice node...
                          </p>
                        </motion.div>
                      )
                    )
                  ) : (
                    <div className="space-y-4">
                      <div className="w-12 h-12 rounded-full border-2 border-pink-500/20 border-t-pink-500 animate-spin mx-auto" />
                      <p className="text-xs text-slate-400 font-extrabold uppercase tracking-widest animate-pulse">
                        Waiting for remote opponent action...
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full opacity-30 select-none text-center px-4">
                  <motion.div
                    animate={{ scale: [1, 1.03, 1] }}
                    transition={{ repeat: Infinity, duration: 2.5 }}
                    className="text-lg font-black tracking-widest text-slate-500 uppercase"
                  >
                    Waiting for P1 to submit...
                  </motion.div>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* Win Screen Overlay */}
      <AnimatePresence>
        {winner && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#03030c]/90 backdrop-blur-md flex items-center justify-center z-50 p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-[#0b0a1d]/90 border border-pink-500/20 rounded-3xl p-8 max-w-md w-full shadow-2xl text-center relative overflow-hidden"
            >
              <div className="absolute top-[-30%] left-[-30%] w-full h-full bg-pink-500/10 rounded-full blur-[80px]" />
              <Trophy className="text-pink-500 mx-auto mb-4 animate-bounce" size={70} />
              
              <h2 className="text-3xl font-black text-glow-pink tracking-tight mb-2">
                {winner === 1 ? 'Rank Achieved! 🏆' : 'Defeat! ⚔️'}
              </h2>
              <p className="text-sm text-slate-400 font-medium mb-6">
                {winner === 1 
                  ? 'You dominated your opponent and won the global duel!'
                  : 'Opponent pulled the lead by 50 points. Back to spelling camp!'}
              </p>

              {winner === 1 && currentUser && (
                <div className="mb-6 px-4 py-2.5 bg-pink-500/10 border border-pink-500/25 rounded-2xl inline-flex items-center gap-2">
                  <span className="text-xs font-black uppercase text-pink-400 tracking-wider">🏆 Earned Match Reward: +25 Points!</span>
                </div>
              )}

              <div className="bg-black/40 border border-white/5 p-5 rounded-2xl mb-8 space-y-3 text-left">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-xs text-blue-400 uppercase tracking-wider">Your Score:</span>
                  <span className="font-black text-xl text-blue-300">{scores.p1} pts</span>
                </div>
                <div className="flex justify-between items-center border-t border-white/5 pt-3">
                  <span className="font-bold text-xs text-pink-400 uppercase tracking-wider">{opponent.username}:</span>
                  <span className="font-black text-xl text-pink-300">{scores.p2} pts</span>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={resetGameSession}
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-pink-500 to-indigo-600 hover:from-pink-600 hover:to-indigo-700 text-white text-xs font-black uppercase tracking-widest rounded-xl shadow-lg transition-all"
                >
                  <RefreshCcw size={14} /> Match Again
                </button>
                <button
                  onClick={() => navigate('/')}
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 text-xs font-black uppercase tracking-widest rounded-xl transition-all"
                >
                  <Home size={14} /> Exit
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
