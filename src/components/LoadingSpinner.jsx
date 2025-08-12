// components/LoadingSpinner.js
import React from 'react';
import { Loader2 } from 'lucide-react';
import '../styles/LoadingSpinner.css';

const LoadingSpinner = ({ gameType }) => (
  <div className="game-container">
    <div className="loading-container">
      <Loader2 className="loading-spinner" />
      <h2 className="loading-title">
        {gameType === 'riddles' ? 'Loading Fresh Riddles...' : 'Generating Math Problems...'}
      </h2>
      <p className="loading-text">
        {gameType === 'riddles' ? 'Fetching brain teasers from the riddle universe' : 'Creating your personalized challenge'}
      </p>
    </div>
  </div>
);

export default LoadingSpinner;
