// components/GameSetup.js - Difficulty & Count Selection Component
import React, { useState } from 'react';
import { Home, Star, Zap, Loader2 } from 'lucide-react';
import '../styles/GameSetup.css';

const GameSetup = ({ gameType, onStart, onBack, loading }) => {
  const [selectedCount, setSelectedCount] = useState(10);
  const [selectedDifficulty, setSelectedDifficulty] = useState('medium');
  
  const questionOptions = [
    { value: 5, label: `5 ${gameType === 'riddles' ? 'Riddles' : 'Problems'}`, time: '~3 mins', icon: '⚡' },
    { value: 10, label: `10 ${gameType === 'riddles' ? 'Riddles' : 'Problems'}`, time: '~7 mins', icon: '🎯' },
    { value: 15, label: `15 ${gameType === 'riddles' ? 'Riddles' : 'Problems'}`, time: '~12 mins', icon: '🔥' },
    { value: 20, label: `20 ${gameType === 'riddles' ? 'Riddles' : 'Problems'}`, time: '~15 mins', icon: '🏆' }
  ];

  const riddleDifficultyOptions = [
    { 
      value: 'easy', 
      label: 'Easy', 
      description: 'Simple wordplay and logic', 
      icon: '🌱'
    },
    { 
      value: 'medium', 
      label: 'Medium', 
      description: 'Moderate complexity riddles', 
      icon: '🧠'
    },
    { 
      value: 'hard', 
      label: 'Hard', 
      description: 'Complex puzzles and brain teasers', 
      icon: '🔥'
    }
  ];

  const mathDifficultyOptions = [
    { 
      value: 'easy', 
      label: 'Easy', 
      description: 'Basic arithmetic (1-50)', 
      icon: '🌱',
      operations: 'Addition, Subtraction, Simple Multiplication'
    },
    { 
      value: 'medium', 
      label: 'Medium', 
      description: 'Mixed operations (50-300)', 
      icon: '🧠',
      operations: 'All basics + Division'
    },
    { 
      value: 'hard', 
      label: 'Hard', 
      description: 'Advanced math', 
      icon: '🔥',
      operations: 'Algebra, Percentages, Powers, Order of Operations'
    }
  ];

  const difficultyOptions = gameType === 'riddles' ? riddleDifficultyOptions : mathDifficultyOptions;
  const gameTitle = gameType === 'riddles' ? '🧩 Riddle Quest' : '🧮 Math Challenge';
  const gameSubtitle = gameType === 'riddles' ? 'Test your wits with mind-bending riddles!' : 'Test your calculation skills!';

  return (
    <div className="game-container">
      <div className="container">
        <div className="header">
          <button onClick={onBack} className="back-button">
            <Home className="back-icon" />
            Back to Menu
          </button>
          <h1 className="main-title">{gameTitle}</h1>
          <p className="subtitle">{gameSubtitle}</p>
          <p className="description">Choose your challenge level and start solving</p>
        </div>

        <div className="setup-card">
          <h2 className="setup-title">Setup Your Challenge</h2>
          
          <div className="section">
            <h3 className="section-title">Choose Difficulty</h3>
            <div className="difficulty-grid">
              {difficultyOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setSelectedDifficulty(option.value)}
                  className={`difficulty-card ${selectedDifficulty === option.value ? 'selected' : ''}`}
                >
                  <div className="option-icon">{option.icon}</div>
                  <h4 className="option-title">{option.label}</h4>
                  <p className="option-description">{option.description}</p>
                  {option.operations && <p className="option-operations">{option.operations}</p>}
                  {selectedDifficulty === option.value && (
                    <div className="selected-badge">
                      <span>Selected</span>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="section">
            <h3 className="section-title">Number of Questions</h3>
            <div className="options-grid">
              {questionOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setSelectedCount(option.value)}
                  className={`option-card ${selectedCount === option.value ? 'selected' : ''}`}
                >
                  <div className="option-icon">{option.icon}</div>
                  <h4 className="option-title">{option.label}</h4>
                  <p className="option-time">{option.time}</p>
                  {selectedCount === option.value && (
                    <div className="selected-badge">
                      <span>Selected</span>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="start-section">
            <button
              onClick={() => onStart(selectedCount, selectedDifficulty)}
              disabled={loading}
              className="start-button"
            >
              {loading ? (
                <>
                  <Loader2 className="loading-icon" />
                  {gameType === 'riddles' ? 'Loading Riddles...' : 'Generating Problems...'}
                </>
              ) : (
                <>
                  <Zap className="button-icon" />
                  Start Challenge ({selectedCount} - {selectedDifficulty})
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameSetup;