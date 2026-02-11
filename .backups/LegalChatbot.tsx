'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import axios from 'axios';
import { translations, type Language } from '@/lib/translations';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface Props {
  language: Language;
}

export default function LegalChatbot({ language }: Props) {
  const t = translations[language];
  
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: t.chatWelcome,
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Update welcome message when language changes
  useEffect(() => {
    setMessages([{
      role: 'assistant',
      content: t.chatWelcome,
    }]);
  }, [language, t.chatWelcome]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/chat`,
        { message: input },
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      const assistantMessage: Message = {
        role: 'assistant',
        content: response.data.response || 'I apologize, but I couldn\'t process that request.',
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage: Message = {
        role: 'assistant',
        content: 'I apologize, but I encountered an error. Please try again.',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-card rounded-2xl shadow-2xl overflow-hidden border border-border h-[calc(100vh-280px)] flex flex-col backdrop-blur-sm">
      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex items-start space-x-4 animate-fade-in ${
              message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''
            }`}
          >
            <div
              className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-lg ${
                message.role === 'user'
                  ? 'elegant-gradient'
                  : 'bg-secondary border-2 border-primary/20'
              }`}
            >
              {message.role === 'user' ? (
                <User className="h-5 w-5 text-white" />
              ) : (
                <Bot className="h-5 w-5 text-primary" />
              )}
            </div>
            <div
              className={`flex-1 rounded-2xl p-5 max-w-[80%] shadow-md ${
                message.role === 'user'
                  ? 'elegant-gradient text-white'
                  : 'bg-secondary text-foreground border border-border'
              }`}
            >
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex items-start space-x-4 animate-fade-in">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-secondary border-2 border-primary/20 flex items-center justify-center shadow-lg">
              <Bot className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1 rounded-2xl p-5 bg-secondary border border-border max-w-[80%]">
              <Loader2 className="h-5 w-5 animate-spin text-primary" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <div className="border-t border-border p-6 bg-card/50 backdrop-blur-sm">
        <form onSubmit={handleSubmit} className="flex space-x-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.askQuestion}
            className="flex-1 rounded-xl border border-border bg-background px-5 py-4 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-foreground placeholder:text-muted-foreground"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="elegant-gradient text-white rounded-xl px-8 py-4 font-medium hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105 active:scale-95"
          >
            <Send className="h-5 w-5" />
          </button>
        </form>
      </div>
    </div>
  );
}
