
import React, { useState } from 'react';

interface SetupScreenProps {
  onStartGame: (topic: string) => void;
}

const SetupScreen: React.FC<SetupScreenProps> = ({ onStartGame }) => {
  const [topic, setTopic] = useState<string>('Exploring a bustling market in Jakarta');
  const [error, setError] = useState<string>('');

  const popularTopics = [
    "Climbing Mount Bromo",
    "Diving in Raja Ampat",
    "A traditional Balinese ceremony",
    "Searching for orangutans in Borneo",
  ];

  const handleStart = () => {
    if (topic.trim().length < 5) {
      setError('Please enter a more descriptive topic.');
      return;
    }
    setError('');
    onStartGame(topic.trim());
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8 transform transition-all duration-500">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">Create Your Adventure</h2>
      <p className="text-gray-600 mb-6 text-center">
        Enter a theme or a list of Indonesian words. The AI will build a story-based quiz around your input.
      </p>
      
      <div className="mb-4">
        <label htmlFor="topic" className="block text-sm font-medium text-gray-700 mb-2">
          Adventure Topic
        </label>
        <textarea
          id="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-shadow duration-200"
          rows={3}
          placeholder="e.g., Learning to cook Rendang, Exploring an ancient temple..."
        />
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
      </div>

      <div className="mb-6">
        <p className="text-sm font-medium text-gray-700 mb-2">Or pick a suggestion:</p>
        <div className="flex flex-wrap gap-2">
          {popularTopics.map((t) => (
            <button
              key={t}
              onClick={() => setTopic(t)}
              className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-teal-100 hover:text-teal-800 transition-colors"
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      
      <button
        onClick={handleStart}
        className="w-full bg-teal-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-teal-700 focus:outline-none focus:ring-4 focus:ring-teal-500 focus:ring-opacity-50 transform hover:-translate-y-1 transition-all duration-300 shadow-md"
      >
        Start Adventure
      </button>
    </div>
  );
};

export default SetupScreen;
