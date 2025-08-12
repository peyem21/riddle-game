// import React, { useState, useCallback } from 'react';
// import { Trophy, Lightbulb, RotateCcw, CheckCircle, XCircle, Star, Loader2, AlertCircle } from 'lucide-react';
// import './RiddleGame.css';

// // API Service Layer
// const RiddleAPI = {
//   // API configuration
//   BASE_URL: 'https://riddles-api.vercel.app',
  
//   // Utility to generate hints from riddles
//   generateHint: (riddle, answer) => {
//     const hintTemplates = [
//       `Think about ${answer.toLowerCase().includes('clock') ? 'time' : answer.toLowerCase().includes('fire') ? 'something hot' : 'objects around you'}.`,
//       `It might be related to ${answer.length < 5 ? 'something small' : 'everyday items'}.`,
//       `Consider things that are ${answer.toLowerCase().includes('water') ? 'liquid' : answer.toLowerCase().includes('key') ? 'used for access' : 'common'}.`,
//       `Look for something ${answer.toLowerCase().includes('sound') ? 'you can hear' : 'you might use daily'}.`
//     ];
//     return hintTemplates[Math.floor(Math.random() * hintTemplates.length)];
//   },

//   // Estimate difficulty based on answer length and complexity
//   estimateDifficulty: (riddle, answer) => {
//     const wordCount = riddle.split(' ').length;
//     const answerLength = answer.length;
    
//     if (wordCount < 15 && answerLength < 6) return 'easy';
//     if (wordCount < 25 && answerLength < 10) return 'medium';
//     return 'hard';
//   },

//   // Fetch riddles from the real API
//   async fetchRiddles(count = 10) {
//     try {
//       const riddles = [];
      
//       // Fetch multiple riddles since API returns one at a time
//       for (let i = 0; i < count; i++) {
//         const response = await fetch(`${this.BASE_URL}/random`);
        
//         if (!response.ok) {
//           throw new Error(`HTTP error! status: ${response.status}`);
//         }
        
//         const data = await response.json();
        
//         // Transform API response to match our structure
//         const transformedRiddle = {
//           id: i + 1,
//           question: data.riddle,
//           answer: data.answer.toLowerCase(),
//           hint: this.generateHint(data.riddle, data.answer),
//           difficulty: this.estimateDifficulty(data.riddle, data.answer),
//           category: 'general'
//         };
        
//         riddles.push(transformedRiddle);
        
//         // Small delay to avoid rate limiting
//         if (i < count - 1) {
//           await new Promise(resolve => setTimeout(resolve, 100));
//         }
//       }
      
//       return {
//         success: true,
//         data: riddles
//       };
      
//     } catch (error) {
//       console.error('Failed to fetch riddles:', error);
      
//       // Fallback to local riddles if API fails
//       return {
//         success: true,
//         data: [
//           {
//             id: 1,
//             question: "I speak without a mouth and hear without ears. I have no body, but come alive with wind. What am I?",
//             answer: "echo",
//             hint: "Think about sounds that bounce back to you.",
//             difficulty: "easy",
//             category: "nature"
//           },
//           {
//             id: 2,
//             question: "The more you take, the more you leave behind. What am I?",
//             answer: "footsteps",
//             hint: "Think about what you create when you walk.",
//             difficulty: "easy",
//             category: "physical"
//           },
//           {
//             id: 3,
//             question: "I have keys but no locks. I have space but no room. You can enter, but you can't go outside. What am I?",
//             answer: "keyboard",
//             hint: "It's something you might be using right now.",
//             difficulty: "medium",
//             category: "technology"
//           },
//           {
//             id: 4,
//             question: "What has hands but cannot clap?",
//             answer: "clock",
//             hint: "It helps you know the time.",
//             difficulty: "easy",
//             category: "objects"
//           },
//           {
//             id: 5,
//             question: "What gets wet while drying?",
//             answer: "towel",
//             hint: "You use it after a shower.",
//             difficulty: "easy",
//             category: "objects"
//           }
//         ]
//       };
//     }
//   },

//   async submitAnswer(riddleId, answer, usedHint = false) {
//     // Simulate API validation delay
//     await new Promise(resolve => setTimeout(resolve, 300));
    
