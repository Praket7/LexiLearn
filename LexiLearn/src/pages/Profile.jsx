import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { ArrowLeft, User, Shield, Star, Award, LogOut, Check } from 'lucide-react';
import StudentAvatar from '../components/StudentAvatar';

export default function Profile() {
  const navigate = useNavigate();
  const { currentUser, userData, login, signup, logout, updateAvatar } = useGame();
  
  const [isLoginTab, setIsLoginTab] = useState(true);
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Avatars with unlock thresholds
  const avatars = [
    { emoji: 'LX', label: 'Lexi', cost: 0 },
    { emoji: 'ED', label: 'Edu', cost: 0 },
    { emoji: 'WD', label: 'Word', cost: 0 },
    { emoji: 'GR', label: 'Grammar', cost: 0 },
    { emoji: 'SZ', label: 'Syntax', cost: 0 },
    { emoji: 'LT', label: 'Literacy', cost: 150 },
    { emoji: 'SP', label: 'Spelling', cost: 500 },
    { emoji: 'XP', label: 'Expert', cost: 1000 },
    { emoji: 'CM', label: 'Master', cost: 2000 }
  ];

  const handleAuth = (e) => {
    e.preventDefault();
    setErrorMsg('');
    
    if (isLoginTab) {
      const res = login(usernameInput, passwordInput);
      if (res.success) {
        setUsernameInput('');
        setPasswordInput('');
      } else {
        setErrorMsg(res.message);
      }
    } else {
      const res = signup(usernameInput, passwordInput);
      if (res.success) {
        setUsernameInput('');
        setPasswordInput('');
      } else {
        setErrorMsg(res.message);
      }
    }
  };

  // Determine Rank Badge
  const getRank = (pts) => {
    if (pts < 150) return { title: "Novice Word-Finder", color: "text-green-500 bg-green-50 border-green-200" };
    if (pts < 500) return { title: "Word Warrior", color: "text-blue-500 bg-blue-50 border-blue-200" };
    if (pts < 1500) return { title: "Spelling Master", color: "text-purple-500 bg-purple-50 border-purple-200" };
    return { title: "Grand Lexicographer", color: "text-amber-600 bg-amber-50 border-amber-200" };
  };

  const rank = userData ? getRank(userData.totalPoints) : null;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-8 relative">
      {/* Top Header */}
      <div className="w-full max-w-4xl flex justify-between items-center mb-8">
        <button 
          onClick={() => navigate('/')} 
          className="p-3 bg-white/50 hover:bg-white/80 rounded-full shadow transition-colors"
          aria-label="Go Back"
        >
          <ArrowLeft size={28} className="text-gray-700" />
        </button>
        <h2 className="text-3xl md:text-5xl font-bold text-gray-800 tracking-tight">Student Profile</h2>
        <div className="w-14" /> {/* Spacer */}
      </div>

      <div className="w-full max-w-lg z-10">
        {!currentUser ? (
          /* LOGIN / SIGNUP CARD */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-100"
          >
            {/* Tabs */}
            <div className="flex bg-slate-100 p-1.5 rounded-full mb-8">
              <button
                type="button"
                onClick={() => { setIsLoginTab(true); setErrorMsg(''); }}
                className={`flex-1 py-3 font-bold rounded-full transition-all text-center ${
                  isLoginTab ? 'bg-white text-blue-600 shadow-md' : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                Log In
              </button>
              <button
                type="button"
                onClick={() => { setIsLoginTab(false); setErrorMsg(''); }}
                className={`flex-1 py-3 font-bold rounded-full transition-all text-center ${
                  !isLoginTab ? 'bg-white text-blue-600 shadow-md' : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                Sign Up
              </button>
            </div>

            <form onSubmit={handleAuth} className="space-y-6">
              <div>
                <label className="block text-sm font-extrabold text-gray-600 mb-2 uppercase tracking-wider">
                  Username
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter name"
                  value={usernameInput}
                  onChange={(e) => setUsernameInput(e.target.value)}
                  className="w-full px-5 py-4 border-2 border-slate-200 bg-white text-slate-900 rounded-2xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all font-semibold placeholder-slate-400"
                />
              </div>

              <div>
                <label className="block text-sm font-extrabold text-gray-600 mb-2 uppercase tracking-wider">
                  Password
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full px-5 py-4 border-2 border-slate-200 bg-white text-slate-900 rounded-2xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all font-semibold placeholder-slate-400"
                />
              </div>

              {errorMsg && (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  className="text-red-500 font-bold text-sm bg-red-50 border border-red-100 px-4 py-3 rounded-2xl"
                >
                  {errorMsg}
                </motion.div>
              )}

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-extrabold text-xl rounded-2xl shadow-xl hover:shadow-2xl hover:from-blue-600 hover:to-indigo-600 transition-all"
              >
                {isLoginTab ? 'Log In' : 'Create Account'}
              </motion.button>
            </form>
          </motion.div>
        ) : (
          /* LOGGED IN PROFILE CARD */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            {/* Main Stats Card */}
            <div className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-100 relative overflow-hidden">
              <div className="flex items-center gap-6 mb-6">
                <StudentAvatar avatar={userData.avatar} size="xl" />
                <div>
                  <h3 className="text-3xl font-black text-gray-800 tracking-tight leading-none">
                    {userData.username}
                  </h3>
                  <div className={`mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-black uppercase tracking-wider shadow-sm ${rank.color}`}>
                    <Award size={14} /> {rank.title}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-8 border-t border-slate-100 pt-6">
                <div className="bg-blue-50/50 border border-blue-100 p-5 rounded-2xl">
                  <p className="text-xs font-extrabold text-blue-500 uppercase tracking-widest mb-1 flex items-center gap-1">
                    <Star size={14} /> Total Score
                  </p>
                  <p className="text-3xl font-black text-blue-800">{userData.totalPoints}</p>
                </div>
                <div className="bg-purple-50/50 border border-purple-100 p-5 rounded-2xl">
                  <p className="text-xs font-extrabold text-purple-500 uppercase tracking-widest mb-1 flex items-center gap-1">
                    <Shield size={14} /> High Score
                  </p>
                  <p className="text-3xl font-black text-purple-800">{userData.highScore}</p>
                </div>
              </div>
            </div>

            {/* Avatar Unlockable Store Card */}
            <div className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-100">
              <h4 className="text-lg font-black text-gray-800 uppercase tracking-wider mb-6 flex items-center gap-2">
                🎨 Unlockable Avatars
              </h4>
              <div className="grid grid-cols-3 gap-4">
                {avatars.map((av, i) => {
                  const isUnlocked = userData.totalPoints >= av.cost;
                  const isSelected = userData.avatar === av.emoji;

                  return (
                    <motion.button
                      key={i}
                      whileHover={isUnlocked ? { scale: 1.05 } : {}}
                      whileTap={isUnlocked ? { scale: 0.95 } : {}}
                      onClick={() => isUnlocked && updateAvatar(av.emoji)}
                      className={`relative flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all select-none
                        ${isSelected 
                          ? 'border-blue-500 bg-blue-50/20' 
                          : isUnlocked 
                          ? 'border-gray-100 hover:border-gray-300 bg-white' 
                          : 'border-slate-100 bg-slate-50/50 grayscale opacity-40 cursor-not-allowed'
                        }`}
                    >
                      <div className="mb-2">
                        <StudentAvatar avatar={av.emoji} size="lg" />
                      </div>
                      <span className="text-xs font-bold text-gray-500">{av.label}</span>
                      
                      {!isUnlocked && (
                        <span className="absolute bottom-1 bg-gray-500 text-[9px] font-black text-white px-1.5 py-0.5 rounded-full tracking-tighter uppercase">
                          {av.cost} pts
                        </span>
                      )}

                      {isSelected && (
                        <div className="absolute -top-1.5 -right-1.5 bg-blue-500 text-white p-1 rounded-full shadow border-2 border-white">
                          <Check size={10} strokeWidth={4} />
                        </div>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Logout button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={logout}
              className="w-full flex items-center justify-center gap-2 py-4 bg-slate-100 hover:bg-slate-200 text-red-600 font-extrabold text-lg rounded-2xl transition-all shadow-sm"
            >
              <LogOut size={20} /> Log Out
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
