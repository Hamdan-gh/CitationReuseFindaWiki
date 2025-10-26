import { Card } from './ui/card';
import { Button } from './ui/button';
import { CheckCircle2, AlertCircle, Copy, RefreshCw } from 'lucide-react';
import { AnalysisResults } from '../App';

interface StatsOverviewProps {
  results: AnalysisResults;
  articleUrl: string;
  onReset: () => void;
}

export function StatsOverview({ results, articleUrl, onReset }: StatsOverviewProps) {
  const articleTitle = articleUrl.split('/wiki/')[1]?.replace(/_/g, ' ') || 'Article';
  const efficiencyScore = Math.round((results.properlyReused / results.totalCitations) * 100);

  return (
    <div className="space-y-4">
      {/* Article Info */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-gray-800">{articleTitle}</h2>
          <p className="text-sm text-gray-500">{articleUrl}</p>
        </div>
        <Button onClick={onReset} variant="outline" size="sm">
          <RefreshCw className="w-4 h-4 mr-2" />
          New Analysis
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Citations</p>
              <p className="text-gray-900 mt-1">{results.totalCitations}</p>
            </div>
            <Copy className="w-8 h-8 text-gray-400" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Unique Sources</p>
              <p className="text-gray-900 mt-1">{results.uniqueCitations}</p>
            </div>
            <CheckCircle2 className="w-8 h-8 text-blue-500" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Duplicates Found</p>
              <p className="text-gray-900 mt-1">{results.duplicates}</p>
            </div>
            <AlertCircle className="w-8 h-8 text-yellow-500" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Efficiency Score</p>
              <p className="text-gray-900 mt-1">{efficiencyScore}%</p>
            </div>
            <div className="text-green-500">
              <CheckCircle2 className="w-8 h-8" />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
