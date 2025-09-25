import React from 'react';
import { Type, Trash2 } from 'lucide-react';

interface HeadlineInputProps {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
}

export const HeadlineInput: React.FC<HeadlineInputProps> = ({ value, onChange, onClear }) => {
  const wordCount = value.trim() ? value.trim().split(/\s+/).length : 0;
  const charCount = value.length;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="flex items-center justify-between p-4 border-b border-gray-100">
        <div className="flex items-center space-x-2">
          <Type className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-semibold text-gray-800">Original Headline</h2>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-sm text-gray-500">
            <span className="font-medium">{wordCount}</span> words • 
            <span className="font-medium ml-1">{charCount}</span> characters
          </div>
          {value && (
            <button
              onClick={onClear}
              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200"
              title="Clear headline"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
      
      <div className="p-4">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Enter your headline here... The tool will create progressively shorter versions while preserving meaning and impact."
          className="w-full h-32 p-4 border border-gray-200 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-gray-700 leading-relaxed"
          style={{ fontSize: '16px', lineHeight: '1.5' }}
        />
        
        <div className="mt-4 text-sm text-gray-500">
          <p><strong>Tips:</strong> Enter a complete headline for best results. The tool will create multiple versions from 7-8 words down to 1-2 words.</p>
        </div>
      </div>
    </div>
  );
};