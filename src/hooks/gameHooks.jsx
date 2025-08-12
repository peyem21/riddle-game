// hooks/gameHooks.js - Custom React Hooks
import { useState, useCallback } from 'react';
import { RiddleAPI, MathAPI } from '../services/apiServices';

// Hook for fetching riddles or math problems
export const useData = (gameType, questionCount = 10, difficulty = 'medium') => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async (count = questionCount, diff = difficulty) => {
    try {
      setLoading(true);
      setError(null);
      
      let response;
      if (gameType === 'riddles') {
        response = await RiddleAPI.fetchRiddles(count);
      } else {
        response = await MathAPI.fetchProblems(count, diff);
      }
      
      if (response.success) {
        setData(response.data);
      } else {
        throw new Error(`Failed to generate ${gameType}`);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [gameType, questionCount, difficulty]);

  return { data, loading, error, fetchData };
};

// Hook for managing game state
export const useGameState = (dataCount) => {
  const [gameState, setGameState] = useState({
    currentIndex: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    answeredCorrectly: [],
    gameComplete: false
  });

  const updateGameState = (updates) => {
    setGameState(prev => ({ ...prev, ...updates }));
  };

  const resetGame = () => {
    setGameState({
      currentIndex: 0,
      score: 0,
      streak: 0,
      bestStreak: 0,
      answeredCorrectly: [],
      gameComplete: false
    });
  };

  const nextItem = () => {
    if (gameState.currentIndex < dataCount - 1) {
      updateGameState({ currentIndex: gameState.currentIndex + 1 });
    } else {
      updateGameState({ gameComplete: true });
    }
  };

  return { gameState, updateGameState, resetGame, nextItem };
};