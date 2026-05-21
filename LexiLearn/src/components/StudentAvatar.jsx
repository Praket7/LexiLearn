import React from 'react';

export default function StudentAvatar({ avatar = 'LX', size = 'md' }) {
  const containerClasses = `relative flex items-center justify-center rounded-2xl bg-slate-950 border shadow-inner overflow-hidden shrink-0 select-none ${
    size === 'lg' 
      ? 'w-16 h-16' 
      : size === 'xl'
      ? 'w-24 h-24 rounded-3xl border-2'
      : size === 'sm'
      ? 'w-8 h-8 rounded-lg'
      : 'w-12 h-12'
  }`;

  const renderSVG = () => {
    switch (String(avatar).toUpperCase()) {
      case 'LX':
        return (
          <div className={`${containerClasses} border-purple-500/30`}>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.15),transparent_70%)] animate-pulse" />
            <svg viewBox="0 0 100 100" className="w-[85%] h-[85%] relative z-10">
              <line x1="50" y1="20" x2="50" y2="5" stroke="#a855f7" strokeWidth="4" strokeLinecap="round" />
              <circle cx="50" cy="5" r="5" fill="#f472b6" />
              <rect x="15" y="20" width="70" height="60" rx="15" fill="#1e1b4b" stroke="#a855f7" strokeWidth="4" />
              <circle cx="35" cy="45" r="8" fill="#22d3ee" className="animate-pulse" />
              <circle cx="35" cy="45" r="3" fill="#ffffff" />
              <circle cx="65" cy="45" r="8" fill="#22d3ee" className="animate-pulse" />
              <circle cx="65" cy="45" r="3" fill="#ffffff" />
              <rect x="35" y="62" width="30" height="8" rx="4" fill="#a855f7" />
              <line x1="38" y1="66" x2="62" y2="66" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
        );

      case 'ED':
        return (
          <div className={`${containerClasses} border-teal-500/30`}>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(20,184,166,0.15),transparent_70%)]" />
            <svg viewBox="0 0 100 100" className="w-[85%] h-[85%] relative z-10">
              <circle cx="50" cy="50" r="40" fill="#0d2429" stroke="#14b8a6" strokeWidth="3" />
              <polygon points="50,22 80,38 50,54 20,38" fill="#14b8a6" opacity="0.8" />
              <rect x="42" y="54" width="16" height="15" fill="#0f766e" stroke="#14b8a6" strokeWidth="2" />
              <path d="M70,40 L70,62 C70,66 67,68 64,68" fill="none" stroke="#22d3ee" strokeWidth="3" />
              <circle cx="64" cy="68" r="4" fill="#22d3ee" />
            </svg>
          </div>
        );

      case 'WD':
        return (
          <div className={`${containerClasses} border-pink-500/30`}>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.15),transparent_70%)]" />
            <svg viewBox="0 0 100 100" className="w-[85%] h-[85%] relative z-10">
              <polygon points="50,15 82,45 50,85 18,45" fill="#4c0519" stroke="#ec4899" strokeWidth="4" />
              <polygon points="50,25 72,45 50,75 28,45" fill="#f43f5e" opacity="0.6" />
              <line x1="50" y1="15" x2="50" y2="85" stroke="#fda4af" strokeWidth="2" />
              <line x1="18" y1="45" x2="82" y2="45" stroke="#fda4af" strokeWidth="2" />
              <circle cx="50" cy="45" r="5" fill="#ffffff" />
            </svg>
          </div>
        );

      case 'GR':
        return (
          <div className={`${containerClasses} border-amber-500/30`}>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.15),transparent_70%)]" />
            <svg viewBox="0 0 100 100" className="w-[85%] h-[85%] relative z-10">
              <rect x="15" y="15" width="70" height="70" rx="12" fill="#2d1c0c" stroke="#f59e0b" strokeWidth="3" />
              <circle cx="50" cy="30" r="7" fill="#f59e0b" />
              <line x1="50" y1="30" x2="30" y2="50" stroke="#f59e0b" strokeWidth="2" />
              <line x1="50" y1="30" x2="70" y2="50" stroke="#f59e0b" strokeWidth="2" />
              <circle cx="30" cy="50" r="7" fill="#fbbf24" />
              <circle cx="70" cy="50" r="7" fill="#fbbf24" />
              <line x1="30" y1="50" x2="20" y2="70" stroke="#fbbf24" strokeWidth="2" />
              <line x1="30" y1="50" x2="40" y2="70" stroke="#fbbf24" strokeWidth="2" />
              <circle cx="20" cy="70" r="5" fill="#ffffff" />
              <circle cx="40" cy="70" r="5" fill="#ffffff" />
            </svg>
          </div>
        );

      case 'SZ':
        return (
          <div className={`${containerClasses} border-blue-500/30`}>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.15),transparent_70%)]" />
            <svg viewBox="0 0 100 100" className="w-[85%] h-[85%] relative z-10">
              <circle cx="50" cy="50" r="40" fill="#081e3a" stroke="#3b82f6" strokeWidth="3" />
              <path d="M 32,30 Q 22,30 22,50 Q 22,70 32,70" fill="none" stroke="#60a5fa" strokeWidth="4" strokeLinecap="round" />
              <path d="M 68,30 Q 78,30 78,50 Q 78,70 68,70" fill="none" stroke="#60a5fa" strokeWidth="4" strokeLinecap="round" />
              <rect x="40" y="40" width="20" height="20" rx="4" fill="#1d4ed8" stroke="#3b82f6" strokeWidth="3" />
              <circle cx="50" cy="50" r="4" fill="#ffffff" />
            </svg>
          </div>
        );

      case 'LT':
        return (
          <div className={`${containerClasses} border-emerald-500/30`}>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.15),transparent_70%)]" />
            <svg viewBox="0 0 100 100" className="w-[85%] h-[85%] relative z-10">
              <rect x="20" y="15" width="60" height="70" rx="8" fill="#062f1c" stroke="#10b981" strokeWidth="3" />
              <path d="M 35,25 Q 50,35 65,25" fill="none" stroke="#10b981" strokeWidth="3" />
              <path d="M 35,45 Q 50,55 65,45" fill="none" stroke="#10b981" strokeWidth="3" />
              <path d="M 35,65 Q 50,75 65,65" fill="none" stroke="#10b981" strokeWidth="3" />
              <path d="M 65,25 Q 50,35 35,45 Q 50,55 65,65" fill="none" stroke="#34d399" strokeWidth="2" strokeDasharray="3,3" />
              <circle cx="50" cy="30" r="3" fill="#ffffff" />
              <circle cx="50" cy="50" r="3" fill="#ffffff" />
              <circle cx="50" cy="70" r="3" fill="#ffffff" />
            </svg>
          </div>
        );

      case 'SP':
        return (
          <div className={`${containerClasses} border-yellow-500/30`}>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.15),transparent_70%)]" />
            <svg viewBox="0 0 100 100" className="w-[85%] h-[85%] relative z-10">
              <polygon points="50,10 63,38 93,38 69,57 78,87 50,68 22,87 31,57 7,38 37,38" fill="#fbbf24" stroke="#d97706" strokeWidth="3" />
              <polygon points="50,22 58,42 78,42 62,55 68,76 50,62 32,76 38,55 22,42 42,42" fill="#ffffff" opacity="0.5" />
              <circle cx="50" cy="50" r="5" fill="#d97706" />
            </svg>
          </div>
        );

      case 'XP':
      case 'EP':
        return (
          <div className={`${containerClasses} border-red-500/30`}>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.15),transparent_70%)]" />
            <svg viewBox="0 0 100 100" className="w-[85%] h-[85%] relative z-10">
              <rect x="15" y="20" width="70" height="60" rx="20" fill="#1a0505" stroke="#ef4444" strokeWidth="4" />
              <rect x="20" y="38" width="60" height="15" rx="5" fill="#7f1d1d" stroke="#f87171" strokeWidth="2" />
              <line x1="25" y1="45" x2="75" y2="45" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" className="animate-pulse" />
              <circle cx="28" cy="28" r="3" fill="#ef4444" />
              <circle cx="72" cy="28" r="3" fill="#ef4444" />
            </svg>
          </div>
        );

      case 'CM':
      case 'GC':
        return (
          <div className={`${containerClasses} border-amber-500/50`}>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.2),transparent_70%)]" />
            <svg viewBox="0 0 100 100" className="w-[85%] h-[85%] relative z-10">
              <circle cx="50" cy="50" r="40" fill="#312e81" stroke="#fbbf24" strokeWidth="4" />
              <polygon points="25,65 25,35 37,48 50,30 63,48 75,35 75,65" fill="#fbbf24" stroke="#d97706" strokeWidth="2" />
              <circle cx="25" cy="32" r="3.5" fill="#ffffff" />
              <circle cx="50" cy="26" r="4.5" fill="#ffffff" />
              <circle cx="75" cy="32" r="3.5" fill="#ffffff" />
              <rect x="35" y="58" width="30" height="4" rx="2" fill="#ffffff" opacity="0.8" />
            </svg>
          </div>
        );

      case 'AI':
        return (
          <div className={`${containerClasses} border-blue-500/30`}>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.15),transparent_70%)]" />
            <svg viewBox="0 0 100 100" className="w-[85%] h-[85%] relative z-10">
              <rect x="20" y="20" width="60" height="60" rx="10" fill="#0f172a" stroke="#3b82f6" strokeWidth="3" />
              <rect x="30" y="35" width="40" height="20" rx="5" fill="#1e293b" stroke="#60a5fa" strokeWidth="2" />
              <circle cx="40" cy="45" r="4" fill="#38bdf8" className="animate-pulse" />
              <circle cx="60" cy="45" r="4" fill="#38bdf8" className="animate-pulse" />
              <line x1="35" y1="65" x2="65" y2="65" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>
        );

      case 'SW':
        return (
          <div className={`${containerClasses} border-indigo-500/30`}>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.15),transparent_70%)]" />
            <svg viewBox="0 0 100 100" className="w-[85%] h-[85%] relative z-10">
              <polygon points="50,15 80,25 80,55 50,85 20,55 20,25" fill="#1e1b4b" stroke="#6366f1" strokeWidth="4" />
              <polygon points="50,25 70,32 70,50 50,72 30,50 30,32" fill="#4338ca" opacity="0.6" />
              <circle cx="50" cy="48" r="6" fill="#ffffff" />
            </svg>
          </div>
        );

      case 'LS':
        return (
          <div className={`${containerClasses} border-purple-500/30`}>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.15),transparent_70%)]" />
            <svg viewBox="0 0 100 100" className="w-[85%] h-[85%] relative z-10">
              <circle cx="50" cy="50" r="38" fill="#180026" stroke="#c084fc" strokeWidth="3" />
              <polygon points="50,20 62,45 88,45 67,60 75,85 50,70 25,85 33,60 12,45 38,45" fill="#a855f7" opacity="0.7" />
              <circle cx="50" cy="50" r="10" fill="#f472b6" opacity="0.4" className="animate-ping" />
              <circle cx="50" cy="50" r="5" fill="#ffffff" />
            </svg>
          </div>
        );

      default:
        // Generic monogram backup
        return (
          <div className={`${containerClasses} border-white/10`}>
            <span className="text-xl font-black font-mono text-slate-300 uppercase tracking-widest">{avatar}</span>
          </div>
        );
    }
  };

  return renderSVG();
}
