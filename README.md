
  # Web App PRD Creation

  This is a code bundle for Web App PRD Creation. The original project is available at https://www.figma.com/design/dh2ot5JqsourXvdbf6IMqU/Web-App-PRD-Creation.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.



  # Citation Reuse Finder

A web application that helps Wikipedia editors improve article quality by detecting duplicate citations and ensuring proper reference reuse across articles.

![Citation Reuse Finder](https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=1200&h=400&fit=crop)

## 📋 Overview

**Citation Reuse Finder** scans Wikipedia articles to identify citations that are used multiple times, helping editors maintain consistent referencing, reduce redundancy, and improve the overall quality of Wikipedia content. The tool analyzes citation patterns and provides actionable insights for better reference management.

## ✨ Features

- **Real-time Article Analysis** - Fetches and analyzes citations directly from Wikipedia articles
- **Duplicate Detection** - Identifies citations that appear multiple times without proper reuse
- **Smart Citation Parsing** - Extracts metadata including titles, authors, years, and URLs
- **Status Indicators** - Color-coded badges for citation status:
  - 🟢 **Green** - Properly reused with `<ref name="">` tags
  - 🟡 **Yellow** - Duplicate citations not yet reused
  - 🔴 **Red** - Conflicting or broken citation formats
- **Statistics Dashboard** - Overview of total citations, unique sources, duplicates, and efficiency score
- **One-Click Copy** - Copy citation code snippets for easy reuse
- **Filterable Results** - Filter by citation status (All, Duplicates, Proper)
- **Responsive Design** - Works seamlessly on desktop and mobile devices

## 🛠️ Tech Stack

- **Frontend Framework**: React with TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **API**: Wikipedia API (MediaWiki API)
- **Build Tool**: Modern ES modules

## 🚀 Getting Started

### Prerequisites

- Modern web browser with JavaScript enabled
- Internet connection (to fetch Wikipedia articles)

### Installation

This is a client-side web application that runs directly in the browser. No installation is required for end users.

For developers:

```bash
# Clone the repository
git clone https://github.com/yourusername/citation-reuse-finder.git

# Navigate to project directory
cd citation-reuse-finder

# Install dependencies (if using a package manager)
npm install

# Start development server
npm run dev
```

## 📖 Usage

1. **Enter Wikipedia URL**
   - Paste a Wikipedia article URL (e.g., `https://en.wikipedia.org/wiki/Climate_change`)
   - Or click one of the example articles

2. **Analyze Citations**
   - Click the "Analyze Citations" button
   - Wait 2-5 seconds for the analysis to complete

3. **Review Results**
   - View statistics dashboard showing:
     - Total citations in the article
     - Number of unique sources
     - Duplicate citations found
     - Citation efficiency score
   - Browse detailed citation table with:
     - Citation titles and metadata
     - Number of occurrences
     - Status indicators
     - Reference names

4. **Copy Citation Code**
   - Click the copy button next to any citation
   - Paste the `<ref name="">` code into your Wikipedia edits

5. **Filter Results**
   - Use filter buttons to view:
     - All citations
     - Only duplicates needing attention
     - Properly reused citations

## 🔍 How It Works

### 1. Article Fetching
The app uses the Wikipedia API to fetch the raw wikitext (source code) of the article:

```
https://en.wikipedia.org/w/api.php?action=query&titles={ARTICLE_NAME}&prop=revisions&rvprop=content&format=json
```

### 2. Citation Parsing
Regular expressions extract `<ref>` tags from the wikitext, capturing:
- Reference names (`<ref name="example">`)
- Citation content (templates, URLs, plain text)
- Self-closing reference tags (`<ref name="example" />`)

### 3. Duplicate Detection
Citations are grouped by:
- Reference name (if present)
- URL (if available)
- Text content (normalized)

### 4. Status Classification
Each citation receives a status:
- **Proper**: Single use or properly reused with consistent `ref name`
- **Duplicate**: Multiple uses without `ref name` attribute
- **Conflicting**: Same citation with different `ref name` values

### 5. Results Display
Data is presented in an interactive table with statistics, filters, and copy functionality.

## 📁 Project Structure

```
citation-reuse-finder/
├── App.tsx                          # Main application component
├── components/
│   ├── InputSection.tsx             # URL input form
│   ├── StatsOverview.tsx            # Statistics dashboard
│   ├── CitationResults.tsx          # Results table
│   └── ui/                          # shadcn/ui components
├── utils/
│   └── citationAnalyzer.ts          # Core citation parsing logic
└── styles/
    └── globals.css                  # Global styles and Tailwind config
```

## 🎯 Use Cases

### For Wikipedia Editors
- Identify repeated citations that should use `<ref name="">` syntax
- Improve article citation consistency
- Reduce reference section clutter
- Maintain high-quality academic standards

### For Wikipedia Trainers
- Teach new editors proper citation techniques
- Demonstrate citation reuse best practices
- Quality assurance for edited articles

### For WikiProjects
- Audit articles for citation quality
- Standardize referencing across related articles
- Improve project-wide documentation standards

## 🔮 Future Enhancements

### Phase 2 Features
- **Batch Analysis** - Scan multiple articles simultaneously
- **Cross-Article Analysis** - Find citations used across related articles
- **Citation Suggestions** - Auto-generate reference names
- **VisualEditor Integration** - One-click citation reuse in Wikipedia's editor
- **Wikidata Integration** - Link citations to Wikidata items
- **Export Reports** - Download analysis as PDF or CSV
- **Multi-language Support** - Analyze citations in other Wikipedia languages
- **Citation Quality Score** - Comprehensive article quality metrics
- **Browser Extension** - Analyze directly from Wikipedia article pages

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Report Bugs** - Submit issues for bugs or unexpected behavior
2. **Suggest Features** - Propose new features or improvements
3. **Submit Pull Requests** - Fix bugs or implement new features
4. **Improve Documentation** - Enhance README or add code comments
5. **Test Articles** - Try the tool on various Wikipedia articles and report issues

### Development Guidelines

- Follow TypeScript best practices
- Use Tailwind CSS for styling (no inline styles)
- Maintain component modularity
- Add comments for complex logic
- Test with various Wikipedia articles

## ⚠️ Limitations

- **English Wikipedia Only** - Currently only supports en.wikipedia.org
- **Client-Side Only** - No persistent data storage
- **No Authentication** - Cannot directly edit Wikipedia (copy/paste required)
- **Citation Format Variations** - Some complex citation templates may not parse perfectly
- **CORS Dependent** - Requires Wikipedia API CORS support

## 📜 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- **Wikipedia Community** - For maintaining the world's free encyclopedia
- **MediaWiki API** - For providing programmatic access to Wikipedia content
- **shadcn/ui** - For beautiful, accessible UI components
- **Tailwind CSS** - For utility-first styling framework
- **Lucide Icons** - For clean, consistent iconography

## 📧 Contact & Support

- **Issues**: Report bugs or request features via GitHub Issues
- **Discussions**: Join conversations in GitHub Discussions
- **Wikipedia**: Learn more about citation best practices on [Wikipedia:Citing sources](https://en.wikipedia.org/wiki/Wikipedia:Citing_sources)

---

**Made with ❤️ for the Wikipedia editing community**

*Help improve the quality of the world's knowledge, one citation at a time.*

  
