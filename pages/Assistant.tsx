import React, { useState, useRef, useEffect } from 'react';
import { askNutritionAssistant } from '../services/geminiService';
import { ChatMessage } from '../types';
import { Send, Leaf, Loader2, Bot, User, ExternalLink } from 'lucide-react';

const Assistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: "Hello! I'm NutriBot, your dry fruit and wellness expert. Ask me about the benefits of specific nuts, how to store them, or get healthy recipe ideas!",
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    const text = inputValue.trim();
    if (!text) return;

    setInputValue('');
    setIsLoading(true);

    setMessages(prev => [...prev, { role: 'user', text: text }]);

    try {
      const { text: responseText, links } = await askNutritionAssistant(text);
      
      setMessages(prev => [...prev, {
        role: 'model',
        text: responseText,
        groundingLinks: links
      }]);
    } catch (error) {
      setMessages(prev => [...prev, {
        role: 'model',
        text: "I'm checking the nutrition database but hit a snag. Please try again."
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const renderText = (text: string) => {
    return text.split(/(\*\*.*?\*\*)/).map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="text-amber-900 font-bold">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] bg-stone-50">
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
        <div className="max-w-3xl mx-auto space-y-6">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm ${
                msg.role === 'user' ? 'bg-white border border-stone-200' : 'bg-amber-700 text-white'
              }`}>
                {msg.role === 'user' ? <User size={20} className="text-stone-600" /> : <Bot size={20} />}
              </div>
              
              <div className={`flex flex-col max-w-[85%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`px-6 py-4 rounded-2xl shadow-sm text-base leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-white text-stone-800 border border-stone-200 rounded-tr-none' 
                    : 'bg-white text-stone-800 border border-amber-100 rounded-tl-none'
                }`}>
                  <p className="whitespace-pre-wrap">{renderText(msg.text)}</p>
                </div>

                {msg.groundingLinks && msg.groundingLinks.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {msg.groundingLinks.map((link, i) => (
                      <a
                        key={i}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-stone-200 hover:bg-amber-50 text-xs font-medium text-amber-700 rounded-full transition-colors"
                      >
                        <ExternalLink size={12} />
                        {link.title}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-700 text-white flex items-center justify-center flex-shrink-0">
                <Bot size={20} />
              </div>
              <div className="bg-white px-5 py-4 rounded-2xl rounded-tl-none shadow-sm border border-amber-100 flex items-center gap-2">
                <span className="w-2 h-2 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-2 h-2 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-2 h-2 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="bg-white border-t border-stone-200 p-4 shadow-lg z-10">
        <div className="max-w-3xl mx-auto relative">
          <div className="flex items-center gap-2 bg-stone-50 border border-stone-200 rounded-xl px-2 py-2 focus-within:ring-2 focus-within:ring-amber-500 focus-within:border-transparent transition-all">
            <div className="p-2 text-amber-600">
               <Leaf size={20} />
            </div>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask about calories, benefits, or recipes..."
              className="flex-1 bg-transparent border-none outline-none text-stone-800 placeholder-stone-400 px-2 font-medium"
              disabled={isLoading}
            />
            <button
              onClick={() => handleSend()}
              disabled={!inputValue.trim() || isLoading}
              className={`p-2 rounded-lg transition-all ${
                !inputValue.trim() || isLoading
                  ? 'text-stone-300 bg-transparent'
                  : 'text-white bg-amber-600 hover:bg-amber-700 shadow-md'
              }`}
            >
              {isLoading ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Assistant;