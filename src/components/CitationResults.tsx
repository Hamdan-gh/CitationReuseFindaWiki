import { useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Copy, Check, ExternalLink, Filter } from 'lucide-react';
import { Citation } from '../App';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { toast } from 'sonner@2.0.3';

interface CitationResultsProps {
  citations: Citation[];
}

export function CitationResults({ citations }: CitationResultsProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'proper' | 'duplicate' | 'conflicting'>('all');

  const filteredCitations = citations.filter(citation => {
    if (filter === 'all') return true;
    return citation.status === filter;
  });

  const handleCopy = (citation: Citation) => {
    const refCode = citation.refName 
      ? `<ref name="${citation.refName}" />`
      : `<ref name="${citation.id}">${citation.title}</ref>`;
    
    navigator.clipboard.writeText(refCode);
    setCopiedId(citation.id);
    toast.success('Citation code copied to clipboard!');
    
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getStatusBadge = (status: Citation['status']) => {
    switch (status) {
      case 'proper':
        return <Badge className="bg-green-500 hover:bg-green-600">Properly Reused</Badge>;
      case 'duplicate':
        return <Badge className="bg-yellow-500 hover:bg-yellow-600">Duplicate</Badge>;
      case 'conflicting':
        return <Badge className="bg-red-500 hover:bg-red-600">Conflicting</Badge>;
    }
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-gray-800">Citation Analysis Results</h3>
        
        <div className="flex gap-2">
          <Button
            variant={filter === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('all')}
          >
            All ({citations.length})
          </Button>
          <Button
            variant={filter === 'duplicate' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('duplicate')}
            className={filter === 'duplicate' ? 'bg-yellow-500 hover:bg-yellow-600' : ''}
          >
            Duplicates
          </Button>
          <Button
            variant={filter === 'proper' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('proper')}
            className={filter === 'proper' ? 'bg-green-500 hover:bg-green-600' : ''}
          >
            Proper
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Citation Title</TableHead>
              <TableHead>Author / Source</TableHead>
              <TableHead>Occurrences</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Reference Name</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredCitations.map((citation) => (
              <TableRow key={citation.id}>
                <TableCell>
                  <div className="max-w-xs">
                    <p className="text-gray-900 truncate">{citation.title}</p>
                    {citation.url && (
                      <a 
                        href={citation.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-xs text-blue-600 hover:underline inline-flex items-center gap-1"
                      >
                        View source <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="text-sm text-gray-600">
                    {citation.author && <div>{citation.author}</div>}
                    {citation.year && <div>{citation.year}</div>}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{citation.occurrences}x</Badge>
                </TableCell>
                <TableCell>
                  {getStatusBadge(citation.status)}
                </TableCell>
                <TableCell>
                  <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                    {citation.refName || citation.id}
                  </code>
                </TableCell>
                <TableCell>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleCopy(citation)}
                  >
                    {copiedId === citation.id ? (
                      <Check className="w-4 h-4 text-green-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {filteredCitations.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No citations found for this filter
        </div>
      )}
    </Card>
  );
}
