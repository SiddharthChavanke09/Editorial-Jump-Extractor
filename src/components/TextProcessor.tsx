import React from 'react';
import { Copy, Check, Loader2 } from 'lucide-react';
import { ProcessedResult, HeadlineShortenerResult } from '../services/geminiService';
import { AppMode } from '../App';

interface TextProcessorProps {
  mode: AppMode;
  results: ProcessedResult | null;
  shortenerResults: HeadlineShortenerResult | null;
  isLoading: boolean;
  error: string | null;
  onCopy: (text: string, type: string) => void;
  copiedItem: string | null;
}

export const TextProcessor: React.FC<TextProcessorProps> = ({ 
  mode, 
  results, 
  shortenerResults, 
  isLoading, 
  error, 
  onCopy, 
  copiedItem 
}) => {

  const ResultSection: React.FC<{
    title: string;
    items: string[];
    type: string;
    description: string;
  }> = ({ title, items, type, description }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="mb-4">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
      
      {items.length === 0 ? (
        <p className="text-gray-500 italic">{isLoading ? 'Processing...' : 'No content processed yet'}</p>
      ) : (
        <div className="space-y-3">
          {items.map((item, index) => (
            <div
              key={index}
              className="group flex items-start justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex-1 min-w-0">
                <p className="text-gray-800 leading-relaxed break-words">{item}</p>
              </div>
              <button
                onClick={() => onCopy(item, `${type}-${index}`)}
                className="ml-3 p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 opacity-0 group-hover:opacity-100"
                title="Copy to clipboard"
              >
                {copiedItem === `${type}-${index}` ? (
                  <Check className="w-4 h-4 text-green-600" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const HeadlineSection: React.FC<{
    headlines: { twoWord: string[]; threeWord: string[]; fourWord: string[]; fiveWord: string[] };
  }> = ({ headlines }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="mb-4">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">Jump Headlines</h3>
        <p className="text-sm text-gray-600">Headlines organized by word count for different layout needs</p>
      </div>
      
      <div className="space-y-6">
        {Object.entries(headlines).map(([type, items]) => (
          <div key={type}>
            <h4 className="text-sm font-medium text-gray-700 mb-3 capitalize">
              {type.replace(/([A-Z])/g, ' $1').trim()} Headlines
            </h4>
            <div className="space-y-2">
              {items.map((item, index) => (
                <div
                  key={index}
                  className="group flex items-start justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-800 leading-relaxed break-words font-medium">{item}</p>
                  </div>
                  <button
                    onClick={() => onCopy(item, `headline-${type}-${index}`)}
                    className="ml-3 p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 opacity-0 group-hover:opacity-100"
                    title="Copy to clipboard"
                  >
                    {copiedItem === `headline-${type}-${index}` ? (
                      <Check className="w-4 h-4 text-green-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const ShortenerSection: React.FC<{
    shortenerResults: HeadlineShortenerResult;
  }> = ({ shortenerResults }) => (
    <div className="space-y-6">
      {/* Original Headline */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="mb-4">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Original Headline</h3>
          <p className="text-sm text-gray-600">Your starting headline</p>
        </div>
        <div className="group flex items-start justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex-1 min-w-0">
            <p className="text-gray-800 leading-relaxed break-words font-medium text-lg">{shortenerResults.original}</p>
          </div>
          <button
            onClick={() => onCopy(shortenerResults.original, 'original')}
            className="ml-3 p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-100 rounded-lg transition-all duration-200 opacity-0 group-hover:opacity-100"
            title="Copy to clipboard"
          >
            {copiedItem === 'original' ? (
              <Check className="w-4 h-4 text-green-600" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Shortened Versions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="mb-4">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Shortened Versions</h3>
          <p className="text-sm text-gray-600">Progressively shorter versions maintaining meaning and impact</p>
        </div>
        
        <div className="space-y-6">
          {Object.entries(shortenerResults.versions).map(([type, items]) => {
            const wordCountLabels: { [key: string]: string } = {
              twelveToThirteen: '12-13 Words',
              tenToEleven: '10-11 Words',
              eightToNine: '8-9 Words',
              sevenToEight: '7-8 Words',
              sixToSeven: '6-7 Words',
              fiveToSix: '5-6 Words',
              fourToFive: '4-5 Words',
              threeToFour: '3-4 Words',
              twoToThree: '2-3 Words',
              oneToTwo: '1-2 Words'
            };
            
            return (
              <div key={type}>
                <h4 className="text-sm font-medium text-gray-700 mb-3">
                  {wordCountLabels[type]}
                </h4>
                <div className="space-y-2">
                  {items.map((item, index) => (
                    <div
                      key={index}
                      className="group flex items-start justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-gray-800 leading-relaxed break-words font-medium">{item}</p>
                      </div>
                      <button
                        onClick={() => onCopy(item, `shortener-${type}-${index}`)}
                        className="ml-3 p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 opacity-0 group-hover:opacity-100"
                        title="Copy to clipboard"
                      >
                        {copiedItem === `shortener-${type}-${index}` ? (
                          <Check className="w-4 h-4 text-green-600" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">
            {mode === 'shortener' ? 'Shortening your headline...' : 'Processing your story with AI...'}
          </p>
          <p className="text-sm text-gray-500 mt-2">This may take a few moments</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-6">
        <div className="text-center">
          <p className="text-red-800 font-medium mb-2">Processing Error</p>
          <p className="text-red-600 text-sm">{error}</p>
        </div>
      </div>
    );
  }

  if (mode === 'shortener' && !shortenerResults) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Click "Shorten Headline" to create multiple versions</p>
      </div>
    );
  }

  if (mode === 'jump' && !results) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Click "Generate" to process your story content</p>
      </div>
    );
  }

  if (mode === 'shortener' && shortenerResults) {
    return <ShortenerSection shortenerResults={shortenerResults} />;
  }

  if (mode === 'jump' && results) {
  return (
    <div className="space-y-6">
      <ResultSection
        title="Jump Keywords"
        items={results.jumpKeywords}
        type="keyword"
        description="Single words perfect for jump references and cross-references"
      />
      
      <HeadlineSection headlines={results.jumpHeadlines} />
      
      <ResultSection
        title="Paragraph Starters"
        items={Object.values(results.headlineshortner).flat()}
        type="starter"
        description="Opening phrases to help identify content sections"
      />
    </div>
  );
  }

  return null;
};