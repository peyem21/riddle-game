// services/apiServices.js - API Services
import { MathGenerator } from '../utils/mathGenerator';

// Riddle API Service
export const RiddleAPI = {
  BASE_URL: 'https://riddles-api.vercel.app',
  
  generateHint: (riddle, answer) => {
    const hintTemplates = [
      `Think about ${answer.toLowerCase().includes('clock') ? 'time' : answer.toLowerCase().includes('fire') ? 'something hot' : 'objects around you'}.`,
      `It might be related to ${answer.length < 5 ? 'something small' : 'everyday items'}.`,
      `Consider things that are ${answer.toLowerCase().includes('water') ? 'liquid' : answer.toLowerCase().includes('key') ? 'used for access' : 'common'}.`,
      `Look for something ${answer.toLowerCase().includes('sound') ? 'you can hear' : 'you might use daily'}.`
    ];
    return hintTemplates[Math.floor(Math.random() * hintTemplates.length)];
  },

  estimateDifficulty: (riddle, answer) => {
    const wordCount = riddle.split(' ').length;
    const answerLength = answer.length;
    
    if (wordCount < 15 && answerLength < 6) return 'easy';
    if (wordCount < 25 && answerLength < 10) return 'medium';
    return 'hard';
  },

  async fetchRiddles(count = 10) {
    try {
      const riddles = [];
      
      for (let i = 0; i < count; i++) {
        const response = await fetch(`${this.BASE_URL}/random`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        const transformedRiddle = {
          id: i + 1,
          question: data.riddle,
          answer: data.answer.toLowerCase(),
          hint: this.generateHint(data.riddle, data.answer),
          difficulty: this.estimateDifficulty(data.riddle, data.answer),
          category: 'general'
        };
        
        riddles.push(transformedRiddle);
        
        if (i < count - 1) {
          await new Promise(resolve => setTimeout(resolve, 100));
        }
      }
      
      return { success: true, data: riddles };
      
    } catch (error) {
      console.error('Failed to fetch riddles:', error);
      
      return {
        success: true,
        data: [
          {
            id: 1,
            question: "I speak without a mouth and hear without ears. I have no body, but come alive with wind. What am I?",
            answer: "echo",
            hint: "Think about sounds that bounce back to you.",
            difficulty: "easy",
            category: "nature"
          },
          {
            id: 2,
            question: "The more you take, the more you leave behind. What am I?",
            answer: "footsteps",
            hint: "Think about what you create when you walk.",
            difficulty: "easy",
            category: "physical"
          },
          {
            id: 3,
            question: "I have keys but no locks. I have space but no room. You can enter, but you can't go outside. What am I?",
            answer: "keyboard",
            hint: "It's something you might be using right now.",
            difficulty: "medium",
            category: "technology"
          },
          {
            id: 4,
            question: "What has hands but cannot clap?",
            answer: "clock",
            hint: "It helps you know the time.",
            difficulty: "easy",
            category: "objects"
          },
          {
            id: 5,
            question: "What gets wet while drying?",
            answer: "towel",
            hint: "You use it after a shower.",
            difficulty: "easy",
            category: "objects"
          }
        ]
      };
    }
  }
};

// Math API Service
export const MathAPI = {
  async fetchProblems(count = 10, difficulty = 'medium') {
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const problems = [];
      
      for (let i = 0; i < count; i++) {
        const problem = MathGenerator.generateProblem(difficulty);
        
        problems.push({
          id: i + 1,
          question: problem.question,
          answer: problem.answer,
          hint: problem.hint,
          difficulty: difficulty,
          operation: problem.operation
        });
      }
      
      return { success: true, data: problems };
      
    } catch (error) {
      console.error('Failed to generate problems:', error);
      return { success: false, error: error.message };
    }
  }
};