//     // In real app: fetch(`/api/riddles/${riddleId}/submit`, { method: 'POST', body: {...} })
//     return {
//       success: true,
//       data: {
//         correct: true, // This would be determined server-side
//         points: usedHint ? 5 : 10,
//         message: `Correct! You earned ${usedHint ? 5 : 10} points!`
//       }
//     };
//   },

//   async saveGameResult(gameData) {
//     // Simulate saving to backend
//     await new Promise(resolve => setTimeout(resolve, 500));
    
//     // In real app: fetch('/api/game-results', { method: 'POST', body: gameData })
//     return {
//       success: true,
//       data: {
//         id: Date.now(),
//         saved: true
//       }
//     };
//   }
// };

// // Custom Hooks
// const useRiddles = (questionCount = 10) => {
//   const [riddles, setRiddles] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const fetchRiddles = useCallback(async (count = questionCount) => {
//     try {
//       setLoading(true);
//       setError(null);
//       const response = await RiddleAPI.fetchRiddles(count);
      
//       if (response.success) {
//         setRiddles(response.data);
//       } else {
//         throw new Error('Failed to fetch riddles');
//       }
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   }, [questionCount]);

//   return { riddles, loading, error, fetchRiddles };
// };

// const useGameState = (riddlesCount) => {
//   const [gameState, setGameState] = useState({
//     currentRiddleIndex: 0,
//     score: 0,
//     streak: 0,
//     bestStreak: 0,
//     answeredCorrectly: [],
//     gameComplete: false
//   });

//   const updateGameState = (updates) => {
//     setGameState(prev => ({ ...prev, ...updates }));
//   };

//   const resetGame = () => {
//     setGameState({
//       currentRiddleIndex: 0,
//       score: 0,
//       streak: 0,
//       bestStreak: 0,
//       answeredCorrectly: [],
//       gameComplete: false
//     });
//   };

//   const nextRiddle = () => {
//     if (gameState.currentRiddleIndex < riddlesCount - 1) {
//       updateGameState({
//         currentRiddleIndex: gameState.currentRiddleIndex + 1
//       });
//     } else {
//       updateGameState({ gameComplete: true });
//     }
//   };

//   return {
//     gameState,
//     updateGameState,
//     resetGame,
//     nextRiddle
//   };
// };

// // Components
// const GameSetup = ({ onStart, loading }) => {
//   const [selectedCount, setSelectedCount] = useState(10);
  
//   const questionOptions = [
//     { value: 5, label: '5 Questions', time: '~3 mins', icon: '⚡' },
//     { value: 10, label: '10 Questions', time: '~7 mins', icon: '🎯' },
//     { value: 15, label: '15 Questions', time: '~12 mins', icon: '🔥' },
//     { value: 20, label: '20 Questions', time: '~15 mins', icon: '🏆' }
//   ];

//   return (
//     <div className="game-container">
//       <div className="container">
//         {/* Header */}
//         <div className="header">
//           <h1 className="main-title">🧩 Riddle Quest</h1>
//           <p className="subtitle">Test your wits with mind-bending riddles!</p>
//           <p className="description">Choose your challenge level and start solving</p>
//         </div>

//         {/* Game Setup Card */}
//         <div className="setup-card">
//           <h2 className="setup-title">Choose Your Challenge</h2>
          
//           {/* Question Count Options */}
//           <div className="options-grid">
//             {questionOptions.map((option) => (
//               <button
//                 key={option.value}
//                 onClick={() => setSelectedCount(option.value)}
//                 className={`option-card ${selectedCount === option.value ? 'selected' : ''}`}
//               >
//                 <div className="option-icon">{option.icon}</div>
//                 <h3 className="option-title">{option.label}</h3>
//                 <p className="option-time">{option.time}</p>
//                 {selectedCount === option.value && (
//                   <div className="selected-badge">
//                     <span>Selected</span>
//                   </div>
//                 )}
//               </button>
//             ))}
//           </div>

//           {/* Game Features */}
//           <div className="features-section">
//             <h3 className="features-title">
//               <Star className="star-icon" />
//               Game Features
//             </h3>
//             <div className="features-grid">
//               <div className="feature-item">
//                 <CheckCircle className="feature-icon green" />
//                 Fresh riddles from API
//               </div>
//               <div className="feature-item">
//                 <Lightbulb className="feature-icon yellow" />
//                 Smart hint system
//               </div>
//               <div className="feature-item">
//                 <Trophy className="feature-icon purple" />
//                 Score tracking
//               </div>
//             </div>
//           </div>

