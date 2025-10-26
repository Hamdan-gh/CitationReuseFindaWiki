import { Citation, AnalysisResults } from '../App';

interface WikipediaReference {
  text: string;
  refName?: string;
  url?: string;
}

// Extract article title from Wikipedia URL
function extractArticleTitle(url: string): string | null {
  const match = url.match(/wikipedia\.org\/wiki\/([^#?]+)/);
  return match ? decodeURIComponent(match[1]) : null;
}

// Parse references from Wikipedia wikitext
function parseReferences(wikitext: string): WikipediaReference[] {
  const references: WikipediaReference[] = [];
  
  // Match <ref> tags with optional name attribute - updated regex to handle more cases
  const refRegex = /<ref(?:\s+name\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s/>]+)))?(?:\s+group\s*=\s*(?:"[^"]*"|'[^']*'|[^\s/>]+))?(?:\s*\/\s*>|>([\s\S]*?)<\/ref>)/gi;
  
  let match;
  while ((match = refRegex.exec(wikitext)) !== null) {
    const refName = match[1] || match[2] || match[3]; // Handle different quote styles
    const content = match[4] || '';
    
    // Skip empty self-closing refs without content
    if (!content && !refName) continue;
    
    // Extract URL from the reference content
    let url;
    const urlMatch = content.match(/(?:url\s*=\s*)?https?:\/\/[^\s|}\]<>]+/i);
    if (urlMatch) {
      url = urlMatch[0].replace(/^url\s*=\s*/i, '').replace(/[.,;:)\]}]+$/, '');
    }
    
    references.push({
      text: content.substring(0, 300),
      refName,
      url
    });
  }
  
  console.log(`Found ${references.length} references in wikitext`);
  return references;
}

// Analyze references for duplicates and reuse
function analyzeReferenceUsage(references: WikipediaReference[]): Citation[] {
  const citationMap = new Map<string, {
    citation: Omit<Citation, 'occurrences' | 'status'>;
    count: number;
    hasRefName: boolean;
    refNames: Set<string>;
    indices: number[];
  }>();
  
  references.forEach((ref, index) => {
    // Create a key based on content - use refName or URL or text
    let key: string;
    
    if (ref.refName) {
      key = `name:${ref.refName}`;
    } else if (ref.url) {
      key = `url:${ref.url}`;
    } else {
      // Use a normalized version of the text as key
      key = `text:${ref.text.substring(0, 150).toLowerCase().trim()}`;
    }
    
    if (citationMap.has(key)) {
      const existing = citationMap.get(key)!;
      existing.count++;
      existing.indices.push(index);
      if (ref.refName) {
        existing.hasRefName = true;
        existing.refNames.add(ref.refName);
      }
    } else {
      // Extract metadata from reference text
      const titleMatch = ref.text.match(/(?:\{\{cite[^}]*\|title\s*=\s*([^|}\n]+)|title\s*=\s*([^|}\n]+)|^\s*\[?https?:\/\/[^\s\]]*\s+([^\]]+)\]?)/i);
      const authorMatch = ref.text.match(/(?:author\s*=\s*([^|}\n]+)|last\s*=\s*([^|}\n]+)|first\s*=\s*([^|}\n]+))/i);
      const yearMatch = ref.text.match(/(?:year\s*=\s*(\d{4})|date\s*=\s*(\d{4})|(\d{4}))/i);
      
      let title = (titleMatch?.[1] || titleMatch?.[2] || titleMatch?.[3] || ref.text.substring(0, 100) || 'Untitled Reference')
        .replace(/[{}\[\]]/g, '')
        .trim();
      
      // Clean up title
      if (title.length > 100) {
        title = title.substring(0, 100) + '...';
      }
      
      const author = (authorMatch?.[1] || authorMatch?.[2] || authorMatch?.[3] || '')
        .replace(/[{}\[\]]/g, '')
        .trim();
      const year = yearMatch?.[1] || yearMatch?.[2] || yearMatch?.[3];
      
      citationMap.set(key, {
        citation: {
          id: `ref_${index}`,
          title: title,
          url: ref.url,
          author: author || undefined,
          year: year || undefined,
          refName: ref.refName
        },
        count: 1,
        hasRefName: !!ref.refName,
        refNames: ref.refName ? new Set([ref.refName]) : new Set(),
        indices: [index]
      });
    }
  });
  
  // Convert to Citation objects with status
  const citations: Citation[] = [];
  citationMap.forEach((value) => {
    let status: Citation['status'];
    
    if (value.count === 1) {
      status = 'proper'; // Single use is fine
    } else if (value.hasRefName) {
      // Check if all uses have the same ref name (proper reuse)
      status = value.refNames.size === 1 ? 'proper' : 'conflicting';
    } else {
      status = 'duplicate'; // Multiple uses without ref name
    }
    
    citations.push({
      ...value.citation,
      occurrences: value.count,
      status,
      refName: value.refNames.size > 0 ? Array.from(value.refNames)[0] : value.citation.refName
    });
  });
  
  console.log(`Analyzed into ${citations.length} unique citations`);
  return citations.sort((a, b) => b.occurrences - a.occurrences);
}

// Main analysis function
export async function analyzeCitations(url: string): Promise<AnalysisResults> {
  const articleTitle = extractArticleTitle(url);
  
  if (!articleTitle) {
    throw new Error('Invalid Wikipedia URL');
  }
  
  console.log(`Analyzing article: ${articleTitle}`);
  
  try {
    // Fetch article wikitext (source code) from Wikipedia API
    const apiUrl = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(articleTitle)}&prop=revisions&rvprop=content&format=json&origin=*&rvslots=main`;
    
    console.log('Fetching from:', apiUrl);
    
    const response = await fetch(apiUrl);
    const data = await response.json();
    
    console.log('API Response:', data);
    
    if (data.error) {
      throw new Error(data.error.info || 'Failed to fetch article');
    }
    
    // Extract wikitext from the response
    const pages = data.query?.pages;
    if (!pages) {
      throw new Error('No pages found in response');
    }
    
    const pageId = Object.keys(pages)[0];
    if (pageId === '-1') {
      throw new Error('Article not found');
    }
    
    const wikitext = pages[pageId]?.revisions?.[0]?.slots?.main?.['*'] || '';
    
    console.log(`Wikitext length: ${wikitext.length}`);
    
    if (!wikitext) {
      throw new Error('Could not retrieve article content');
    }
    
    // Parse references from the wikitext
    const references = parseReferences(wikitext);
    
    if (references.length === 0) {
      console.warn('No references found in article');
      return {
        citations: [],
        totalCitations: 0,
        uniqueCitations: 0,
        duplicates: 0,
        properlyReused: 0
      };
    }
    
    // Analyze references
    const citations = analyzeReferenceUsage(references);
    
    const totalCitations = references.length;
    const uniqueCitations = citations.length;
    const duplicates = citations.filter(c => c.status === 'duplicate').length;
    const properlyReused = citations.filter(c => c.status === 'proper' && c.occurrences > 1).length;
    
    console.log('Analysis complete:', {
      totalCitations,
      uniqueCitations,
      duplicates,
      properlyReused
    });
    
    return {
      citations,
      totalCitations,
      uniqueCitations,
      duplicates,
      properlyReused
    };
    
  } catch (error) {
    console.error('Error analyzing citations:', error);
    throw error;
  }
}
