import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { ArrowLeft, Sparkles, CheckCircle2, AlertTriangle, Layers, Edit3, Eye, RefreshCw, HelpCircle } from 'lucide-react';
import { diagrammingSentences, fixSentenceTasks, animatedRules } from '../utils/grammarLabData';

export default function GrammarLab() {
  const navigate = useNavigate();
  const { addXp, userData } = useGame();
  
  const [labTab, setLabTab] = useState('diagram'); // 'diagram' | 'syntax' | 'fixer' | 'animations'
  
  // ----------------------------------------
  // TAB 1: DIAGRAMMING (Drag-and-Drop / Click matching)
  // ----------------------------------------
  const [currentDiagIndex, setCurrentDiagIndex] = useState(0);
  const currentDiag = diagrammingSentences[currentDiagIndex];
  const [assignments, setAssignments] = useState({}); // { chunkIndex: slotName }
  const [selectedChunk, setSelectedChunk] = useState(null); // index of currently clicked chunk
  const [diagramChecked, setDiagramChecked] = useState(false);
  const [diagramSuccess, setDiagramSuccess] = useState(false);
  const [diagramMsg, setDiagramMsg] = useState("");

  const handleAssignSlot = (slot) => {
    if (selectedChunk === null) return;
    setAssignments(prev => ({
      ...prev,
      [selectedChunk]: slot
    }));
    setSelectedChunk(null);
    setDiagramChecked(false);
  };

  const handleCheckDiagram = () => {
    let allCorrect = true;
    let assignedCount = 0;
    
    currentDiag.chunks.forEach((chunk, idx) => {
      if (assignments[idx]) assignedCount++;
      if (assignments[idx] !== chunk.slot) {
        allCorrect = false;
      }
    });

    if (assignedCount < currentDiag.chunks.length) {
      setDiagramSuccess(false);
      setDiagramMsg("Please assign all chunks to a structural slot!");
      setDiagramChecked(true);
      return;
    }

    setDiagramSuccess(allCorrect);
    setDiagramChecked(true);

    if (allCorrect) {
      addXp(20);
      setDiagramMsg("🎉 Perfect diagramming! You categorized the syntax elements flawlessly (+20 XP!)");
    } else {
      setDiagramMsg("❌ Some chunks are misplaced. Look closely at the grammatical relationships and try again!");
    }
  };

  const handleResetDiagram = () => {
    setAssignments({});
    setSelectedChunk(null);
    setDiagramChecked(false);
    setDiagramMsg("");
  };

  const nextDiagram = () => {
    handleResetDiagram();
    setCurrentDiagIndex((currentDiagIndex + 1) % diagrammingSentences.length);
  };

  // ----------------------------------------
  // TAB 2: COLOR-CODED SYNTAX HIGHLIGHTER
  // ----------------------------------------
  const [customSentence, setCustomSentence] = useState(
    "Although Praket loves coding website code, he tests each component diligently because it prevents fatal errors."
  );
  const [highlightActive, setHighlightActive] = useState(true);
  const [activeHighlightTypes, setActiveHighlightTypes] = useState({
    noun: true,
    verb: true,
    modifier: true,
    clause: true
  });

  // Tokenize the sentence to simulate real-time syntax parsing!
  const getSyntaxTokens = (text) => {
    // A beautiful mock sentence tokenizer that identifies parts of speech for demo sentences
    const wordList = text.split(/\s+/);
    return wordList.map((word, idx) => {
      const cleanWord = word.replace(/[^a-zA-Z]/g, "").toLowerCase();
      let type = "plain";
      
      // Syntax Mapping
      if (["praket", "sofia", "website", "code", "component", "errors", "cheetah", "savanna", "prey", "computer", "memory"].includes(cleanWord)) {
        type = "noun";
      } else if (["loves", "coding", "tests", "prevents", "runs", "hunts", "crashed", "was", "overloaded"].includes(cleanWord)) {
        type = "verb";
      } else if (["diligently", "swift", "quickly", "open", "fatal", "old", "yesterday"].includes(cleanWord)) {
        type = "modifier";
      } else if (["although", "because", "when", "if"].includes(cleanWord)) {
        type = "clause";
      }

      return { word, type };
    });
  };

  // ----------------------------------------
  // TAB 3: "FIX THE SENTENCE" EDITOR
  // ----------------------------------------
  const [currentFixIndex, setCurrentFixIndex] = useState(0);
  const currentFixTask = fixSentenceTasks[currentFixIndex];
  const [editorInput, setEditorInput] = useState("");
  const [fixSubmitted, setFixSubmitted] = useState(false);
  const [fixSuccess, setFixSuccess] = useState(false);
  
  const handleCheckFix = () => {
    const cleanInput = editorInput.trim().replace(/\s+/g, " ").toLowerCase();
    const cleanModel = currentFixTask.model.trim().replace(/\s+/g, " ").toLowerCase();
    
    // Normalize punctuation differences
    const success = cleanInput === cleanModel || 
                    cleanInput.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"") === cleanModel.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"");
    
    setFixSuccess(success);
    setFixSubmitted(true);
    if (success) {
      addXp(30);
    }
  };

  const nextFixTask = () => {
    setEditorInput("");
    setFixSubmitted(false);
    setCurrentFixIndex((currentFixIndex + 1) % fixSentenceTasks.length);
  };

  // Simple diff renderer
  const renderSimpleDiff = (user, model) => {
    return (
      <div className="flex flex-col md:flex-row gap-4 mt-4">
        <div className="flex-1 bg-rose-500/10 border border-rose-500/20 p-4 rounded-2xl">
          <p className="text-[10px] uppercase font-bold text-rose-400 tracking-wider mb-1">Your Submission</p>
          <p className="text-sm font-semibold text-slate-200 line-through">{user || "[Empty]"}</p>
        </div>
        <div className="flex-1 bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-2xl">
          <p className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider mb-1">Model Answer</p>
          <p className="text-sm font-semibold text-slate-200">{model}</p>
        </div>
      </div>
    );
  };

  // ----------------------------------------
  // TAB 4: ANIMATED RULE CARDS
  // ----------------------------------------
  const [currentRuleIndex, setCurrentRuleIndex] = useState(0);
  const currentRule = animatedRules[currentRuleIndex];
  const [animStep, setAnimStep] = useState(0);

  const levelColorClass = "border-purple-500 text-purple-400 bg-purple-500/10";

  return (
    <div className="min-h-screen w-full bg-[#03030c] text-slate-100 flex flex-col relative overflow-x-hidden font-sans">
      
      {/* Drifting Space Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-900/5 rounded-full blur-[120px]" />
      </div>

      {/* Header */}
      <header className="relative w-full max-w-6xl mx-auto px-6 py-6 border-b border-white/5 flex items-center justify-between z-10">
        <button 
          onClick={() => navigate('/')} 
          className="p-2.5 bg-white/5 hover:bg-white/10 rounded-full border border-white/5 transition-all text-slate-400 hover:text-slate-200"
          aria-label="Back to Dashboard"
        >
          <ArrowLeft size={18} />
        </button>
        
        <div className="flex items-center gap-2">
          <Sparkles className="text-purple-500 animate-pulse" size={20} />
          <h1 className="text-xl md:text-2xl font-black text-slate-100 uppercase tracking-wider">Grammar Lab</h1>
        </div>

        <div className="flex items-center gap-2 bg-[#0b0a1d] border border-purple-500/20 px-4 py-1.5 rounded-full">
          <span className="text-xs font-black text-slate-300 uppercase tracking-widest">
            {userData?.username || "Student"}: <span className="text-purple-400 font-extrabold">{userData?.xp || 0} XP</span>
          </span>
        </div>
      </header>

      {/* Lab Nav Tabs */}
      <nav className="relative max-w-4xl mx-auto w-full px-6 py-6 z-10 flex gap-2 overflow-x-auto">
        {[
          { id: 'diagram', label: 'Sentence Diagramming', desc: 'Categorize clauses' },
          { id: 'syntax', label: 'Syntax Highlighter', desc: 'Highlight parts of speech' },
          { id: 'fixer', label: 'Sentence Fixer', desc: 'Real-time code check' },
          { id: 'animations', label: 'Animated Rules', desc: 'Watch comma splices' }
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setLabTab(t.id)}
            className={`flex-1 min-w-[150px] p-3 rounded-2xl border text-left transition-all duration-300 ${
              labTab === t.id
                ? 'bg-purple-500/10 border-purple-500 text-purple-300 shadow-md shadow-purple-500/5'
                : 'bg-black/30 border-white/5 text-slate-500 hover:border-white/10 hover:text-slate-300'
            }`}
          >
            <p className="text-xs font-black uppercase tracking-wider">{t.label}</p>
            <p className="text-[10px] text-slate-500 font-semibold mt-0.5">{t.desc}</p>
          </button>
        ))}
      </nav>

      {/* Main Lab Screen */}
      <main className="relative flex-1 max-w-4xl mx-auto w-full px-6 py-4 z-10 mb-12">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: DIAGRAMMING */}
          {labTab === 'diagram' && (
            <motion.div
              key="diagram"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="bg-black/30 border border-white/5 rounded-3xl p-6 md:p-8 backdrop-blur-md space-y-6"
            >
              <div className="space-y-1">
                <span className="text-[9px] uppercase font-black tracking-widest text-purple-400 bg-purple-500/10 border border-purple-500/20 px-3 py-1 rounded-full">
                  Exercise {currentDiagIndex + 1} of {diagrammingSentences.length}
                </span>
                <h2 className="text-xl md:text-2xl font-black text-slate-100 tracking-tight mt-3">
                  Drag-and-Drop Sentence Diagramming
                </h2>
                <p className="text-xs text-slate-400 font-medium">
                  Click a sentence fragment card below, then select its matching grammatical slot. Build the syntax model!
                </p>
              </div>

              {/* Full Sentence Preview */}
              <div className="bg-[#0b0a1d]/60 border border-white/5 p-4 rounded-2xl">
                <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-1">Full target sentence</p>
                <p className="text-sm font-semibold text-slate-300 leading-relaxed italic">"{currentDiag.fullSentence}"</p>
              </div>

              {/* Fragment Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {currentDiag.chunks.map((chunk, idx) => {
                  const assignedSlot = assignments[idx];
                  const isSelected = selectedChunk === idx;
                  
                  return (
                    <div
                      key={idx}
                      onClick={() => {
                        setSelectedChunk(isSelected ? null : idx);
                      }}
                      className={`p-4 rounded-2xl border text-left cursor-pointer transition-all duration-200 flex flex-col justify-between min-h-[90px] relative overflow-hidden group ${
                        isSelected 
                          ? 'border-purple-500 bg-purple-500/10 scale-[1.02] shadow-lg' 
                          : assignedSlot
                          ? 'border-emerald-500/30 bg-emerald-500/5'
                          : 'border-white/5 bg-black/40 hover:border-white/10'
                      }`}
                    >
                      <span className="text-xs font-semibold text-slate-200 group-hover:text-purple-300 transition-colors">
                        "{chunk.text}"
                      </span>

                      <div className="mt-3 flex items-center justify-between">
                        {assignedSlot ? (
                          <span className="text-[9px] uppercase font-black text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md">
                            Slot: {assignedSlot}
                          </span>
                        ) : (
                          <span className="text-[9px] uppercase font-black text-slate-500 tracking-widest">
                            {isSelected ? "Select slot below..." : "Click to assign..."}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Target Slots Row */}
              <div className="space-y-2 pt-4 border-t border-white/5">
                <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Structural Categories (Slots)</p>
                <div className="flex flex-wrap gap-2">
                  {currentDiag.slots.map((slot) => {
                    const isUsed = Object.values(assignments).includes(slot);
                    return (
                      <button
                        key={slot}
                        disabled={selectedChunk === null}
                        onClick={() => handleAssignSlot(slot)}
                        className={`py-2 px-4 rounded-xl border text-xs font-black uppercase tracking-wider transition-all ${
                          isUsed
                            ? 'bg-black/60 border-dashed border-white/5 text-slate-600 cursor-not-allowed'
                            : selectedChunk !== null
                            ? 'bg-purple-500/20 border-purple-500 text-purple-300 hover:bg-purple-500/30 hover:scale-[1.03]'
                            : 'bg-black/40 border-white/5 text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Msg dialogs */}
              {diagramMsg && (
                <div className={`p-4 rounded-2xl border text-xs font-black uppercase tracking-wider ${
                  diagramSuccess
                    ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-400'
                    : 'bg-pink-950/20 border-pink-500/30 text-pink-400'
                }`}>
                  {diagramMsg}
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-wrap gap-4 pt-2 justify-between items-center">
                <button
                  onClick={handleResetDiagram}
                  className="px-5 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-black uppercase tracking-wider text-slate-300 flex items-center gap-1.5"
                >
                  <RefreshCw size={12} /> Reset Slots
                </button>
                <div className="flex gap-3">
                  <button
                    onClick={handleCheckDiagram}
                    className="px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-xl text-xs font-black uppercase tracking-wider shadow-lg hover:from-purple-600 hover:to-indigo-700"
                  >
                    Validate Syntax Map
                  </button>
                  {diagramSuccess && (
                    <button
                      onClick={nextDiagram}
                      className="px-6 py-3 bg-emerald-500 text-white rounded-xl text-xs font-black uppercase tracking-wider hover:bg-emerald-600"
                    >
                      Next Sentence 🚀
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: SYNTAX HIGHLIGHTER */}
          {labTab === 'syntax' && (
            <motion.div
              key="syntax"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="bg-black/30 border border-white/5 rounded-3xl p-6 md:p-8 backdrop-blur-md space-y-6"
            >
              <div className="space-y-1">
                <span className="text-[9px] uppercase font-black tracking-widest text-teal-400 bg-teal-500/10 border border-teal-500/20 px-3 py-1 rounded-full">
                  Interactive Lexicon Parser
                </span>
                <h2 className="text-xl md:text-2xl font-black text-slate-100 tracking-tight mt-3">
                  Parts of Speech Syntax Colorizer
                </h2>
                <p className="text-xs text-slate-400 font-medium">
                  Toggle on/off parts of speech filters to color-code syntax structures. You can even type your own custom sentence!
                </p>
              </div>

              {/* Custom Input */}
              <div className="space-y-2">
                <label className="block text-[10px] uppercase font-black tracking-wider text-slate-500">Sentence Box</label>
                <textarea
                  value={customSentence}
                  onChange={(e) => setCustomSentence(e.target.value)}
                  className="w-full h-24 px-4 py-3 bg-black/40 border border-white/5 rounded-2xl outline-none focus:border-purple-500/50 font-medium text-sm text-slate-200 resize-none leading-relaxed"
                  placeholder="Type a custom sentence..."
                />
              </div>

              {/* Toggles Row */}
              <div className="space-y-3 pt-2">
                <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Syntax Highlight Filters</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { key: 'noun', label: '📘 Nouns', bg: 'bg-blue-500/20 border-blue-500/40 text-blue-300' },
                    { key: 'verb', label: '📕 Verbs', bg: 'bg-rose-500/20 border-rose-500/40 text-rose-300' },
                    { key: 'modifier', label: '📗 Modifiers', bg: 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300' },
                    { key: 'clause', label: '📙 Clauses', bg: 'bg-amber-500/20 border-amber-500/40 text-amber-300' }
                  ].map((filter) => {
                    const active = activeHighlightTypes[filter.key];
                    return (
                      <button
                        key={filter.key}
                        onClick={() => {
                          setActiveHighlightTypes(prev => ({
                            ...prev,
                            [filter.key]: !prev[filter.key]
                          }));
                        }}
                        className={`p-2.5 rounded-xl border text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 ${
                          active
                            ? filter.bg
                            : 'bg-black/40 border-white/5 text-slate-600 hover:border-white/10'
                        }`}
                      >
                        {filter.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Glowing Render Area */}
              <div className="bg-[#05040d] border border-white/5 p-6 rounded-2xl shadow-inner min-h-[100px] flex items-center flex-wrap gap-x-2 gap-y-3 leading-relaxed">
                {getSyntaxTokens(customSentence).map((tok, i) => {
                  const active = highlightActive && activeHighlightTypes[tok.type];
                  
                  let style = "text-slate-300 font-semibold text-base py-0.5 px-1 rounded-md transition-all";
                  if (active) {
                    if (tok.type === 'noun') style = "text-blue-300 font-extrabold bg-blue-500/10 border border-blue-500/30 scale-105 shadow-sm shadow-blue-500/5";
                    if (tok.type === 'verb') style = "text-rose-300 font-extrabold bg-rose-500/10 border border-rose-500/30 scale-105 shadow-sm shadow-rose-500/5";
                    if (tok.type === 'modifier') style = "text-emerald-300 font-extrabold bg-emerald-500/10 border border-emerald-500/30 scale-105 shadow-sm shadow-emerald-500/5";
                    if (tok.type === 'clause') style = "text-amber-300 font-extrabold bg-amber-500/10 border border-amber-500/30 scale-105 shadow-sm shadow-amber-500/5";
                  }

                  return (
                    <motion.span
                      key={i}
                      layout
                      className={style}
                    >
                      {tok.word}
                    </motion.span>
                  );
                })}
              </div>

              {/* Demo Pre-select Sentences */}
              <div className="flex gap-2 items-center flex-wrap pt-2">
                <span className="text-[10px] uppercase font-black text-slate-500 tracking-wider">Example Sentences:</span>
                {[
                  "Although Praket loves coding website code, he tests each component diligently.",
                  "The swift cheetah runs quickly across the open savanna because it hunts prey.",
                  "The old computer crashed yesterday because the memory was overloaded."
                ].map((sent, i) => (
                  <button
                    key={i}
                    onClick={() => setCustomSentence(sent)}
                    className="text-[10px] font-bold text-purple-400 bg-purple-500/5 border border-purple-500/10 px-3 py-1 rounded-full hover:bg-purple-500/10"
                  >
                    Demo {i + 1}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* TAB 3: FIX THE SENTENCE */}
          {labTab === 'fixer' && (
            <motion.div
              key="fixer"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="bg-black/30 border border-white/5 rounded-3xl p-6 md:p-8 backdrop-blur-md space-y-6"
            >
              <div className="space-y-1">
                <span className="text-[9px] uppercase font-black tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
                  Syntax Debugging Area
                </span>
                <h2 className="text-xl md:text-2xl font-black text-slate-100 tracking-tight mt-3">
                  Fix the Sentence Compiler
                </h2>
                <p className="text-xs text-slate-400 font-medium">
                  Below is a grammatically flawed sentence. Re-write the sentence correctly inside the editor box and validate!
                </p>
              </div>

              {/* Flawed block */}
              <div className="bg-rose-500/10 border border-rose-500/15 p-5 rounded-2xl flex items-start gap-3">
                <AlertTriangle className="text-rose-400 mt-0.5 shrink-0 animate-bounce" size={20} />
                <div>
                  <h4 className="text-xs font-black uppercase text-rose-400 tracking-widest mb-1">Flawed Sentence</h4>
                  <p className="text-sm font-semibold text-slate-200 leading-relaxed italic">"{currentFixTask.flawed}"</p>
                </div>
              </div>

              {/* Editor input */}
              <div className="space-y-2">
                <label className="block text-[10px] uppercase font-black tracking-wider text-slate-500">Corrected Sentence Editor</label>
                <textarea
                  value={editorInput}
                  disabled={fixSubmitted && fixSuccess}
                  onChange={(e) => setEditorInput(e.target.value)}
                  className="w-full h-24 px-4 py-3 bg-black/40 border border-white/5 rounded-2xl outline-none focus:border-emerald-500/50 font-medium text-sm text-slate-200 resize-none leading-relaxed"
                  placeholder="Type the corrected sentence here exactly..."
                />
              </div>

              {/* Diff & explanation on submit */}
              {fixSubmitted && (
                <div className="space-y-4 pt-4 border-t border-white/5">
                  <div className={`p-4 rounded-2xl border text-xs font-black uppercase tracking-wider ${
                    fixSuccess
                      ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-400'
                      : 'bg-pink-950/20 border-pink-500/30 text-pink-400'
                  }`}>
                    {fixSuccess 
                      ? "🎉 Spotless Compile! You successfully resolved all syntax violations (+30 XP!)"
                      : `❌ Syntax Errors Remain. Analyze the grammatical rule below and revise.`}
                  </div>

                  {renderSimpleDiff(editorInput, currentFixTask.model)}

                  <div className="bg-[#0b0a1d] border border-white/5 p-5 rounded-2xl space-y-2">
                    <h5 className="text-[10px] font-black text-purple-400 uppercase tracking-widest flex items-center gap-1">
                      <Layers size={12} /> Rule Governing this Case: {currentFixTask.rule}
                    </h5>
                    <p className="text-xs font-semibold text-slate-300 leading-relaxed">
                      {currentFixTask.explanation}
                    </p>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex justify-end gap-3 pt-2">
                {!fixSuccess ? (
                  <button
                    disabled={!editorInput.trim()}
                    onClick={handleCheckFix}
                    className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 disabled:opacity-40 text-white rounded-xl text-xs font-black uppercase tracking-wider shadow-lg hover:from-emerald-600 hover:to-teal-700"
                  >
                    Compile & Run Fix
                  </button>
                ) : (
                  <button
                    onClick={nextFixTask}
                    className="px-6 py-3 bg-purple-500 text-white rounded-xl text-xs font-black uppercase tracking-wider hover:bg-purple-600 shadow-lg"
                  >
                    Load Next Flawed Sentence 🚀
                  </button>
                )}
              </div>
            </motion.div>
          )}

          {/* TAB 4: ANIMATED RULE CARDS */}
          {labTab === 'animations' && (
            <motion.div
              key="animations"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="bg-black/30 border border-white/5 rounded-3xl p-6 md:p-8 backdrop-blur-md space-y-6"
            >
              <div className="space-y-1">
                <span className="text-[9px] uppercase font-black tracking-widest text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full">
                  Visual Syntax Theater
                </span>
                <h2 className="text-xl md:text-2xl font-black text-slate-100 tracking-tight mt-3">
                  Animated Grammatical Rule Cards
                </h2>
                <p className="text-xs text-slate-400 font-medium">
                  Watch looping animations explaining abstract syntax concepts using visual blocks.
                </p>
              </div>

              {/* Selector row */}
              <div className="flex gap-2 flex-wrap">
                {animatedRules.map((rule, idx) => (
                  <button
                    key={rule.id}
                    onClick={() => {
                      setCurrentRuleIndex(idx);
                      setAnimStep(0);
                    }}
                    className={`py-2 px-4 rounded-xl border text-[10px] font-black uppercase tracking-wider transition-all ${
                      currentRuleIndex === idx
                        ? 'bg-indigo-500/10 border-indigo-500 text-indigo-400'
                        : 'bg-black/40 border-white/5 text-slate-500 hover:border-white/10'
                    }`}
                  >
                    {rule.title}
                  </button>
                ))}
              </div>

              {/* Theater Canvas */}
              <div className="bg-[#04040d] border border-white/5 rounded-3xl p-8 min-h-[220px] flex flex-col justify-between items-center text-center relative overflow-hidden">
                <div className="absolute top-[-30%] left-[-20%] w-[50%] h-[120%] bg-indigo-500/5 rounded-full blur-[70px] pointer-events-none" />
                
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-500">
                  {currentRule.title} Animation
                </h4>

                {/* Looping CSS Block Display */}
                <div className="my-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
                  
                  {/* Left Block */}
                  <motion.div
                    animate={{
                      scale: animStep === 0 ? 0.95 : 1,
                      borderColor: animStep === 0 ? 'rgba(244, 63, 94, 0.4)' : 'rgba(16, 185, 129, 0.4)',
                      backgroundColor: animStep === 0 ? 'rgba(244, 63, 94, 0.05)' : 'rgba(16, 185, 129, 0.05)'
                    }}
                    className="px-5 py-3 border rounded-2xl text-xs font-bold text-slate-200 text-center w-full sm:w-auto"
                  >
                    {currentRule.steps[animStep]?.leftText}
                  </motion.div>

                  {/* Junction operator */}
                  {currentRule.steps[animStep]?.midText && (
                    <motion.div
                      key={animStep}
                      initial={{ scale: 0.5, rotate: -45 }}
                      animate={{ scale: 1.1, rotate: 0 }}
                      className={`text-xl font-black p-2 rounded-full flex items-center justify-center w-10 h-10 ${
                        animStep === 0 
                          ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                          : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      }`}
                    >
                      {currentRule.steps[animStep]?.midText}
                    </motion.div>
                  )}

                  {/* Right Block */}
                  <motion.div
                    animate={{
                      scale: animStep === 0 ? 0.95 : 1,
                      borderColor: animStep === 0 ? 'rgba(244, 63, 94, 0.4)' : 'rgba(16, 185, 129, 0.4)',
                      backgroundColor: animStep === 0 ? 'rgba(244, 63, 94, 0.05)' : 'rgba(16, 185, 129, 0.05)'
                    }}
                    className="px-5 py-3 border rounded-2xl text-xs font-bold text-slate-200 text-center w-full sm:w-auto"
                  >
                    {currentRule.steps[animStep]?.rightText}
                  </motion.div>
                </div>

                {/* Looping Info status */}
                <div className="space-y-3">
                  <div className="text-xs font-bold text-slate-300">
                    {currentRule.steps[animStep]?.status}
                  </div>
                  
                  <div className="flex gap-1.5 justify-center">
                    {currentRule.steps.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setAnimStep(i)}
                        className={`w-2.5 h-2.5 rounded-full transition-all ${
                          animStep === i ? 'bg-indigo-500 scale-125' : 'bg-white/10 hover:bg-white/20'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-[#0b0a1d] border border-white/5 p-5 rounded-2xl">
                <p className="text-xs font-semibold text-slate-400 leading-relaxed">
                  {currentRule.description}
                </p>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>
    </div>
  );
}
