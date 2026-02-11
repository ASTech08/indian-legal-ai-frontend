'use client';

import { useState, useEffect } from 'react';
import { Scale, FileText, Search, MessageSquare, FileCheck, Sun, Moon, Globe } from 'lucide-react';
import DocumentAnalysis from '@/components/DocumentAnalysis';
import CaseLawSearch from '@/components/CaseLawSearch';
import LegalChatbot from '@/components/LegalChatbot';
import DocumentGeneration from '@/components/DocumentGeneration';
import { translations, languages, type Language } from '@/lib/translations';

export default function Home() {
  const [activeTab, setActiveTab] = useState('chat');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [language, setLanguage] = useState<Language>('en');
  const [showLangMenu, setShowLangMenu] = useState(false);

  const t = translations[language];

  // Load theme and language from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const savedLanguage = localStorage.getItem('language') as Language | null;
    
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    }
    
    if (savedLanguage && translations[savedLanguage]) {
      setLanguage(savedLanguage);
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  const changeLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
    setShowLangMenu(false);
  };

  const tabs = [
    { id: 'chat', label: t.legalAssistant, icon: MessageSquare },
    { id: 'analysis', label: t.documentAnalysis, icon: FileText },
    { id: 'search', label: t.caseLawSearch, icon: Search },
    { id: 'generate', label: t.generateDocument, icon: FileCheck },
  ];

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      {/* Elegant Header */}
      <header className="sticky top-0 z-50 backdrop-blur-lg bg-background/80 border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo & Brand */}
            <div className="flex items-center space-x-4">
              <div className="elegant-gradient p-3 rounded-xl shadow-lg">
                <Scale className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground tracking-tight">{t.appName}</h1>
                <p className="text-sm text-muted-foreground">{t.appTagline}</p>
              </div>
            </div>

            {/* Theme & Language Controls */}
            <div className="flex items-center space-x-3">
              {/* Language Selector */}
              <div className="relative">
                <button
                  onClick={() => setShowLangMenu(!showLangMenu)}
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-secondary hover:bg-accent transition-all duration-200 border border-border"
                  aria-label="Select Language"
                >
                  <Globe className="h-4 w-4 text-foreground" />
                  <span className="text-sm font-medium text-foreground">
                    {languages.find(l => l.code === language)?.nativeName}
                  </span>
                </button>

                {showLangMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-xl py-2 animate-fade-in">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => changeLanguage(lang.code as Language)}
                        className={`w-full text-left px-4 py-2.5 hover:bg-accent transition-colors ${
                          language === lang.code ? 'bg-accent text-primary font-medium' : 'text-foreground'
                        }`}
                      >
                        <span className="block text-sm">{lang.nativeName}</span>
                        <span className="block text-xs text-muted-foreground">{lang.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-3 rounded-lg bg-secondary hover:bg-accent transition-all duration-200 border border-border"
                aria-label="Toggle Theme"
              >
                {theme === 'light' ? (
                  <Moon className="h-5 w-5 text-foreground" />
                ) : (
                  <Sun className="h-5 w-5 text-foreground" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Elegant Navigation Tabs */}
      <div className="sticky top-20 z-40 backdrop-blur-lg bg-background/90 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-1 overflow-x-auto py-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex items-center space-x-2 px-6 py-3 rounded-lg font-medium text-sm whitespace-nowrap transition-all duration-200
                    ${
                      activeTab === tab.id
                        ? 'elegant-gradient text-white shadow-lg scale-105'
                        : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                    }
                  `}
                >
                  <Icon className="h-5 w-5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
        {activeTab === 'chat' && <LegalChatbot language={language} />}
        {activeTab === 'analysis' && <DocumentAnalysis language={language} />}
        {activeTab === 'search' && <CaseLawSearch language={language} />}
        {activeTab === 'generate' && <DocumentGeneration language={language} />}
      </main>

      {/* Elegant Footer */}
      <footer className="mt-16 border-t border-border bg-card/50 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">{t.footerText}</p>
            <p className="text-xs text-muted-foreground">© 2024 {t.copyright}</p>
          </div>
        </div>
      </footer>

      {/* Click outside to close language menu */}
      {showLangMenu && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => setShowLangMenu(false)}
        />
      )}
    </div>
  );
}
