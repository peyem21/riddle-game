// components/GameComplete.js - Results Screen Component
import React from 'react';
import { Trophy, RotateCcw, Star, Home, Loader2 } from 'lucide-react';
import '../styles/GameComplete.css';

const GameComplete = ({ gameType, gameState, onRestart, onNewGame, onMainMenu, loading, totalQuestions, difficulty }) => {
  const getScoreRating = () => {
    const maxScore = totalQuestions * 10;
    const percentage = (gameState.score / maxScore) * 100;
    if (gameType === 'riddles') {
      if (percentage >= 90) return { text: "Riddle Master! 🏆", color: "yellow" };
      if (percentage >= 75) return { text: "Excellent Detective! 🕵️", color: "purple" };
      if (percentage >= 50) return { text: "Good Solver! 👍", color: "blue" };
      return { text: "Keep Practicing! 💪", color: "green" };
    } else {
      if (percentage >= 90) return { text: "Math Genius! 🧠", color: "yellow" };
      if (percentage >= 75) return { text: "Calculator Pro! 🤓", color: "purple" };
      if (percentage >= 50) return { text: "Good Solver! 👍", color: "blue" };
      return { text: "Keep Practicing! 💪", color: "green" };
    }
  };

  const rating = getScoreRating();

  return (
    <div className="game-container complete-bg">
      <div className="complete-container">
        <Trophy className="trophy-icon" />
        <h1 className="complete-title">Challenge Complete!</h1>
        <div className="complete-stats">
          <div className="final-score">{gameState.score}</div>
          <div className="score-label">Final Score (out of {totalQuestions * 10})</div>
          <div className={`rating ${rating.color}`}>{rating.text}</div>
          <div className="stats-grid">
            <div className="stat-card blue">
              <div className="stat-number">{gameState.answeredCorrectly.length}</div>
              <div className="stat-label">Correct</div>
            </div>
            <div className="stat-card green">
              <div className="stat-number">{gameState.bestStreak}</div>
              <div className="stat-label">Best Streak</div>
            </div>
            <div className="stat-card purple">
              <div className="stat-number">{totalQuestions}</div>
              <div className="stat-label">{gameType === 'riddles' ? 'Riddles' : 'Problems'}</div>
            </div>
            <div className="stat-card orange">
              <div className="stat-number">{difficulty}</div>
              <div className="stat-label">Difficulty</div>
            </div>
          </div>
        </div>
        <div className="action-buttons">
          <button 
            onClick={onRestart} 
            disabled={loading} 
            className="restart-button"
          >
            {loading ? (
              <Loader2 className="button-icon" />
            ) : (
              <RotateCcw className="button-icon" />
            )}
            {loading ? 'Saving...' : `Play Again (${totalQuestions} - ${difficulty})`}
          </button>
          
          <button 
            onClick={onNewGame} 
            className="new-game-button"
          >
            <Star className="button-icon" />
            New Challenge
          </button>

          <button 
            onClick={onMainMenu} 
            className="menu-button"
          >
            <Home className="button-icon" />
            Main Menu
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameComplete;