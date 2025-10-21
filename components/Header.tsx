
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-6">
      <h1 className="text-4xl md:text-5xl font-bold text-center text-teal-700">
        Indonesian Adventure Quiz
      </h1>
      <p className="text-center text-gray-500 mt-2">
        Crafted by Gemini
      </p>
    </header>
  );
};

export default Header;
