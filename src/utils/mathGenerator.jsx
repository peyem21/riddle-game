// utils/mathGenerator.js - Math Problem Generator
export const MathGenerator = {
  generateProblem: (difficulty, operation = 'mixed') => {
    switch (difficulty) {
      case 'easy': return MathGenerator.generateEasy(operation);
      case 'medium': return MathGenerator.generateMedium(operation);
      case 'hard': return MathGenerator.generateHard(operation);
      default: return MathGenerator.generateEasy(operation);
    }
  },

  generateEasy: (operation) => {
    const operations = operation === 'mixed' ? ['addition', 'subtraction', 'multiplication'] : [operation];
    const selectedOp = operations[Math.floor(Math.random() * operations.length)];
    
    switch (selectedOp) {
      case 'addition':
        const addNum1 = Math.floor(Math.random() * 50) + 1;
        const addNum2 = Math.floor(Math.random() * 50) + 1;
        return {
          question: `${addNum1} + ${addNum2} = ?`,
          answer: addNum1 + addNum2,
          hint: `Try adding ${addNum1} and ${addNum2} step by step`,
          operation: 'addition'
        };
      
      case 'subtraction':
        const subNum1 = Math.floor(Math.random() * 50) + 20;
        const subNum2 = Math.floor(Math.random() * (subNum1 - 1)) + 1;
        return {
          question: `${subNum1} - ${subNum2} = ?`,
          answer: subNum1 - subNum2,
          hint: `Start with ${subNum1} and subtract ${subNum2}`,
          operation: 'subtraction'
        };
      
      case 'multiplication':
        const mulNum1 = Math.floor(Math.random() * 12) + 1;
        const mulNum2 = Math.floor(Math.random() * 12) + 1;
        return {
          question: `${mulNum1} × ${mulNum2} = ?`,
          answer: mulNum1 * mulNum2,
          hint: `Think of the ${mulNum1} times table`,
          operation: 'multiplication'
        };
      
      default:
        return MathGenerator.generateEasy('addition');
    }
  },

  generateMedium: (operation) => {
    const operations = operation === 'mixed' ? ['addition', 'subtraction', 'multiplication', 'division'] : [operation];
    const selectedOp = operations[Math.floor(Math.random() * operations.length)];
    
    switch (selectedOp) {
      case 'addition':
        const addNum1 = Math.floor(Math.random() * 200) + 50;
        const addNum2 = Math.floor(Math.random() * 200) + 50;
        return {
          question: `${addNum1} + ${addNum2} = ?`,
          answer: addNum1 + addNum2,
          hint: `Break it down: ${addNum1} + ${addNum2}`,
          operation: 'addition'
        };
      
      case 'subtraction':
        const subNum1 = Math.floor(Math.random() * 300) + 100;
        const subNum2 = Math.floor(Math.random() * (subNum1 - 50)) + 50;
        return {
          question: `${subNum1} - ${subNum2} = ?`,
          answer: subNum1 - subNum2,
          hint: `Try breaking ${subNum2} into smaller parts`,
          operation: 'subtraction'
        };
      
      case 'multiplication':
        const mulNum1 = Math.floor(Math.random() * 25) + 10;
        const mulNum2 = Math.floor(Math.random() * 25) + 10;
        return {
          question: `${mulNum1} × ${mulNum2} = ?`,
          answer: mulNum1 * mulNum2,
          hint: `Try breaking one number down (like ${mulNum2} = 10 + ${mulNum2 - 10})`,
          operation: 'multiplication'
        };
      
      case 'division':
        const divAnswer = Math.floor(Math.random() * 50) + 5;
        const divisor = Math.floor(Math.random() * 12) + 2;
        const dividend = divAnswer * divisor;
        return {
          question: `${dividend} ÷ ${divisor} = ?`,
          answer: divAnswer,
          hint: `Think: what number times ${divisor} equals ${dividend}?`,
          operation: 'division'
        };
      
      default:
        return MathGenerator.generateMedium('addition');
    }
  },

  generateHard: (operation) => {
    const operations = operation === 'mixed' ? ['algebra', 'percentages', 'powers', 'mixed'] : [operation];
    const selectedOp = operations[Math.floor(Math.random() * operations.length)];
    
    switch (selectedOp) {
      case 'algebra':
        const coefficient = Math.floor(Math.random() * 10) + 2;
        const constant = Math.floor(Math.random() * 50) + 10;
        const x = Math.floor(Math.random() * 20) + 1;
        const result = coefficient * x + constant;
        return {
          question: `If ${coefficient}x + ${constant} = ${result}, what is x?`,
          answer: x,
          hint: `Subtract ${constant} from both sides, then divide by ${coefficient}`,
          operation: 'algebra'
        };
      
      case 'percentages':
        const percentage = [10, 15, 20, 25, 30, 40, 50, 60, 75][Math.floor(Math.random() * 9)];
        const number = Math.floor(Math.random() * 200) + 50;
        return {
          question: `What is ${percentage}% of ${number}?`,
          answer: (percentage / 100) * number,
          hint: `${percentage}% = ${percentage}/100 = ${percentage/100}`,
          operation: 'percentages'
        };
      
      case 'powers':
        const base = Math.floor(Math.random() * 8) + 2;
        const exponent = Math.floor(Math.random() * 4) + 2;
        return {
          question: `${base}^${exponent} = ?`,
          answer: Math.pow(base, exponent),
          hint: `${base}^${exponent} means ${base} multiplied by itself ${exponent} times`,
          operation: 'powers'
        };
      
      case 'mixed':
        const num1 = Math.floor(Math.random() * 50) + 20;
        const num2 = Math.floor(Math.random() * 20) + 5;
        const num3 = Math.floor(Math.random() * 10) + 2;
        return {
          question: `${num1} + ${num2} × ${num3} = ?`,
          answer: num1 + (num2 * num3),
          hint: `Remember order of operations: multiply first, then add`,
          operation: 'order of operations'
        };
      
      default:
        return MathGenerator.generateHard('algebra');
    }
  }
};