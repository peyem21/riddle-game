// components/ErrorDisplay.js
import React from 'react';
import { AlertCircle } from 'lucide-react';
import '../styles/ErrorDisplay.css';

export const ErrorDisplay = ({ error, onRetry }) => (
  <div className="game-container error-bg">
    <div className="error-container">
      <AlertCircle className="error-icon" />
      <h2 className="error-title">Oops! Something went wrong</h2>
      <p className="error-text">{error}</p>
      <button onClick={onRetry} className="retry-button">
        Try Again
      </button>
    </div>
  </div>
);

export default ErrorDisplay;
