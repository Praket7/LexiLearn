import { createContext, useContext, useState, useEffect } from 'react';

const GameContext = createContext();

export const useGame = () => useContext(GameContext);

// Helper: build a fresh conceptMastery object starting at 0
const freshMastery = () => ({
  commaUsage:  { score: 0, count: 0, correct: 0 },
  clauses:     { score: 0, count: 0, correct: 0 },
  pronouns:    { score: 0, count: 0, correct: 0 },
  verbTense:   { score: 0, count: 0, correct: 0 },
  parallelism: { score: 0, count: 0, correct: 0 },
});

// Helper: ensure all modern keys exist on a user object (migration)
const migrateUser = (user) => {
  let dirty = false;
  const ensure = (key, val) => { if (user[key] === undefined) { user[key] = val; dirty = true; } };
  ensure('xp', 0);
  ensure('level', 1);
  ensure('badges', []);
  ensure('avatar', 'LX');
  ensure('avatarFrame', 'none');
  ensure('unlockedAvatars', ['LX']);
  ensure('unlockedFrames', ['none']);
  ensure('loginStreak', 1);
  ensure('lastLoginDate', new Date().toISOString().split('T')[0]);
  ensure('dailyGoalXp', 50);
  ensure('dailyXpEarned', 0);
  ensure('elo', 1000);
  ensure('matchWins', 0);
  ensure('matchLosses', 0);
  ensure('totalPoints', 0);
  ensure('highScore', 0);
  if (!user.conceptMastery) { user.conceptMastery = freshMastery(); dirty = true; }
  if (!user.questionStats) { user.questionStats = { commaCorrectCount: 0, clauseCorrectCount: 0 }; dirty = true; }
  return dirty;
};

