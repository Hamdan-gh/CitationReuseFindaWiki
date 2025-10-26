import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Search, BookOpen } from 'lucide-react';

interface InputSectionProps {
  onAnalyze: (url: string) => void;
  isAnalyzing: boolean;
}

export function InputSection({ onAnalyze, isAnalyzing }: InputSectionProps) {
  const [url, setUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      onAnalyze(url);
    }
  };

  const handleExampleClick = (exampleUrl: string) => {
    setUrl(exampleUrl);
  };

  const exampleArticles = [
    'https://en.wikipedia.org/wiki/Climate_change',
    'https://en.wikipedia.org/wiki/Artificial_intelligence',
    'https://en.wikipedia.org/wiki/World_War_II'
  ];

  return (
    <div className="max-w-3xl mx-auto">
      <Card className="p-8 shadow-lg">
        <div className="flex items-center justify-center mb-6">
          <div className="bg-blue-100 p-4 rounded-full">
            <BookOpen className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="article-url" className="block text-gray-700 mb-2">
              Wikipedia Article URL
            </label>
            <div className="flex gap-2">
              <Input
                id="article-url"
                type="url"
                placeholder="https://en.wikipedia.org/wiki/Article_Name"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="flex-1"
                disabled={isAnalyzing}
              />
              <Button 
                type="submit" 
                disabled={!url.trim() || isAnalyzing}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {isAnalyzing ? (
                  <>
                    <span className="animate-spin mr-2">⏳</span>
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4 mr-2" />
                    Analyze Citations
                  </>
                )}
              </Button>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-600 mb-2">Try these examples:</p>
            <div className="flex flex-wrap gap-2">
              {exampleArticles.map((example, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => handleExampleClick(example)}
                  className="text-sm text-blue-600 hover:text-blue-800 hover:underline"
                  disabled={isAnalyzing}
                >
                  {example.split('/wiki/')[1]?.replace(/_/g, ' ')}
                </button>
              ))}
            </div>
          </div>
        </form>
      </Card>
    </div>
  );
}
