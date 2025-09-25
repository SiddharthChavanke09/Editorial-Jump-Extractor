import React, { useState } from 'react';
import { Header } from './components/Header';
import { TextInput } from './components/TextInput';
import { TextProcessor } from './components/TextProcessor';
import { ModeToggle } from './components/ModeToggle';
import { HeadlineInput } from './components/HeadlineInput';
import { Stats } from './components/Stats';
import { useClipboard } from './hooks/useClipboard';
import { processTextWithGemini, shortenHeadline, ProcessedResult, HeadlineShortenerResult } from './services/geminiService';
import { Zap } from 'lucide-react';

export type AppMode = 'shortener' | 'jump';

function App() {
  const [mode, setMode] = useState<AppMode>('shortener');
  const [storyText, setStoryText] = useState('');
  const [headline, setHeadline] = useState('');
  const [results, setResults] = useState<ProcessedResult | null>(null);
  const [shortenerResults, setShortenerResults] = useState<HeadlineShortenerResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { copiedItem, copyToClipboard } = useClipboard();

  const handleClearText = () => {
    setStoryText('');
    setHeadline('');
    setResults(null);
    setShortenerResults(null);
    setError(null);
  };

  const handleModeChange = (newMode: AppMode) => {
    setMode(newMode);
    setResults(null);
    setShortenerResults(null);
    setError(null);
  };

  const handleGenerate = async () => {
    if (mode === 'shortener' && !headline.trim()) {
      setError('Please enter a headline to shorten');
      return;
    }
    
    if (mode === 'jump' && !storyText.trim()) {
      setError('Please paste your story content first');
      return;
    }

    setIsLoading(true);
    setError(null);
    
    try {
      if (mode === 'shortener') {
        const shortenerResult = await shortenHeadline(headline);
        setShortenerResults(shortenerResult);
        setResults(null);
      } else {
        const processedResults = await processTextWithGemini(storyText);
        setResults(processedResults);
        setShortenerResults(null);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while processing');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Introduction */}
          <div className="text-center">
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {mode === 'shortener' 
                ? 'Create progressively shorter versions of your headlines while preserving meaning and impact.'
                : 'Streamline your editorial workflow by automatically extracting jump keywords, headlines, and paragraph starters from your stories.'
              }
            </p>
          </div>

          {/* Mode Toggle */}
          <ModeToggle mode={mode} onModeChange={handleModeChange} />

          {/* Input based on mode */}
          {mode === 'shortener' ? (
            <HeadlineInput
              value={headline}
              onChange={setHeadline}
              onClear={handleClearText}
            />
          ) : (
            <TextInput
              value={storyText}
              onChange={setStoryText}
              onClear={handleClearText}
            />
          )}

          {/* Stats - only show for jump mode */}
          {mode === 'jump' && <Stats text={storyText} />}

          {/* Generate Button */}
          {((mode === 'shortener' && headline.trim()) || (mode === 'jump' && storyText.trim())) && (
            <div className="flex justify-center">
              <button
                onClick={handleGenerate}
                disabled={isLoading}
                className="inline-flex items-center px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                <Zap className="w-5 h-5 mr-2" />
                {isLoading ? 'Processing...' : (mode === 'shortener' ? 'Shorten Headline' : 'Generate Jump Content')}
              </button>
            </div>
          )}

          {/* API Key Notice */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-sm text-yellow-800"><strong>Setup Required:</strong> Add your Google Gemini API key to the .env file as VITE_GEMINI_API_KEY to enable AI processing.</p>
          </div>

          {/* Results */}
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {mode === 'shortener' ? 'Shortened Headlines' : 'Extracted Content'}
              </h2>
              <p className="text-gray-600">
                {mode === 'shortener' 
                  ? (headline.trim() 
                      ? 'Click "Shorten Headline" to generate progressively shorter versions, then copy any version to your clipboard.'
                      : 'Enter a headline above and click Shorten to create multiple versions.')
                  : (storyText.trim() 
                      ? 'Click "Generate" to process your story with AI, then copy any item to your clipboard.' 
                      : 'Paste your story content above and click Generate to extract jump points and headlines.')
                }
              </p>
            </div>
            
            <TextProcessor
              mode={mode}
              results={results}
              shortenerResults={shortenerResults}
              isLoading={isLoading}
              error={error}
              onCopy={copyToClipboard}
              copiedItem={copiedItem}
            />
          </div>

          {/* Footer */}
          <footer className="mt-16 pt-8 border-t border-gray-200">
            <div className="text-center">
              <p className="text-gray-500 text-sm">
                Built for editorial designers by Siddharth Chavanke • Ready for Use! • A Product by HorizonOptimAI LLC.
              </p>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;