export const GameProvider = ({ children }) => {
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [level, setLevel] = useState(1);
  const [settings, setSettings] = useState({
    tts: false, largeText: false, highContrast: false, simpleLanguage: false,
  });
  const [results, setResults] = useState({ correct: 0, incorrect: 0, total: 0, maxStreak: 0 });

  // Restore session from localStorage on mount
  const [currentUser, setCurrentUser] = useState(() => {
    return localStorage.getItem('lexilearn_current_user') || null;
  });

  const [userData, setUserData] = useState(() => {
    const username = localStorage.getItem('lexilearn_current_user');
    if (!username) return null;
    const users = JSON.parse(localStorage.getItem('lexilearn_users') || '{}');
    return users[username] || null;
  });

  const [highScore, setHighScore] = useState(() => {
    return parseInt(localStorage.getItem('lexilearn_highscore')) || 0;
  });

  // Check login streak whenever user changes
  useEffect(() => {
    if (currentUser && userData) checkLoginStreak();
  }, [currentUser]);

  const checkLoginStreak = () => {
    const users = JSON.parse(localStorage.getItem('lexilearn_users') || '{}');
    const user = users[currentUser];
    if (!user) return;

    const todayStr = new Date().toISOString().split('T')[0];
    const lastLogin = user.lastLoginDate;

    if (!lastLogin) {
      user.lastLoginDate = todayStr;
      user.loginStreak = 1;
    } else if (lastLogin !== todayStr) {
      const diff = Math.ceil(
        Math.abs(new Date(todayStr) - new Date(lastLogin)) / (1000 * 60 * 60 * 24)
      );
      user.loginStreak = diff === 1 ? (user.loginStreak || 0) + 1 : 1;
      user.lastLoginDate = todayStr;
    }

    if ((user.loginStreak || 0) >= 7 && !user.badges.includes('Streak Master')) {
      user.badges.push('Streak Master');
    }

    // Reset daily XP if it's a new day
    if (user.lastXpDate !== todayStr) {
      user.dailyXpEarned = 0;
      user.lastXpDate = todayStr;
    }

    users[currentUser] = user;
    localStorage.setItem('lexilearn_users', JSON.stringify(users));
    setUserData({ ...user });
  };

  const resetGame = () => {
    setScore(0);
    setStreak(0);
    setResults({ correct: 0, incorrect: 0, total: 0, maxStreak: 0 });
  };

  // ── AUTH ─────────────────────────────────────────────────────────────────

  const signup = (username, password) => {
    const users = JSON.parse(localStorage.getItem('lexilearn_users') || '{}');
    const lowerUser = username.toLowerCase().trim();
    if (!lowerUser || !password) return { success: false, message: 'Please enter valid details' };
    if (users[lowerUser]) return { success: false, message: 'Username already exists' };

    const todayStr = new Date().toISOString().split('T')[0];
    const newUser = {
      username: username.trim(),
      password,
      totalPoints: 0,
      highScore: 0,
      xp: 0,
      level: 1,
      badges: [],
      avatar: 'LX',
      avatarFrame: 'none',
      unlockedAvatars: ['LX'],
      unlockedFrames: ['none'],
      loginStreak: 1,
      lastLoginDate: todayStr,
      lastXpDate: todayStr,
      dailyGoalXp: 50,
      dailyXpEarned: 0,
      elo: 1000,
      matchWins: 0,
      matchLosses: 0,
      conceptMastery: freshMastery(),
      questionStats: { commaCorrectCount: 0, clauseCorrectCount: 0 },
    };

    users[lowerUser] = newUser;
    localStorage.setItem('lexilearn_users', JSON.stringify(users));
    localStorage.setItem('lexilearn_current_user', lowerUser);
    setCurrentUser(lowerUser);
    setUserData(newUser);
    return { success: true };
  };

  const login = (username, password) => {
    const users = JSON.parse(localStorage.getItem('lexilearn_users') || '{}');
    const lowerUser = username.toLowerCase().trim();
    if (!users[lowerUser] || users[lowerUser].password !== password) {
      return { success: false, message: 'Invalid username or password' };
    }

    const user = users[lowerUser];
    const dirty = migrateUser(user);
    if (dirty) {
      users[lowerUser] = user;
      localStorage.setItem('lexilearn_users', JSON.stringify(users));
    }

    localStorage.setItem('lexilearn_current_user', lowerUser);
    setCurrentUser(lowerUser);
    setUserData({ ...user });

    if (user.highScore > highScore) {
      setHighScore(user.highScore);
      localStorage.setItem('lexilearn_highscore', user.highScore);
    }

    return { success: true };
  };

  const logout = () => {
    // Only remove the session pointer — never delete the users object
    localStorage.removeItem('lexilearn_current_user');
    setCurrentUser(null);
    setUserData(null);
  };

  // ── XP & LEVELING ────────────────────────────────────────────────────────

  const addXp = (amount) => {
    if (!currentUser) return;
    const users = JSON.parse(localStorage.getItem('lexilearn_users') || '{}');
    const user = users[currentUser];
    if (!user) return;

    user.xp = (user.xp || 0) + amount;
    user.dailyXpEarned = (user.dailyXpEarned || 0) + amount;

    // Scaling XP thresholds: Level N requires N*200 XP
    let lvl = 1;
    let xpLeft = user.xp;
    let threshold = 200;
    while (xpLeft >= threshold) {
      xpLeft -= threshold;
      lvl++;
      threshold = lvl * 200;
    }
    user.level = lvl;

    users[currentUser] = user;
    localStorage.setItem('lexilearn_users', JSON.stringify(users));
    setUserData({ ...user });
  };

  // ── ADAPTIVE LEARNING ────────────────────────────────────────────────────

  const updateConceptMastery = (concept, isCorrect, responseTimeMs = 5000) => {
    if (!currentUser) return;
    const users = JSON.parse(localStorage.getItem('lexilearn_users') || '{}');
    const user = users[currentUser];
    if (!user) return;

    if (!user.conceptMastery) user.conceptMastery = freshMastery();

    const mastery = user.conceptMastery[concept] || { score: 0, count: 0, correct: 0 };
    mastery.count = (mastery.count || 0) + 1;

    // Score shift: correct+fast = +11, correct+slow = +8, wrong+fast = -6, wrong+slow = -8
    let shift = isCorrect ? 8 : -6;
    if (isCorrect && responseTimeMs < 4000) shift += 3;
    if (!isCorrect && responseTimeMs > 12000) shift -= 2;
    if (isCorrect) mastery.correct = (mastery.correct || 0) + 1;

    mastery.score = Math.max(0, Math.min(100, (mastery.score || 0) + shift));
    user.conceptMastery[concept] = mastery;

    // Badge tracking
    if (!user.questionStats) user.questionStats = { commaCorrectCount: 0, clauseCorrectCount: 0 };
    if (isCorrect) {
      if (concept === 'commaUsage') {
        user.questionStats.commaCorrectCount = (user.questionStats.commaCorrectCount || 0) + 1;
        if (user.questionStats.commaCorrectCount >= 100 && !user.badges.includes('Comma Commander')) {
          user.badges.push('Comma Commander');
        }
      }
      if (concept === 'clauses') {
        user.questionStats.clauseCorrectCount = (user.questionStats.clauseCorrectCount || 0) + 1;
        if (user.questionStats.clauseCorrectCount >= 50 && !user.badges.includes('Clause Crusher')) {
          user.badges.push('Clause Crusher');
        }
      }
    }

    users[currentUser] = user;
    localStorage.setItem('lexilearn_users', JSON.stringify(users));
    setUserData({ ...user });
  };

  // ── ELO ─────────────────────────────────────────────────────────────────

  const updateMatchElo = (outcome, opponentRating = 1000) => {
    if (!currentUser) return { ratingChange: 0 };
    const users = JSON.parse(localStorage.getItem('lexilearn_users') || '{}');
    const user = users[currentUser];
    if (!user) return { ratingChange: 0 };

    const myRating = user.elo || 1000;
    const K = 32;
    const expected = 1 / (1 + Math.pow(10, (opponentRating - myRating) / 400));
    const actual = outcome === 'win' ? 1 : outcome === 'lose' ? 0 : 0.5;
    const change = Math.round(K * (actual - expected));

    user.elo = Math.max(100, myRating + change);
    if (outcome === 'win') user.matchWins = (user.matchWins || 0) + 1;
    if (outcome === 'lose') user.matchLosses = (user.matchLosses || 0) + 1;

    users[currentUser] = user;
    localStorage.setItem('lexilearn_users', JSON.stringify(users));
    setUserData({ ...user });
    return { ratingChange: change };
  };

  // ── SCORE & POINTS ───────────────────────────────────────────────────────

  const saveGameScore = (finalScore) => {
    if (finalScore > highScore) {
      setHighScore(finalScore);
      localStorage.setItem('lexilearn_highscore', finalScore);
    }
    if (currentUser) {
      const users = JSON.parse(localStorage.getItem('lexilearn_users') || '{}');
      const user = users[currentUser];
      if (!user) return;
      user.totalPoints = (user.totalPoints || 0) + finalScore;
      if (finalScore > (user.highScore || 0)) user.highScore = finalScore;
      users[currentUser] = user;
      localStorage.setItem('lexilearn_users', JSON.stringify(users));
      setUserData({ ...user });
    }
  };

  const addScore = (points, isCorrect) => {
    if (isCorrect) {
      setScore(prev => prev + points);
      setStreak(prev => {
        const ns = prev + 1;
        setResults(r => ({ ...r, maxStreak: Math.max(r.maxStreak, ns), correct: r.correct + 1, total: r.total + 1 }));
        return ns;
      });
    } else {
      setStreak(0);
      setResults(r => ({ ...r, incorrect: r.incorrect + 1, total: r.total + 1 }));
    }
  };

  // ── AVATAR / FRAME ───────────────────────────────────────────────────────

  const updateAvatar = (avatar) => {
    if (!currentUser) return;
    const users = JSON.parse(localStorage.getItem('lexilearn_users') || '{}');
    const user = users[currentUser];
    if (!user) return;
    user.avatar = avatar;
    if (!user.unlockedAvatars) user.unlockedAvatars = ['LX'];
    if (!user.unlockedAvatars.includes(avatar)) user.unlockedAvatars.push(avatar);
    users[currentUser] = user;
    localStorage.setItem('lexilearn_users', JSON.stringify(users));
    setUserData({ ...user });
  };

  const updateFrame = (frame) => {
    if (!currentUser) return;
    const users = JSON.parse(localStorage.getItem('lexilearn_users') || '{}');
    users[currentUser].avatarFrame = frame;
    localStorage.setItem('lexilearn_users', JSON.stringify(users));
    setUserData({ ...users[currentUser] });
  };

  const purchaseAvatar = (avatar, cost) => {
    if (!currentUser) return { success: false, message: 'Please log in to purchase items!' };
    const users = JSON.parse(localStorage.getItem('lexilearn_users') || '{}');
    const user = users[currentUser];
    if (!user.unlockedAvatars) user.unlockedAvatars = ['LX'];
    if (user.unlockedAvatars.includes(avatar)) return { success: false, message: 'Already unlocked!' };
    if ((user.totalPoints || 0) < cost) return { success: false, message: `Need ${cost - user.totalPoints} more points.` };
    user.totalPoints -= cost;
    user.unlockedAvatars.push(avatar);
    users[currentUser] = user;
    localStorage.setItem('lexilearn_users', JSON.stringify(users));
    setUserData({ ...user });
    return { success: true };
  };

  const purchaseFrame = (frame, cost) => {
    if (!currentUser) return { success: false, message: 'Please log in!' };
    const users = JSON.parse(localStorage.getItem('lexilearn_users') || '{}');
    const user = users[currentUser];
    if (!user.unlockedFrames) user.unlockedFrames = ['none'];
    if (user.unlockedFrames.includes(frame)) return { success: false, message: 'Already unlocked!' };
    if ((user.totalPoints || 0) < cost) return { success: false, message: `Need ${cost - user.totalPoints} more points.` };
    user.totalPoints -= cost;
    user.unlockedFrames.push(frame);
    users[currentUser] = user;
    localStorage.setItem('lexilearn_users', JSON.stringify(users));
    setUserData({ ...user });
    return { success: true };
  };

  const unlockBadge = (badgeName) => {
    if (!currentUser) return;
    const users = JSON.parse(localStorage.getItem('lexilearn_users') || '{}');
    const user = users[currentUser];
    if (user && !user.badges.includes(badgeName)) {
      user.badges.push(badgeName);
      users[currentUser] = user;
      localStorage.setItem('lexilearn_users', JSON.stringify(users));
      setUserData({ ...user });
    }
  };

  // Utility: get all users sorted by totalPoints (for leaderboard)
  const getLeaderboard = () => {
    const users = JSON.parse(localStorage.getItem('lexilearn_users') || '{}');
    return Object.values(users)
      .sort((a, b) => (b.totalPoints || 0) - (a.totalPoints || 0))
      .slice(0, 20);
  };

  return (
    <GameContext.Provider
      value={{
        score, highScore, streak, level, setLevel,
        settings, setSettings,
        results, resetGame, addScore,
        currentUser, userData,
        signup, login, logout,
        updateAvatar, updateFrame,
        purchaseAvatar, purchaseFrame,
        saveGameScore, addXp,
        updateConceptMastery, updateMatchElo,
        unlockBadge, getLeaderboard,
      }}
    >
      <div className={`${settings.largeText ? 'text-xl' : 'text-base'} ${settings.highContrast ? 'contrast-125' : ''}`}>
        {children}
      </div>
    </GameContext.Provider>
  );
};