//           {/* Start Button */}
//           <div className="start-section">
//             <button
//               onClick={() => onStart(selectedCount)}
//               disabled={loading}
//               className="start-button"
//             >
//               {loading ? (
//                 <>
//                   <Loader2 className="loading-icon" />
//                   Loading Riddles...
//                 </>
//               ) : (
//                 <>
//                   <Star className="button-icon" />
//                   Start Game ({selectedCount} Questions)
//                 </>
//               )}
//             </button>
//           </div>
//         </div>

//         {/* Info Card */}
//         <div className="info-card">
//           <h3 className="info-title">How to Play</h3>
//           <p className="info-text">
//             Read each riddle carefully, type your answer, and use hints if you're stuck. 
//             Earn 10 points for correct answers (5 points if you used a hint). 
//             Try to maintain your streak for the best score!
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// const LoadingSpinner = () => (
//   <div className="game-container">
//     <div className="loading-container">
//       <Loader2 className="loading-spinner" />
//       <h2 className="loading-title">Loading Fresh Riddles...</h2>
//       <p className="loading-text">Fetching brain teasers from the riddle universe</p>
//       <div className="loading-credit">
//         Powered by Riddles API ⚡
//       </div>
//     </div>
//   </div>
// );

// const ErrorDisplay = ({ error, onRetry }) => (
//   <div className="game-container error-bg">
//     <div className="error-container">
//       <AlertCircle className="error-icon" />
//       <h2 className="error-title">Oops! Something went wrong</h2>
//       <p className="error-text">{error}</p>
//       <button onClick={onRetry} className="retry-button">
//         Try Again
//       </button>
//     </div>
//   </div>
// );

// const GameComplete = ({ gameState, onRestart, onNewGame, loading, totalQuestions }) => {
//   const getScoreRating = () => {
//     const maxScore = totalQuestions * 10;
//     const percentage = (gameState.score / maxScore) * 100;
//     if (percentage >= 90) return { text: "Riddle Master! 🏆", color: "yellow" };
//     if (percentage >= 75) return { text: "Excellent Detective! 🕵️", color: "purple" };
//     if (percentage >= 50) return { text: "Good Solver! 👍", color: "blue" };
//     return { text: "Keep Practicing! 💪", color: "green" };
//   };

//   const rating = getScoreRating();

//   return (
//     <div className="game-container complete-bg">
//       <div className="complete-container">
//         <Trophy className="trophy-icon" />
//         <h1 className="complete-title">Game Complete!</h1>
//         <div className="complete-stats">
//           <div className="final-score">{gameState.score}</div>
//           <div className="score-label">Final Score (out of {totalQuestions * 10})</div>
//           <div className={`rating ${rating.color}`}>{rating.text}</div>
//           <div className="stats-grid">
//             <div className="stat-card blue">
//               <div className="stat-number">{gameState.answeredCorrectly.length}</div>
//               <div className="stat-label">Correct</div>
//             </div>
//             <div className="stat-card green">
//               <div className="stat-number">{gameState.bestStreak}</div>
//               <div className="stat-label">Best Streak</div>
//             </div>
//             <div className="stat-card purple">
//               <div className="stat-number">{totalQuestions}</div>
//               <div className="stat-label">Questions</div>
//             </div>
//           </div>
//         </div>
//         <div className="action-buttons">
//           <button onClick={onRestart} disabled={loading} className="restart-button">
//             {loading ? (
//               <Loader2 className="button-icon" />
//             ) : (
//               <RotateCcw className="button-icon" />
//             )}
//             {loading ? 'Saving...' : `Play Again (${totalQuestions})`}
//           </button>
          
//           <button onClick={onNewGame} className="new-game-button">
//             <Star className="button-icon" />
//             New Challenge
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// const RiddleGameplay = ({ riddle, gameState, onAnswer, onSkip, onHint, totalQuestions }) => {
//   const [userAnswer, setUserAnswer] = useState('');
//   const [showHint, setShowHint] = useState(false);
//   const [feedback, setFeedback] = useState('');
//   const [submitting, setSubmitting] = useState(false);

