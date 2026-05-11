/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Timer, 
  ChevronRight, 
  RotateCcw, 
  Trophy as TrophyIcon, 
  Settings, 
  Moon, 
  Sun,
  List as LeaderboardIcon,
  Play,
  Lightbulb,
  Award,
  Users
} from 'lucide-react';
import { CRICKET_QUESTIONS, DID_YOU_KNOW_FACTS } from './data/questions';
import { Difficulty, Question, PlayerScore, QuizState } from './types';

// Credit component for ABHINAY CHARY
const BrandCredit = ({ isBig = false }: { isBig?: boolean }) => (
  <div className={`text-center w-full mb-4 ${isBig ? 'py-4' : 'py-2'}`}>
    <p className={`text-[10px] font-black uppercase tracking-[0.4em] ${isBig ? 'text-slate-400' : 'text-blue-500/60'} mb-1`}>
      MADE BY
    </p>
    <h2 className={`${isBig ? 'text-3xl' : 'text-xl'} font-black italic tracking-tighter bg-gradient-to-r from-blue-600 via-green-500 to-blue-700 bg-clip-text text-transparent drop-shadow-sm`}>
      ABHINAY CHARY
    </h2>
  </div>
);

// Sound effects simulation (visual feedback is primary)
const useQuizSounds = () => {
  const playCorrect = () => {
    // In a real app, we'd use new Audio('/correct.mp3').play()
    console.log('Correct sound played');
  };
  const playWrong = () => {
    console.log('Wrong sound played');
  };
  return { playCorrect, playWrong };
};

const CricketDecoration = () => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
    {/* Bat */}
    <div className="absolute top-20 -left-10 text-slate-400 dark:text-slate-600 animate-float-slow opacity-20 transform -rotate-12">
      <svg width="140" height="140" viewBox="0 0 100 100" fill="currentColor">
        <rect x="45" y="5" width="10" height="35" rx="2" />
        <path d="M35 40 h30 v50 c0 5 -5 10 -10 10 h-10 c-5 0 -10 -5 -10 -10 z" />
      </svg>
    </div>
    {/* Ball */}
    <div className="absolute top-1/3 -right-8 text-red-600 animate-float-fast opacity-20">
      <svg width="80" height="80" viewBox="0 0 100 100" fill="currentColor">
        <circle cx="50" cy="50" r="40" />
        <path d="M20 50 Q50 30 80 50" fill="none" stroke="white" strokeWidth="4" opacity="0.5" />
        <path d="M20 50 Q50 70 80 50" fill="none" stroke="white" strokeWidth="4" opacity="0.5" />
      </svg>
    </div>
    {/* Wickets */}
    <div className="absolute bottom-10 right-10 text-slate-400 dark:text-slate-600 rotate-12 opacity-20">
      <svg width="100" height="100" viewBox="0 0 100 100" fill="currentColor">
        <rect x="25" y="20" width="4" height="75" rx="1" />
        <rect x="48" y="20" width="4" height="75" rx="1" />
        <rect x="71" y="20" width="4" height="75" rx="1" />
        <rect x="22" y="15" width="28" height="3" rx="1" />
        <rect x="50" y="15" width="28" height="3" rx="1" />
      </svg>
    </div>
  </div>
);

