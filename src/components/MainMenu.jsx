// components/MainMenu.js - Game Selection Component
import React from 'react';
import '../styles/MainMenu.css';

const MainMenu = ({ onSelectGame }) => {
  return (
    <div className="game-container">
      <div className="container">
        <div className="header">
          <h1 className="main-title">🧠 Brain Challenge Hub</h1>
          <p className="subtitle">Choose your mental workout!</p>
          <p className="description">Test your skills with riddles or mathematics</p>
        </div>

        <div className="setup-card">
          <h2 className="setup-title">What Would You Like to Play?</h2>
          
          <div className="game-selection">
            <button
              onClick={() => onSelectGame('riddles')}
              className="game-option riddles"
            >
              <div className="game-icon">🧩</div>
              <h3 className="game-title">Riddles & Puzzles</h3>
              <p className="game-description">
                Mind-bending riddles that will test your creativity and logic
              </p>
              <div className="game-features">
                <span className="feature-tag">🧠 Logic</span>
                <span className="feature-tag">💡 Creative Thinking</span>
                <span className="feature-tag">🎯 Word Play</span>
              </div>
            </button>

            <button
              onClick={() => onSelectGame('math')}
              className="game-option math"
            >
              <div className="game-icon">🧮</div>
              <h3 className="game-title">Math Challenge</h3>
              <p className="game-description">
                Sharpen your calculation skills with various math problems
              </p>
              <div className="game-features">
                <span className="feature-tag">➕ Arithmetic</span>
                <span className="feature-tag">📊 Algebra</span>
                <span className="feature-tag">📈 Advanced Math</span>
              </div>
            </button>
          </div>
        </div>

        <div className="info-card">
          <h3 className="info-title">Why Play Brain Games?</h3>
          <p className="info-text">
            Regular mental exercise helps improve memory, focus, and problem-solving skills. 
            Challenge yourself daily to keep your mind sharp and engaged!
          </p>
        </div>
      </div>
    </div>
  );
};

export default MainMenu;