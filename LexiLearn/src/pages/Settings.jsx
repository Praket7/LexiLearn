import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { ArrowLeft, Volume2, Type, Eye, MessageCircle } from 'lucide-react';

export default function Settings() {
  const navigate = useNavigate();
  const { settings, setSettings } = useGame();

  const toggleSetting = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const options = [
    { key: 'tts', label: 'Text-to-Speech', desc: 'Read words aloud', icon: <Volume2 /> },
    { key: 'largeText', label: 'Large Text', desc: 'Increase global font size', icon: <Type /> },
    { key: 'highContrast', label: 'High Contrast', desc: 'Colorblind-friendly mode', icon: <Eye /> },
    { key: 'simpleLanguage', label: 'Simple Language', desc: 'Use simpler instructions', icon: <MessageCircle /> },
  ];

  return (
    <div className="flex flex-col items-center min-h-screen px-4 py-8">
      <div className="w-full max-w-2xl flex items-center mb-12">
        <button onClick={() => navigate(-1)} className="p-3 bg-white/50 hover:bg-white/80 rounded-full shadow transition-colors mr-6">
          <ArrowLeft size={28} className="text-gray-700" />
        </button>
        <h2 className="text-3xl md:text-5xl font-bold text-gray-800 tracking-tight">Accessibility</h2>
      </div>

      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-xl overflow-hidden">
        {options.map((opt, i) => (
          <div key={opt.key} className={`flex items-center justify-between p-6 ${i !== options.length - 1 ? 'border-b border-gray-100' : ''}`}>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
                {opt.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">{opt.label}</h3>
                <p className="text-gray-500">{opt.desc}</p>
              </div>
            </div>
            
            <button
              onClick={() => toggleSetting(opt.key)}
              className={`relative inline-flex h-8 w-16 items-center rounded-full transition-colors ${settings[opt.key] ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${settings[opt.key] ? 'translate-x-9' : 'translate-x-1'}`}
              />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
