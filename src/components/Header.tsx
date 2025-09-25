import React from 'react';
import { BookOpen, Scissors } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-8 h-8 text-blue-600" />
              <Scissors className="w-6 h-6 text-blue-500" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Editorial Jump Extractor</h1>
              <p className="text-sm text-gray-600">Extract jump keywords and headlines from your stories</p>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="text-right">
              <p className="text-sm text-gray-500">Professional Editorial Tool</p>
              <p className="text-xs text-gray-400">For Page Layout & Text Design</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};