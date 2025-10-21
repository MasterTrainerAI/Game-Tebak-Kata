
import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import SetupScreen from './components/SetupScreen';
import GameScreen from './components/GameScreen';
import LoadingSpinner from './components/LoadingSpinner';
import { GameState, GameTurn, GameHistoryEntry } from './types';
import { generateGameTurn } from './services/geminiService';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.Setup);
  const [topic, setTopic] = useState<string>('');
  const [gameData, setGameData] = useState<GameTurn | null>(null);
  const [score, setScore] = useState<number>(0);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [history, setHistory] = useState<GameHistoryEntry[]>([]);
  
  useEffect(() => {
    // Add a fade-in animation to the body on load
    document.body.classList.add('animate-fade-in-slow');
  }, []);

  const handleStartGame = useCallback(async (selectedTopic: string) => {
    setTopic(selectedTopic);
    setGameState(GameState.Loading);
    setErrorMessage('');
    setScore(0);
    setHistory([]);
    try {
      const initialGameData = await generateGameTurn(selectedTopic, []);
      setGameData(initialGameData);
      setHistory([{ role: 'model', parts: [{ text: JSON.stringify(initialGameData) }] }]);
      setGameState(GameState.Playing);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'An unknown error occurred.');
      setGameState(GameState.Error);
    }
  }, []);

  const handleSelectOption = useCallback(async (option: string, isCorrect: boolean) => {
    if (isCorrect) {
      setScore(prev => prev + 10);
    }

    if (gameData?.isGameOver) {
        setGameState(GameState.GameOver);
        return;
    }

    setGameState(GameState.Loading);
    const updatedHistory = [...history, { role: 'user' as const, parts: [{ text: `I choose: "${option}"` }] }];
    
    try {
      const nextGameData = await generateGameTurn(topic, updatedHistory);
      setGameData(nextGameData);
      setHistory([...updatedHistory, { role: 'model', parts: [{ text: JSON.stringify(nextGameData) }] }]);
      setGameState(GameState.Playing);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'An unknown error occurred.');
      setGameState(GameState.Error);
    }
  }, [topic, history, gameData]);

  const handleRestart = () => {
    setGameState(GameState.Setup);
    setGameData(null);
    setScore(0);
    setTopic('');
    setErrorMessage('');
    setHistory([]);
  };

  const renderContent = () => {
    switch (gameState) {
      case GameState.Setup:
        return <SetupScreen onStartGame={handleStartGame} />;
      case GameState.Loading:
        return <LoadingSpinner />;
      case GameState.Playing:
        return gameData && <GameScreen gameData={gameData} score={score} onSelectOption={handleSelectOption} onRestart={handleRestart} isGameOver={false}/>;
      case GameState.GameOver:
        return gameData && <GameScreen gameData={gameData} score={score} onSelectOption={handleSelectOption} onRestart={handleRestart} isGameOver={true}/>;
      case GameState.Error:
        return (
          <div className="w-full max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-red-600 mb-4">An Error Occurred</h2>
            <p className="text-gray-700 mb-6">{errorMessage}</p>
            <button onClick={handleRestart} className="bg-teal-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-teal-700 transition">
              Try Again
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-teal-50/50 text-gray-800">
      <main className="container mx-auto px-4 py-8 md:py-12">
        <Header />
        <div className="mt-8 flex justify-center">
            {renderContent()}
        </div>
      </main>
      <style>
        {`
          @keyframes fade-in {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in {
            animation: fade-in 0.5s ease-out forwards;
          }
           @keyframes fade-in-slow {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          .animate-fade-in-slow {
            animation: fade-in-slow 1s ease-in forwards;
          }
        `}
      </style>
    </div>
  );
};

export default App;