//   const normalizeAnswer = (answer) => {
//     return answer.toLowerCase().trim().replace(/[^a-z0-9\s]/g, '');
//   };

//   const handleSubmit = async () => {
//     if (!userAnswer.trim() || submitting) return;

//     setSubmitting(true);
//     const normalized = normalizeAnswer(userAnswer);
//     const correctAnswer = normalizeAnswer(riddle.answer);
//     const isCorrect = normalized === correctAnswer;

//     try {
//       if (isCorrect) {
//         // In real app, this would validate server-side
//         const response = await RiddleAPI.submitAnswer(riddle.id, userAnswer, showHint);
        
//         if (response.success) {
//           setFeedback(`Correct! 🎉 You earned ${response.data.points} points!`);
//           setTimeout(() => {
//             onAnswer(response.data.points, true);
//           }, 2000);
//         }
//       } else {
//         await new Promise(resolve => setTimeout(resolve, 300)); // Simulate API call
//         setFeedback(`Not quite right. Try again! 🤔`);
//         onAnswer(0, false);
//       }
//     } catch (error) {
//       setFeedback('Error submitting answer. Please try again.');
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleHint = () => {
//     setShowHint(true);
//     onHint();
//   };

//   const handleSkip = () => {
//     setFeedback(`The answer was: ${riddle.answer}`);
//     setTimeout(() => {
//       onSkip();
//     }, 2000);
//   };

//   return (
//     <div className="gameplay-card">
//       {/* Header */}
//       <div className="gameplay-header">
//         <span className={`difficulty-badge ${riddle.difficulty}`}>
//           {riddle.difficulty}
//         </span>
//         <div className="riddle-counter">
//           Riddle {gameState.currentRiddleIndex + 1}
//         </div>
//       </div>

//       {/* Question */}
//       <div className="question-section">
//         <h2 className="riddle-question">
//           {riddle.question}
//         </h2>
        
//         {showHint && (
//           <div className="hint-box">
//             <div className="hint-content">
//               <Lightbulb className="hint-icon" />
//               <div>
//                 <p className="hint-label">Hint:</p>
//                 <p className="hint-text">{riddle.hint}</p>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Answer Input */}
//       <div className="answer-section">
//         <label className="answer-label">
//           Your Answer:
//         </label>
//         <input
//           type="text"
//           value={userAnswer}
//           onChange={(e) => setUserAnswer(e.target.value)}
//           onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
//           placeholder="Type your answer here..."
//           disabled={submitting || feedback.includes('Correct')}
//           className="answer-input"
//         />
//       </div>

//       {/* Feedback */}
//       {feedback && (
//         <div className={`feedback ${
//           feedback.includes('Correct') 
//             ? 'success' 
//             : feedback.includes('answer was')
//             ? 'info'
//             : 'warning'
//         }`}>
//           {feedback.includes('Correct') ? (
//             <CheckCircle className="feedback-icon" />
//           ) : (
//             <XCircle className="feedback-icon" />
//           )}
//           <span>{feedback}</span>
//         </div>
//       )}

//       {/* Action Buttons */}
//       <div className="action-buttons">
//         <button
//           onClick={handleSubmit}
//           disabled={!userAnswer.trim() || submitting || feedback.includes('Correct')}
//           className="submit-button"
//         >
//           {submitting && <Loader2 className="button-icon loading" />}
//           {submitting ? 'Checking...' : 'Submit Answer'}
//         </button>
        
//         {!showHint && (
//           <button
//             onClick={handleHint}
//             disabled={submitting}
//             className="hint-button"
//           >
//             <Lightbulb className="button-icon" />
//             Get Hint (-5 pts)
//           </button>
//         )}
        
//         <button
//           onClick={handleSkip}
//           disabled={submitting}
//           className="skip-button"
//         >
//           Skip Riddle
//         </button>
//       </div>

//       {/* Progress Bar */}
//       <div className="progress-section">
//         <div className="progress-info">
//           <span>Progress</span>
//           <span>{Math.round(((gameState.currentRiddleIndex + 1) / totalQuestions) * 100)}%</span>
//         </div>
//         <div className="progress-bar">
//           <div 
//             className="progress-fill"
//             style={{ width: `${((gameState.currentRiddleIndex + 1) / totalQuestions) * 100}%` }}
//           ></div>
//         </div>
//       </div>
//     </div>
//   );
// };

// // Main Component
// const RiddleGame = () => {
//   const [gameStarted, setGameStarted] = useState(false);
//   const [questionCount, setQuestionCount] = useState(10);
//   const { riddles, loading, error, fetchRiddles } = useRiddles(questionCount);
//   const { gameState, updateGameState, resetGame, nextRiddle } = useGameState(riddles.length);
//   const [savingResult, setSavingResult] = useState(false);

//   const currentRiddle = riddles[gameState.currentRiddleIndex];

//   const handleGameStart = async (count) => {
//     setQuestionCount(count);
//     await fetchRiddles(count);
//     setGameStarted(true);
//   };

//   const handleAnswer = (points, correct) => {
//     if (correct) {
//       const newStreak = gameState.streak + 1;
//       const newBestStreak = Math.max(newStreak, gameState.bestStreak);
      
//       updateGameState({
//         score: gameState.score + points,
//         streak: newStreak,
//         bestStreak: newBestStreak,
//         answeredCorrectly: [...gameState.answeredCorrectly, gameState.currentRiddleIndex]
//       });
      
//       nextRiddle();
//     } else {
//       updateGameState({ streak: 0 });
//     }
//   };

//   const handleSkip = () => {
//     updateGameState({ streak: 0 });
//     nextRiddle();
//   };

//   const handleRestart = async () => {
//     setSavingResult(true);
    
//     try {
//       // Save game result to API
//       await RiddleAPI.saveGameResult({
//         score: gameState.score,
//         correctAnswers: gameState.answeredCorrectly.length,
//         bestStreak: gameState.bestStreak,
//         totalQuestions: questionCount,
//         completedAt: new Date().toISOString()
//       });
//     } catch (error) {
//       console.error('Failed to save game result:', error);
//     } finally {
//       setSavingResult(false);
//       resetGame();
//       await fetchRiddles(questionCount);
//     }
//   };

//   const handleNewGame = () => {
//     resetGame();
//     setGameStarted(false);
//   };

//   // Show game setup if not started
//   if (!gameStarted) {
//     return <GameSetup onStart={handleGameStart} loading={loading} />;
//   }

//   if (loading) return <LoadingSpinner />;
//   if (error) return <ErrorDisplay error={error} onRetry={() => fetchRiddles(questionCount)} />;
//   if (gameState.gameComplete) {
//     return (
//       <GameComplete 
//         gameState={gameState} 
//         onRestart={handleRestart} 
//         onNewGame={handleNewGame}
//         loading={savingResult}
//         totalQuestions={questionCount}
//       />
//     );
//   }

//   return (
//     <div className="game-container">
//       <div className="container">
//         {/* Header */}
//         <div className="game-header">
//           <h1 className="game-title">🧩 Riddle Quest</h1>
//           <p className="game-subtitle">Test your wits with mind-bending riddles!</p>
//         </div>

//         {/* Stats Bar */}
//         <div className="stats-bar">
//           <div className="stats-grid">
//             <div className="stat-item">
//               <div className="stat-value">{gameState.score}</div>
//               <div className="stat-name">Score</div>
//             </div>
//             <div className="stat-item">
//               <div className="stat-value">{gameState.currentRiddleIndex + 1}</div>
//               <div className="stat-name">of {riddles.length}</div>
//             </div>
//             <div className="stat-item">
//               <div className="stat-value">
//                 <Star className="streak-icon" />{gameState.streak}
//               </div>
//               <div className="stat-name">Streak</div>
//             </div>
//             <div className="stat-item">
//               <div className="stat-value">{gameState.answeredCorrectly.length}</div>
//               <div className="stat-name">Correct</div>
//             </div>
//           </div>
//         </div>

//         {/* Game Content */}
//         {currentRiddle && (
//           <RiddleGameplay
//             riddle={currentRiddle}
//             gameState={gameState}
//             onAnswer={handleAnswer}
//             onSkip={handleSkip}
//             onHint={() => {}}
//             totalQuestions={questionCount}
//           />
//         )}
//       </div>
//     </div>
//   );
// };

// export default RiddleGame;