export default function App() {
  const [gameState, setGameState] = useState<'home' | 'quiz' | 'finished' | 'leaderboard'>('home');
  const [difficulty, setDifficulty] = useState<Difficulty>('Easy');
  const [quiz, setQuiz] = useState<QuizState>({
    currentQuestionIndex: 0,
    score: 0,
    isFinished: false,
    timeLeft: 15,
    selectedOption: null,
    history: [],
    questions: [],
    difficulty: 'Easy'
  });
  const [darkMode, setDarkMode] = useState(false);
  const [playerName, setPlayerName] = useState('');
  const [showFact, setShowFact] = useState(false);
  const { playCorrect, playWrong } = useQuizSounds();

  // Load leaderboard from localStorage
  useEffect(() => {
    const savedScores = localStorage.getItem('cricket_quiz_leaderboard');
    if (savedScores) {
      setQuiz(prev => ({ ...prev, history: JSON.parse(savedScores) }));
    }
  }, []);

  // Theme support
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const startQuiz = useCallback(() => {
    const filteredQuestions = CRICKET_QUESTIONS.filter(q => q.difficulty === difficulty);
    const randomizedQuestions = [...filteredQuestions].sort(() => Math.random() - 0.5);
    
    setQuiz(prev => ({
      ...prev,
      currentQuestionIndex: 0,
      score: 0,
      isFinished: false,
      timeLeft: 15,
      selectedOption: null,
      questions: randomizedQuestions,
      difficulty: difficulty
    }));
    setGameState('quiz');
  }, [difficulty]);

  useEffect(() => {
    let timer: number;
    if (gameState === 'quiz' && quiz.timeLeft > 0 && !quiz.selectedOption) {
      timer = window.setInterval(() => {
        setQuiz(prev => ({ ...prev, timeLeft: prev.timeLeft - 1 }));
      }, 1000);
    } else if (quiz.timeLeft === 0 && !quiz.selectedOption) {
      handleAnswer(''); // Timeout as wrong answer
    }
    return () => clearInterval(timer);
  }, [gameState, quiz.timeLeft, quiz.selectedOption]);

  const handleAnswer = (option: string) => {
    if (quiz.selectedOption) return;

    const currentQuestion = quiz.questions[quiz.currentQuestionIndex];
    const isCorrect = option === currentQuestion.correctAnswer;
    
    if (isCorrect) {
      playCorrect();
    } else {
      playWrong();
    }

    setQuiz(prev => ({
      ...prev,
      selectedOption: option,
      score: isCorrect ? prev.score + (difficulty === 'Easy' ? 10 : difficulty === 'Medium' ? 20 : 30) : prev.score
    }));

    // Wait a bit before showing fact (after answer comparison)
    setTimeout(() => {
      setShowFact(true);
    }, 1000);
  };

  const nextQuestion = () => {
    setShowFact(false);
    if (quiz.currentQuestionIndex + 1 < quiz.questions.length) {
      setQuiz(prev => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1,
        selectedOption: null,
        timeLeft: 15
      }));
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    const finalScore: PlayerScore = {
      name: playerName || 'Anonymous Player',
      score: quiz.score,
      date: new Date().toLocaleDateString(),
      difficulty: quiz.difficulty
    };

    const newHistory = [...quiz.history, finalScore].sort((a, b) => b.score - a.score).slice(0, 5);
    localStorage.setItem('cricket_quiz_leaderboard', JSON.stringify(newHistory));
    
    setQuiz(prev => ({ ...prev, history: newHistory, isFinished: true }));
    setGameState('finished');
  };

  const restart = () => {
    setGameState('home');
    setShowFact(false);
  };

  const randomFact = useMemo(() => {
    return DID_YOU_KNOW_FACTS[Math.floor(Math.random() * DID_YOU_KNOW_FACTS.length)];
  }, [quiz.currentQuestionIndex]);

  return (
    <div className={`min-h-screen transition-colors duration-300 font-sans cricket-bg ${darkMode ? 'bg-slate-950 text-white' : 'bg-green-50 text-slate-900'}`}>
      
      <CricketDecoration />
      
      {/* Navbar */}
      <nav className="p-4 flex justify-between items-center bg-white dark:bg-slate-800 shadow-md">
        <div className="flex items-center gap-2">
          <Trophy className="text-yellow-500" size={28} />
          <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
            Ultimate Cricket Quiz
          </span>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setGameState('leaderboard')}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            title="Leaderboard"
          >
            <LeaderboardIcon size={22} className="text-blue-500" />
          </button>
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            {darkMode ? <Sun size={22} className="text-yellow-400" /> : <Moon size={22} className="text-slate-600" />}
          </button>
        </div>
      </nav>

      <main className="max-w-md mx-auto p-6 mt-4">
        <AnimatePresence mode="wait">
          
          {/* Home Screen */}
          {gameState === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col items-center text-center space-y-8 py-10"
            >
              <BrandCredit isBig />
              <div className="relative w-full">
                <div className="absolute -inset-4 bg-blue-500/20 rounded-full blur-2xl"></div>
                <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-xl relative">
                  <h1 className="text-4xl font-black mb-2 leading-tight">READY TO <br/><span className="text-green-600">PLAY?</span></h1>
                  <p className="text-slate-500 dark:text-slate-400">Test your cricket IQ across various eras and formats.</p>
                </div>
              </div>

              <div className="w-full space-y-4">
                <div className="space-y-2 text-left">
                  <label className="text-sm font-semibold ml-1">Player Name</label>
                  <input 
                    type="text" 
                    placeholder="Enter your name..."
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    className="w-full p-4 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:border-blue-500 outline-none transition-all"
                  />
                </div>

                <div className="space-y-2 text-left">
                  <label className="text-sm font-semibold ml-1">Select Difficulty</label>
                  <div className="grid grid-cols-3 gap-3">
                    {(['Easy', 'Medium', 'Hard'] as Difficulty[]).map((level) => (
                      <button
                        key={level}
                        onClick={() => setDifficulty(level)}
                        className={`p-3 rounded-xl border-2 font-bold transition-all ${
                          difficulty === level 
                            ? 'border-blue-600 bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' 
                            : 'border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-800'
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={startQuiz}
                  className="w-full py-5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-2xl font-bold text-lg shadow-lg shadow-blue-500/30 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 group"
                >
                  <Play fill="currentColor" /> START QUIZ
                  <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              <div className="flex gap-8 text-slate-400 text-sm">
                <div className="flex flex-col items-center">
                  <Users size={20} />
                  <span>Multiplayer</span>
                </div>
                <div className="flex flex-col items-center">
                  <Award size={20} />
                  <span>Win Badges</span>
                </div>
                <div className="flex flex-col items-center">
                  <Settings size={20} />
                  <span>Customizable</span>
                </div>
              </div>
            </motion.div>
          )}

          {/* Quiz Screen */}
          {gameState === 'quiz' && quiz.questions.length > 0 && (
            <motion.div 
              key="quiz"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-6"
            >
              <BrandCredit />
              {/* Header Info */}
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">
                  <span className="text-xs font-bold text-slate-500 uppercase">Score</span>
                  <span className="text-sm font-black text-blue-600">{quiz.score}</span>
                </div>
                <div className={`flex items-center gap-1 px-3 py-1 rounded-full ${quiz.timeLeft < 5 ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-green-100 text-green-600'}`}>
                  <Timer size={16} />
                  <span className="text-sm font-bold">{quiz.timeLeft}s</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="relative h-2 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <motion.div 
                  className="absolute h-full bg-blue-600"
                  initial={{ width: 0 }}
                  animate={{ width: `${((quiz.currentQuestionIndex + 1) / quiz.questions.length) * 100}%` }}
                />
              </div>

              {/* Question Card */}
              <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-700">
                <span className="text-blue-600 font-bold text-sm block mb-2 uppercase tracking-widest">Question {quiz.currentQuestionIndex + 1}/{quiz.questions.length}</span>
                <h2 className="text-xl font-bold leading-snug">
                  {quiz.questions[quiz.currentQuestionIndex].question}
                </h2>
              </div>

              {/* Options */}
              <div className="grid gap-4">
                {quiz.questions[quiz.currentQuestionIndex].options.map((option, idx) => {
                  const isSelected = quiz.selectedOption === option;
                  const isCorrect = option === quiz.questions[quiz.currentQuestionIndex].correctAnswer;
                  const isWrong = isSelected && !isCorrect;
                  const showCorrect = quiz.selectedOption && isCorrect;

                  let optionStyle = "border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-lg hover:border-blue-500 hover:shadow-blue-500/10";
                  if (isSelected) optionStyle = isCorrect ? "border-green-600 bg-green-600 text-white shadow-green-500/30" : "border-red-600 bg-red-600 text-white shadow-red-500/30";
                  if (showCorrect) optionStyle = "border-green-600 bg-green-600 text-white shadow-green-500/30";

                  return (
                    <motion.button
                      key={idx}
                      whileHover={{ x: 4 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAnswer(option)}
                      disabled={!!quiz.selectedOption}
                      className={`w-full p-4 text-left rounded-2xl border-2 transition-all flex items-center justify-between group ${optionStyle}`}
                    >
                      <span className="font-medium">{option}</span>
                      {isSelected && isCorrect && <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs">✓</div>}
                      {isSelected && !isCorrect && <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs">✕</div>}
                      {showCorrect && !isSelected && <div className="w-6 h-6 border-2 border-green-500 rounded-full"></div>}
                    </motion.button>
                  );
                })}
              </div>

              {/* Fact Modal Overlay */}
              <AnimatePresence shadow-xl>
                {showFact && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-950/40 backdrop-blur-sm"
                  >
                    <motion.div 
                      initial={{ scale: 0.9, y: 20 }}
                      animate={{ scale: 1, y: 0 }}
                      className="bg-blue-600 text-white p-8 rounded-3xl shadow-2xl space-y-6 max-w-sm w-full border border-blue-400/30"
                    >
                      <div className="flex items-center gap-3">
                        <div className="bg-yellow-400 p-2 rounded-xl">
                          <Lightbulb size={24} className="text-blue-900" />
                        </div>
                        <h3 className="font-black text-xl italic uppercase tracking-tighter">Did you know?</h3>
                      </div>
                      <p className="text-base font-medium opacity-95 leading-relaxed bg-blue-700/50 p-4 rounded-2xl border border-blue-500/30">
                        {quiz.questions[quiz.currentQuestionIndex].fact || randomFact}
                      </p>
                      <button 
                        onClick={nextQuestion}
                        className="w-full bg-white text-blue-600 py-4 rounded-2xl font-black text-lg hover:bg-blue-50 transition-all shadow-xl active:scale-95 flex items-center justify-center gap-2"
                      >
                        CONTINUE <ChevronRight size={20} />
                      </button>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* Finished Screen */}
          {gameState === 'finished' && (
            <motion.div 
              key="finished"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center space-y-8 py-10"
            >
              <div className="space-y-4">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', damping: 10 }}
                  className="bg-yellow-100 dark:bg-yellow-900/30 w-24 h-24 rounded-full flex items-center justify-center mx-auto"
                >
                  <TrophyIcon size={48} className="text-yellow-500" />
                </motion.div>
                <h2 className="text-3xl font-black">All Done, {playerName || 'Champion'}!</h2>
                <p className="text-slate-500 dark:text-slate-400">
                  {quiz.score >= 100 ? "Incredible performance! You're a true cricket legend." : "Great effort! Learn some more and come back stronger."}
                </p>
              </div>

              <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-xl grid grid-cols-2 gap-4">
                <div className="text-left">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Final Score</span>
                  <div className="text-4xl font-black text-blue-600">{quiz.score}</div>
                </div>
                <div className="text-left">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Accuracy</span>
                  <div className="text-4xl font-black text-green-500">{Math.round((quiz.score / (quiz.questions.length * (difficulty === 'Easy' ? 10 : difficulty === 'Medium' ? 20 : 30))) * 100)}%</div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <button 
                  onClick={restart}
                  className="w-full py-5 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-2xl font-bold text-lg shadow-lg flex items-center justify-center gap-2"
                >
                  <RotateCcw size={20} /> PLAY AGAIN
                </button>
                <button 
                   onClick={() => setGameState('home')}
                   className="w-full py-4 border-2 border-slate-200 dark:border-slate-700 rounded-2xl font-bold transition-all hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  HOME
                </button>
              </div>
            </motion.div>
          )}

          {/* Leaderboard Screen */}
          {gameState === 'leaderboard' && (
            <motion.div 
              key="leaderboard"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-black">Leaderboard</h2>
                <button onClick={() => setGameState('home')} className="text-blue-600 font-bold">Back</button>
              </div>

              <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl overflow-hidden border border-slate-100 dark:border-slate-700">
                {quiz.history.length > 0 ? (
                  <div className="divide-y divide-slate-100 dark:divide-slate-700">
                    {quiz.history.map((entry, idx) => (
                      <div key={idx} className="p-5 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors">
                        <div className="flex items-center gap-4">
                          <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${idx === 0 ? 'bg-yellow-100 text-yellow-600' : 'bg-slate-100 dark:bg-slate-700 text-slate-500'}`}>
                            {idx + 1}
                          </span>
                          <div>
                            <p className="font-bold">{entry.name}</p>
                            <p className="text-xs text-slate-400">{entry.difficulty} • {entry.date}</p>
                          </div>
                        </div>
                        <span className="font-black text-blue-600">{entry.score}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-10 text-center text-slate-400">
                    <p>No scores yet. Be the first!</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      <footer className="mt-auto p-8 text-center text-slate-400 text-xs">
        <p>&copy; 2024 Ultimate Cricket Quiz • Made for Cricket Lovers</p>
      </footer>
    </div>
  );
}
