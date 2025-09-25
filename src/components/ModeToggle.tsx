import React from 'react';
import { Scissors, BookOpen } from 'lucide-react';
import { AppMode } from '../App';

interface ModeToggleProps {
  mode: AppMode;
  onModeChange: (mode: AppMode) => void;
}

export const ModeToggle: React.FC<ModeToggleProps> = ({ mode, onModeChange }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="text-center mb-4">
        <h2 className="text-lg font-semibold text-gray-800 mb-2">Select Mode</h2>
        <p className="text-sm text-gray-600">Choose between headline shortening or jump keyword extraction</p>
      </div>
      
      <div className="flex bg-gray-100 rounded-lg p-1 max-w-md mx-auto">
        <button
          onClick={() => onModeChange('shortener')}
          className={`flex-1 flex items-center justify-center px-4 py-3 rounded-md text-sm font-medium transition-all duration-200 ${
            mode === 'shortener'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          <Scissors className="w-4 h-4 mr-2" />
          Headline Shortener
        </button>
        
        <button
          onClick={() => onModeChange('jump')}
          className={`flex-1 flex items-center justify-center px-4 py-3 rounded-md text-sm font-medium transition-all duration-200 ${
            mode === 'jump'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          <BookOpen className="w-4 h-4 mr-2" />
          Jump Keywords
        </button>
      </div>
    </div>
  );
};