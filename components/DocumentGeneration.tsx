'use client';

import { useState } from 'react';
import { FileCheck, Loader2, Download, CheckCircle } from 'lucide-react';
import axios from 'axios';
import { translations, type Language } from '@/lib/translations';

interface Props {
  language: Language;
}

export default function DocumentGeneration({ language }: Props) {
  const t = translations[language];
  
  const documentTypes = [
    { value: 'contract', label: t.contract },
    { value: 'nda', label: t.nda },
    { value: 'legal_notice', label: t.legalNotice },
    { value: 'power_of_attorney', label: t.powerOfAttorney },
    { value: 'affidavit', label: t.affidavit },
    { value: 'will', label: t.will },
  ];
  
  const [documentType, setDocumentType] = useState('');
  const [details, setDetails] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [generatedDocument, setGeneratedDocument] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!documentType || !details.trim() || isLoading) return;

    setIsLoading(true);
    setError('');
    setGeneratedDocument('');

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/generate-document`,
        {
          document_type: documentType,
          details: details,
        },
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      setGeneratedDocument(response.data.document || 'Document generated successfully.');
    } catch (err: any) {
      console.error('Generation error:', err);
      setError(err.response?.data?.error || 'Failed to generate document. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([generatedDocument], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${documentType}_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <div className="bg-card rounded-2xl shadow-2xl p-8 border border-border">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-3">{t.docGenTitle}</h2>
          <p className="text-muted-foreground text-lg">
            {t.docGenDesc}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Elegant Document Type Selection */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-3">
              {t.docType}
            </label>
            <select
              value={documentType}
              onChange={(e) => setDocumentType(e.target.value)}
              className="w-full px-5 py-4 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all bg-background text-foreground text-lg"
              required
            >
              <option value="">{t.selectDocType}</option>
              {documentTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          {/* Elegant Details Input */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-3">
              {t.docDetails}
            </label>
            <textarea
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder={t.docDetailsPlaceholder}
              rows={10}
              className="w-full px-5 py-4 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none transition-all bg-background text-foreground leading-relaxed"
              required
            />
            <p className="mt-3 text-sm text-muted-foreground">
              {t.beSpecific}
            </p>
          </div>

          {/* Elegant Submit Button */}
          <button
            type="submit"
            disabled={isLoading || !documentType || !details.trim()}
            className="w-full elegant-gradient text-white rounded-xl px-8 py-5 font-semibold text-lg hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-primary/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02] active:scale-98 flex items-center justify-center space-x-3"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-6 w-6 animate-spin" />
                <span>{t.generating}</span>
              </>
            ) : (
              <>
                <FileCheck className="h-6 w-6" />
                <span>{t.generateBtn}</span>
              </>
            )}
          </button>
        </form>

        {/* Error Message */}
        {error && (
          <div className="mt-8 bg-red-500/10 border border-red-500/20 rounded-xl p-5 animate-fade-in">
            <p className="text-sm text-red-500">{error}</p>
          </div>
        )}

        {/* Generated Document */}
        {generatedDocument && (
          <div className="mt-8 animate-fade-in">
            <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-5 mb-6 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-6 w-6 text-green-500" />
                <span className="text-sm font-semibold text-green-500">
                  {t.genSuccess}
                </span>
              </div>
              <button
                onClick={handleDownload}
                className="flex items-center space-x-2 elegant-gradient text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all transform hover:scale-105 active:scale-95 text-sm font-semibold"
              >
                <Download className="h-5 w-5" />
                <span>{t.download}</span>
              </button>
            </div>

            <div className="bg-secondary/30 border border-border rounded-xl p-6">
              <h3 className="text-lg font-bold text-foreground mb-5">{t.preview}</h3>
              <div className="bg-card rounded-xl p-8 border border-border max-h-[500px] overflow-y-auto shadow-inner">
                <pre className="whitespace-pre-wrap text-sm text-foreground leading-relaxed font-mono">
                  {generatedDocument}
                </pre>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
