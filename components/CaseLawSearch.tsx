'use client';

import { useState } from 'react';
import { Search, Loader2, FileText, Calendar, Building } from 'lucide-react';
import axios from 'axios';
import { translations, type Language } from '@/lib/translations';

interface CaseResult {
  title: string;
  court: string;
  date: string;
  summary: string;
  citation?: string;
  url?: string;
}

interface Props {
  language: Language;
}

export default function CaseLawSearch({ language }: Props) {
  const t = translations[language];
  
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<CaseResult[]>([]);
  const [error, setError] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || isLoading) return;

    setIsLoading(true);
    setError('');
    setResults([]);

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/search-cases`,
        { query },
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      setResults(response.data.cases || []);
      if (!response.data.cases || response.data.cases.length === 0) {
        setError('No cases found for your query. Try different search terms.');
      }
    } catch (err: any) {
      console.error('Search error:', err);
      setError(err.response?.data?.error || 'Failed to search cases. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto animate-fade-in">
      <div className="bg-card rounded-2xl shadow-2xl p-8 border border-border">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-3">{t.caseSearchTitle}</h2>
          <p className="text-muted-foreground text-lg">
            {t.caseSearchDesc}
          </p>
        </div>

        {/* Elegant Search Form */}
        <form onSubmit={handleSubmit} className="mb-10">
          <div className="flex space-x-4">
            <div className="flex-1 relative">
              <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 h-6 w-6 text-muted-foreground" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full pl-14 pr-6 py-5 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all bg-background text-foreground placeholder:text-muted-foreground text-lg"
                disabled={isLoading}
              />
            </div>
            <button
              type="submit"
              disabled={isLoading || !query.trim()}
              className="elegant-gradient text-white rounded-xl px-10 py-5 font-semibold text-lg hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-primary/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02] active:scale-98 flex items-center space-x-3"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-6 w-6 animate-spin" />
                  <span>{t.searching}</span>
                </>
              ) : (
                <>
                  <Search className="h-6 w-6" />
                  <span>{t.searchBtn}</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Error Message */}
        {error && (
          <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-5 mb-8 animate-fade-in">
            <p className="text-sm text-yellow-600 dark:text-yellow-400">{error}</p>
          </div>
        )}

        {/* Elegant Results */}
        {results.length > 0 && (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-foreground mb-6">
              {t.foundCases} {results.length} {results.length === 1 ? t.case : t.cases}
            </h3>
            {results.map((result, index) => (
              <div
                key={index}
                className="border border-border rounded-2xl p-8 hover:shadow-xl transition-all duration-300 bg-card hover:border-primary/30 animate-fade-in group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                      {result.title}
                    </h4>
                    {result.citation && (
                      <p className="text-sm text-primary font-semibold mb-3 bg-primary/10 inline-block px-4 py-2 rounded-lg">
                        {result.citation}
                      </p>
                    )}
                  </div>
                  <div className="elegant-gradient p-3 rounded-xl shadow-lg">
                    <FileText className="h-6 w-6 text-white" />
                  </div>
                </div>

                <div className="flex items-center space-x-8 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center space-x-2">
                    <Building className="h-4 w-4" />
                    <span>{result.court}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4" />
                    <span>{result.date}</span>
                  </div>
                </div>

                <p className="text-foreground leading-relaxed mb-4">{result.summary}</p>

                {result.url && (
                  <a
                    href={result.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-primary hover:text-primary/80 font-semibold text-sm group-hover:underline transition-all"
                  >
                    {t.viewFullCase} →
                  </a>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Elegant Empty State */}
        {!isLoading && !error && results.length === 0 && (
          <div className="text-center py-20 animate-fade-in">
            <div className="bg-secondary/30 rounded-full p-8 w-32 h-32 mx-auto mb-6 flex items-center justify-center border border-border">
              <Search className="h-16 w-16 text-muted-foreground" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-3">{t.startSearch}</h3>
            <p className="text-muted-foreground text-lg max-w-md mx-auto">
              {t.startSearchDesc}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
