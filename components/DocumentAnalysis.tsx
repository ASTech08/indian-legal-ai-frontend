'use client';

import { useState } from 'react';
import { Upload, FileText, Loader2, CheckCircle, XCircle } from 'lucide-react';
import axios from 'axios';
import { translations, type Language } from '@/lib/translations';

interface Props {
  language: Language;
}

export default function DocumentAnalysis({ language }: Props) {
  const t = translations[language];
  
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [analysis, setAnalysis] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setAnalysis('');
      setError('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setIsLoading(true);
    setError('');
    setAnalysis('');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/analyze-document`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      setAnalysis(response.data.analysis || 'Analysis completed.');
    } catch (err: any) {
      console.error('Analysis error:', err);
      setError(err.response?.data?.error || 'Failed to analyze document. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <div className="bg-card rounded-2xl shadow-2xl p-8 border border-border">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-3">{t.docAnalysisTitle}</h2>
          <p className="text-muted-foreground text-lg">
            {t.docAnalysisDesc}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Elegant File Upload Area */}
          <div className="border-2 border-dashed border-border rounded-2xl p-12 text-center hover:border-primary/50 transition-all duration-300 bg-secondary/20 hover:bg-secondary/40">
            <input
              type="file"
              id="file-upload"
              onChange={handleFileChange}
              accept=".pdf,.doc,.docx,.txt"
              className="hidden"
            />
            <label
              htmlFor="file-upload"
              className="cursor-pointer flex flex-col items-center space-y-4"
            >
              <div className="elegant-gradient p-5 rounded-2xl shadow-lg transform hover:scale-110 transition-transform duration-200">
                <Upload className="h-12 w-12 text-white" />
              </div>
              <div>
                <p className="text-xl font-semibold text-foreground mb-2">
                  {file ? file.name : t.uploadDocument}
                </p>
                <p className="text-sm text-muted-foreground">
                  {t.fileTypes}
                </p>
              </div>
            </label>
          </div>

          {/* Elegant Submit Button */}
          {file && (
            <button
              type="submit"
              disabled={isLoading}
              className="w-full elegant-gradient text-white rounded-xl px-8 py-4 font-semibold text-lg hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-primary/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02] active:scale-98 flex items-center justify-center space-x-3"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-6 w-6 animate-spin" />
                  <span>{t.analyzing}</span>
                </>
              ) : (
                <>
                  <FileText className="h-6 w-6" />
                  <span>{t.analyzeBtn}</span>
                </>
              )}
            </button>
          )}
        </form>

        {/* Error Display */}
        {error && (
          <div className="mt-6 bg-red-500/10 border border-red-500/20 rounded-xl p-5 flex items-start space-x-4 animate-fade-in">
            <XCircle className="h-6 w-6 text-red-500 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-red-500 text-lg">{t.error}</h3>
              <p className="text-sm text-red-400 mt-1">{error}</p>
            </div>
          </div>
        )}

        {/* Analysis Results */}
        {analysis && (
          <div className="mt-6 bg-green-500/10 border border-green-500/20 rounded-xl p-6 animate-fade-in">
            <div className="flex items-center space-x-3 mb-5">
              <CheckCircle className="h-7 w-7 text-green-500" />
              <h3 className="text-xl font-bold text-green-500">{t.analysisComplete}</h3>
            </div>
            <div className="bg-card rounded-xl p-6 border border-border shadow-inner">
              <pre className="whitespace-pre-wrap text-sm text-foreground leading-relaxed font-mono">
                {analysis}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
