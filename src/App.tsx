import { useState } from 'react';
import { InputSection } from './components/InputSection';
import { CitationResults } from './components/CitationResults';
import { StatsOverview } from './components/StatsOverview';
import { analyzeCitations } from './utils/citationAnalyzer';
import { Alert, AlertDescription, AlertTitle } from './components/ui/alert';
import { AlertCircle, Info } from 'lucide-react';
import { Button } from './components/ui/button';

export interface Citation {
  id: string;
  title: string;
  url: string;
  author?: string;
  year?: string;
  refName?: string;
  occurrences: number;
  status: 'proper' | 'duplicate' | 'conflicting';
}

export interface AnalysisResults {
  citations: Citation[];
  totalCitations: number;
  uniqueCitations: number;
  duplicates: number;
  properlyReused: number;
}

export default function App() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<AnalysisResults | null>(null);
  const [articleUrl, setArticleUrl] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (url: string) => {
    setIsAnalyzing(true);
    setArticleUrl(url);
    setError(null);
    setResults(null);
    
    try {
      // Analyze citations from real Wikipedia article
      const analysis = await analyzeCitations(url);
      setResults(analysis);
    } catch (error) {
      console.error('Error analyzing citations:', error);
      setError(error instanceof Error ? error.message : 'Failed to analyze article. Please check the URL and try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setResults(null);
    setArticleUrl('');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-blue-600 mb-2">Citation Reuse Finder</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Improve Wikipedia article quality by detecting duplicate citations and ensuring proper reference reuse
          </p>
        </header>

        {/* Input Section */}
        {!results && !error && (
          <InputSection 
            onAnalyze={handleAnalyze} 
            isAnalyzing={isAnalyzing}
          />
        )}

        {/* Error Message */}
        {error && (
          <div className="max-w-3xl mx-auto space-y-4">
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
            <div className="text-center">
              <Button onClick={handleReset} variant="outline">
                Try Again
              </Button>
            </div>
          </div>
        )}

        {/* Results Section */}
        {results && (
          <div className="space-y-6">
            {results.totalCitations === 0 ? (
              <div className="max-w-3xl mx-auto space-y-4">
                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertTitle>No Citations Found</AlertTitle>
                  <AlertDescription>
                    This article doesn't appear to have any citations, or they couldn't be parsed. 
                    Make sure you're using a valid Wikipedia article URL.
                  </AlertDescription>
                </Alert>
                <div className="text-center">
                  <Button onClick={handleReset} variant="outline">
                    Try Another Article
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <StatsOverview 
                  results={results} 
                  articleUrl={articleUrl}
                  onReset={handleReset}
                />
                <CitationResults citations={results.citations} />
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}