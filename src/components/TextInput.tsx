import React from 'react';
import { FileText, Trash2 } from 'lucide-react';

interface TextInputProps {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
}

export const TextInput: React.FC<TextInputProps> = ({ value, onChange, onClear }) => {
  const wordCount = value.trim() ? value.trim().split(/\s+/).length : 0;
  const charCount = value.length;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="flex items-center justify-between p-4 border-b border-gray-100">
        <div className="flex items-center space-x-2">
          <FileText className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-semibold text-gray-800">Story Content</h2>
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
              title="Clear content"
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
          placeholder="Paste your story content here... The tool will automatically extract jump keywords, headlines, and paragraph starters for your editorial layout work."
          className="w-full h-64 p-4 border border-gray-200 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-gray-700 leading-relaxed"
          style={{ fontSize: '15px', lineHeight: '1.6' }}
        />
        
        <div className="mt-4 text-sm text-gray-500">
          <p><strong>Tips:</strong> Paste complete paragraphs for best results. The tool works best with well-structured content that has clear paragraph breaks.</p>
        </div>
      </div>
    </div>
  );
};