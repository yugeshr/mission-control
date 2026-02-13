'use client';

import { useState, useMemo } from 'react';
import Fuse from 'fuse.js';
import { Search, FileText, Calendar } from 'lucide-react';
import Link from 'next/link';
import { MemoryFile } from '@/lib/types';

interface SearchClientProps {
  files: MemoryFile[];
}

export default function SearchClient({ files }: SearchClientProps) {
  const [query, setQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');

  // Initialize Fuse.js
  const fuse = useMemo(() => {
    return new Fuse(files, {
      keys: [
        { name: 'content', weight: 0.7 },
        { name: 'name', weight: 0.3 },
      ],
      includeMatches: true,
      threshold: 0.4,
      ignoreLocation: true,
    });
  }, [files]);

  // Perform search
  const results = useMemo(() => {
    let filteredFiles = files;

    // Filter by type
    if (selectedType !== 'all') {
      filteredFiles = files.filter(f => f.type === selectedType);
    }

    // Search with Fuse
    if (query.trim()) {
      const searchResults = fuse.search(query);
      return searchResults
        .filter(r => selectedType === 'all' || r.item.type === selectedType)
        .slice(0, 20);
    }

    // Return recent files if no query
    return filteredFiles.slice(0, 10).map(item => ({ item, matches: [], score: 0 }));
  }, [query, selectedType, files, fuse]);

  const typeOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'daily', label: 'Daily Logs' },
    { value: 'curated', label: 'Curated Memory' },
    { value: 'profile', label: 'Profile' },
    { value: 'identity', label: 'Identity' },
    { value: 'conventions', label: 'Conventions' },
    { value: 'heartbeat', label: 'Heartbeat' },
    { value: 'soul', label: 'Soul' },
    { value: 'other', label: 'Other' },
  ];

  // Extract context around match
  function getMatchContext(content: string, query: string): string {
    const lowerContent = content.toLowerCase();
    const lowerQuery = query.toLowerCase();
    const index = lowerContent.indexOf(lowerQuery);
    
    if (index === -1) return content.slice(0, 150) + '...';
    
    const start = Math.max(0, index - 60);
    const end = Math.min(content.length, index + query.length + 60);
    
    return (start > 0 ? '...' : '') + 
           content.slice(start, end) + 
           (end < content.length ? '...' : '');
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Search</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Search across all your memories and documents
        </p>
      </div>

      {/* Search Bar */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search memories..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-indigo-500"
          >
            {typeOptions.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Results */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">
            {query.trim() ? `Search Results (${results.length})` : 'Recent Files'}
          </h2>
        </div>

        {results.length > 0 ? (
          <div className="space-y-3">
            {results.map(({ item: file }) => (
              <Link
                key={file.id}
                href={`/memory/${encodeURIComponent(file.id)}`}
                className="block bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium">{file.name}</h3>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 capitalize">
                        {file.type}
                      </span>
                    </div>
                    
                    {query.trim() ? (
                      <p 
                        className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2"
                        dangerouslySetInnerHTML={{
                          __html: getMatchContext(file.content, query)
                            .replace(
                              new RegExp(`(${query})`, 'gi'),
                              '<mark class="bg-yellow-200 dark:bg-yellow-900/50 px-0.5 rounded">$1</mark>'
                            )
                        }}
                      />
                    ) : (
                      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                        {file.content.slice(0, 150)}...
                      </p>
                    )}
                    
                    <div className="flex items-center gap-4 mt-2 text-xs text-gray-500 dark:text-gray-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(file.modifiedAt).toLocaleDateString()}
                      </span>
                      <span>{file.lineCount} lines</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-xl">
            <Search className="w-12 h-12 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">No results found</h3>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Try adjusting your search query or filters
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
