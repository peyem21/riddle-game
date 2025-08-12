// components/BrainChallengeHub.js - Main Game Component
import React, { useState } from 'react';
import { Home, Star } from 'lucide-react';
import MainMenu from './MainMenu';
import GameSetup from './GameSetup';
import Gameplay from './Gameplay';
import GameComplete from './GameComplete';
import LoadingSpinner from './LoadingSpinner';
import ErrorDisplay from './ErrorDisplay';
import { useData, useGameState } from '../hooks/gameHooks';
import '../styles/BrainChallengeHub.css';

const BrainChallengeHub = () => {
  const [currentView, setCurrentView] = useState('menu'); // menu, setup, game
  const [gameType, setGameType] = useState(null); // riddles or math
  const [questionCount, setQuestionCount] = useState(10);
  const [difficulty, setDifficulty] = useState('medium');
  const { data, loading, error, fetchData } = useData(gameType, questionCount, difficulty);
  const { gameState, updateGameState, resetGame, nextItem } = useGameState(data.length);
  const [savingResult, setSavingResult] = useState(false);

  const currentItem = data[gameState.currentIndex];

  const handleSelectGame = (type) => {
    setGameType(type);
    setCurrentView('setup');
  };

  const handleGameStart = async (count, diff) => {
    setQuestionCount(count);
    setDifficulty(diff);
    await fetchData(count, diff);
    setCurrentView('game');
  };

  const handleAnswer = (points, correct) => {
    if (correct) {
      const newStreak = gameState.streak + 1;
      const newBestStreak = Math.max(newStreak, gameState.bestStreak);
      
      updateGameState({
        score: gameState.score + points,
        streak: newStreak,
        bestStreak: newBestStreak,
        answeredCorrectly: [...gameState.answeredCorrectly, gameState.currentIndex]
      });
      
      nextItem();
    } else {
      updateGameState({ streak: 0 });
      nextItem();
    }
  };

  const handleSkip = () => {
    updateGameState({ streak: 0 });
    nextItem();
  };

  const handleRestart = async () => {
    setSavingResult(true);
    
    try {
      // Simulate saving result
      await new Promise(resolve => setTimeout(resolve, 500));
    } catch (error) {
      console.error('Failed to save game result:', error);
    } finally {
      setSavingResult(false);
      resetGame();
      await fetchData(questionCount, difficulty);
    }
  };

  const handleNewGame = () => {
    resetGame();
    setCurrentView('setup');
  };

  const handleBackToMenu = () => {
    resetGame();
    setGameType(null);
    setCurrentView('menu');
  };

  // Show main menu
  if (currentView === 'menu') {
    return <MainMenu onSelectGame={handleSelectGame} />;
  }

  // Show game setup
  if (currentView === 'setup') {
    return (
      <GameSetup 
        gameType={gameType}
        onStart={handleGameStart} 
        onBack={handleBackToMenu}
        loading={loading} 
      />
    );
  }

  // Show loading
  if (loading) return <LoadingSpinner gameType={gameType} />;
  
  // Show error
  if (error) return <ErrorDisplay error={error} onRetry={() => fetchData(questionCount, difficulty)} />;
  
  // Show game complete
  if (gameState.gameComplete) {
    return (
      <GameComplete 
        gameType={gameType}
        gameState={gameState} 
        onRestart={handleRestart} 
        onNewGame={handleNewGame}
        onMainMenu={handleBackToMenu}
        loading={savingResult}
        totalQuestions={questionCount}
        difficulty={difficulty}
      />
    );
  }

  // Show gameplay
  return (
    <div className="game-container">
      <div className="container">
        <div className="game-header">
          <button onClick={handleBackToMenu} className="back-button">
            <Home className="back-icon" />
            Menu
          </button>
          <h1 className="game-title">
            {gameType === 'riddles' ? '🧩 Riddle Quest' : '🧮 Math Challenge'}
          </h1>
          <p className="game-subtitle">
            {gameType === 'riddles' ? 'Test your wits with mind-bending riddles!' : 'Test your calculation skills!'}
          </p>
        </div>

        <div className="stats-bar">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-value">{gameState.score}</div>
              <div className="stat-name">Score</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{gameState.currentIndex + 1}</div>
              <div className="stat-name">of {data.length}</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">
                <Star className="streak-icon" />{gameState.streak}
              </div>
              <div className="stat-name">Streak</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{gameState.answeredCorrectly.length}</div>
              <div className="stat-name">Correct</div>
            </div>
          </div>
        </div>

        {currentItem && (
          <Gameplay
            gameType={gameType}
            item={currentItem}
            gameState={gameState}
            onAnswer={handleAnswer}
            onSkip={handleSkip}
            onHint={() => {}}
            totalQuestions={questionCount}
          />
        )}
      </div>
    </div>
  );
};

export default BrainChallengeHub;