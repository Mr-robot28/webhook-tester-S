
import React from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  return (
    <header className="flex-shrink-0 bg-gray-900/80 backdrop-blur-sm border-b border-gray-700 p-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold tracking-tight text-white hover:text-indigo-400 transition-colors">
        Hook<span className="text-indigo-400">Tester</span>
      </Link>
      <a 
        href="https://github.com/example/hook-tester" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="text-gray-400 hover:text-white transition-colors"
      >
        GitHub
      </a>
    </header>
  );
};

export default Header;
