
import React, { useState, useEffect } from 'react';
import { GameTurn } from '../types';

interface GameScreenProps {
  gameData: GameTurn;
  score: number;
  onSelectOption: (option: string, isCorrect: boolean) => void;
  onRestart: () => void;
  isGameOver: boolean;
}

const GameScreen: React.FC<GameScreenProps> = ({ gameData, score, onSelectOption, onRestart, isGameOver }) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);

  useEffect(() => {
    setSelectedOption(null);
    setFeedback(null);
  }, [gameData]);

  const handleOptionClick = (option: string) => {
    if (selectedOption) return;

    const isCorrect = option === gameData.correctAnswer;
    setSelectedOption(option);
    setFeedback(isCorrect ? 'correct' : 'incorrect');

    setTimeout(() => {
      onSelectOption(option, isCorrect);
    }, 1500);
  };
  
  const getButtonClass = (option: string) => {
    if (!selectedOption) {
      return 'bg-white hover:bg-teal-50 border-gray-300';
    }
    if (option === gameData.correctAnswer) {
      return 'bg-green-100 border-green-400 text-green-800 scale-105';
    }
    if (option === selectedOption && option !== gameData.correctAnswer) {
      return 'bg-red-100 border-red-400 text-red-800';
    }
    return 'bg-gray-100 border-gray-300 opacity-70';
  };

  if (isGameOver) {
    return (
      <div className="w-full max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8 text-center animate-fade-in">
        <h2 className="text-3xl font-bold text-teal-700 mb-4">Adventure Complete!</h2>
        <p className="text-gray-700 text-lg mb-6">{gameData.narrative}</p>
        <p className="text-2xl font-semibold text-gray-800 mb-8">Final Score: {score}</p>
        <button
          onClick={onRestart}
          className="bg-teal-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-teal-700 focus:outline-none focus:ring-4 focus:ring-teal-500 focus:ring-opacity-50 transform hover:-translate-y-1 transition-all duration-300 shadow-md"
        >
          Create New Adventure
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8 transform transition-all duration-500 animate-fade-in">
      <div className="text-right text-teal-600 font-bold text-xl mb-4">Score: {score}</div>
      <div className="bg-gray-50 p-6 rounded-lg mb-6 border border-gray-200">
        <p className="text-gray-700 leading-relaxed">{gameData.narrative}</p>
      </div>
      
      <h3 className="text-lg font-semibold text-gray-800 mb-4">{gameData.question}</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {gameData.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleOptionClick(option)}
            disabled={!!selectedOption}
            className={`p-4 rounded-lg border-2 text-left font-semibold transition-all duration-300 ${getButtonClass(option)}`}
          >
            {option}
          </button>
        ))}
      </div>
      
      {feedback && (
        <div className={`mt-6 text-center font-bold text-lg animate-fade-in ${feedback === 'correct' ? 'text-green-600' : 'text-red-600'}`}>
          {feedback === 'correct' ? 'Correct!' : 'Not quite!'}
        </div>
      )}
    </div>
  );
};

export default GameScreen;
