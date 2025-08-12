// components/Gameplay.js - Main Game Interface Component
import React, { useState } from 'react';
import { CheckCircle, XCircle, Lightbulb, Brain, Loader2 } from 'lucide-react';
import '../styles/Gameplay.css';

const Gameplay = ({ gameType, item, gameState, onAnswer, onSkip, onHint, totalQuestions }) => {
  const [userAnswer, setUserAnswer] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const normalizeAnswer = (answer) => {
    return answer.toLowerCase().trim().replace(/[^a-z0-9\s]/g, '');
  };

  const handleSubmit = async () => {
    if (!userAnswer.trim() || submitting) return;

    setSubmitting(true);
    let isCorrect;

    if (gameType === 'riddles') {
      const normalized = normalizeAnswer(userAnswer);
      const correctAnswer = normalizeAnswer(item.answer);
      isCorrect = normalized === correctAnswer;
    } else {
      const numericAnswer = parseFloat(userAnswer.trim());
      const correctAnswer = item.answer;
      isCorrect = Math.abs(numericAnswer - correctAnswer) < 0.01;
    }

    try {
      if (isCorrect) {
        const points = showHint ? 5 : 10;
        setFeedback(`Correct! 🎉 You earned ${points} points!`);
        setTimeout(() => {
          onAnswer(points, true);
        }, 2000);
      } else {
        await new Promise(resolve => setTimeout(resolve, 300));
        setFeedback(`Not quite right. The answer is ${item.answer}. Try the next one! 🤔`);
        setTimeout(() => {
          onAnswer(0, false);
        }, 3000);
      }
    } catch {
      setFeedback('Error submitting answer. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleHint = () => {
    setShowHint(true);
    onHint();
  };

  const handleSkip = () => {
    setFeedback(`The answer was: ${item.answer}`);
    setTimeout(() => {
      onSkip();
    }, 2000);
  };

  const inputType = gameType === 'math' ? 'number' : 'text';

  return (
    <div className="gameplay-card">
      <div className="gameplay-header">
        <span className={`difficulty-badge ${item.difficulty}`}>
          {item.difficulty} {gameType === 'math' && `- ${item.operation}`}
        </span>
        <div className="problem-counter">
          {gameType === 'riddles' ? 'Riddle' : 'Problem'} {gameState.currentIndex + 1}
        </div>
      </div>

      <div className="question-section">
        <h2 className={gameType === 'math' ? 'math-question' : 'riddle-question'}>
          {item.question}
        </h2>
        
        {showHint && (
          <div className="hint-box">
            <div className="hint-content">
              {gameType === 'riddles' ? 
                <Lightbulb className="hint-icon" /> : 
                <Brain className="hint-icon" />
              }
              <div>
                <p className="hint-label">Hint:</p>
                <p className="hint-text">{item.hint}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="answer-section">
        <label className="answer-label">Your Answer:</label>
        <input
          type={inputType}
          step="any"
          value={userAnswer}
          onChange={(e) => setUserAnswer(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
          placeholder={gameType === 'math' ? 'Enter your answer...' : 'Type your answer here...'}
          disabled={submitting || feedback.includes('Correct')}
          className={`answer-input ${gameType === 'math' ? 'number-input' : ''}`}
        />
      </div>

      {feedback && (
        <div className={`feedback ${
          feedback.includes('Correct') 
            ? 'success' 
            : feedback.includes('answer was')
            ? 'info'
            : 'warning'
        }`}>
          {feedback.includes('Correct') ? (
            <CheckCircle className="feedback-icon" />
          ) : (
            <XCircle className="feedback-icon" />
          )}
          <span>{feedback}</span>
        </div>
      )}

      <div className="action-buttons">
        <button
          onClick={handleSubmit}
          disabled={!userAnswer.trim() || submitting || feedback.includes('Correct')}
          className="submit-button"
        >
          {submitting && <Loader2 className="button-icon loading" />}
          {submitting ? 'Checking...' : 'Submit Answer'}
        </button>
        
        {!showHint && (
          <button
            onClick={handleHint}
            disabled={submitting}
            className="hint-button"
          >
            {gameType === 'riddles' ? 
              <Lightbulb className="button-icon" /> : 
              <Brain className="button-icon" />
            }
            Get Hint (-5 pts)
          </button>
        )}
        
        <button
          onClick={handleSkip}
          disabled={submitting}
          className="skip-button"
        >
          Skip {gameType === 'riddles' ? 'Riddle' : 'Problem'}
        </button>
      </div>

      <div className="progress-section">
        <div className="progress-info">
          <span>Progress</span>
          <span>{Math.round(((gameState.currentIndex + 1) / totalQuestions) * 100)}%</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{ width: `${((gameState.currentIndex + 1) / totalQuestions) * 100}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default Gameplay;