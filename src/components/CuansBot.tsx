import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Bot, Loader2, Sparkles, Minus, Maximize2 } from 'lucide-react';
import { getCuansBotResponse } from '../services/aiService';
import { cn } from '../lib/utils';

export const CuansBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'model', text: string }[]>([
    { role: 'model', text: 'Halo! Saya CuansBot. Ada yang bisa saya bantu terkait kursus bisnis atau rencana startup Anda hari ini?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const history = messages.map(m => ({
      role: m.role,
      parts: [{ text: m.text }]
    }));

    const response = await getCuansBotResponse(userMsg, history);
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ 
              opacity: 1, 
              y: 0, 
              scale: 1,
              height: isMinimized ? '60px' : '500px'
            }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className={cn(
              "bg-white shadow-2xl border border-slate-200 overflow-hidden flex flex-col mb-4 transition-all duration-300",
              "w-[350px] sm:w-[400px] rounded-2xl"
            )}
          >
            {/* Header */}
            <div className="bg-brand-600 p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="bg-white/20 p-1.5 rounded-lg">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-sm leading-none">CuansBot AI</h3>
                  <p className="text-[10px] text-brand-100 flex items-center gap-1 mt-1">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                    Asisten Bisnis Aktif
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setIsMinimized(!isMinimized)} className="p-1 hover:bg-white/10 rounded">
                  {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minus className="w-4 h-4" />}
                </button>
                <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-white/10 rounded">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {!isMinimized && (
              <>
                {/* Chat Body */}
                <div 
                  ref={scrollRef}
                  className="flex-1 overflow-y-auto p-4 bg-slate-50 space-y-4"
                >
                  {messages.map((msg, i) => (
                    <div 
                      key={i} 
                      className={cn(
                        "flex",
                        msg.role === 'user' ? "justify-end" : "justify-start"
                      )}
                    >
                      <div 
                        className={cn(
                          "max-w-[85%] p-3 text-sm leading-relaxed",
                          msg.role === 'user' 
                            ? "bg-brand-600 text-white rounded-2xl rounded-tr-none" 
                            : "bg-white text-slate-700 rounded-2xl rounded-tl-none border border-slate-200"
                        )}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex justify-start">
                      <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-slate-200 flex items-center gap-2">
                        <Loader2 className="w-4 h-4 text-brand-600 animate-spin" />
                        <span className="text-xs text-slate-400 font-medium tracking-wide">CuansBot sedang mengetik...</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Input */}
                <div className="p-4 border-t border-slate-100 bg-white">
                  <div className="flex gap-2 bg-slate-100 p-1.5 rounded-xl border border-slate-200 focus-within:border-brand-300 focus-within:bg-white transition-all">
                    <input 
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                      placeholder="Tanya rekomendasi kursus..."
                      className="flex-1 bg-transparent px-3 py-1 outline-none text-sm"
                    />
                    <button 
                      onClick={handleSend}
                      disabled={!input.trim() || isLoading}
                      className="bg-brand-600 text-white p-2 rounded-lg hover:bg-brand-700 transition-colors disabled:opacity-50"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          setIsOpen(!isOpen);
          setIsMinimized(false);
        }}
        className={cn(
          "bg-brand-600 text-white p-4 rounded-2xl shadow-xl hover:shadow-brand-600/30 transition-all group flex items-center gap-2",
          isOpen ? "bg-slate-800" : ""
        )}
      >
        <div className="relative">
          <MessageSquare className="w-6 h-6" />
          {!isOpen && (
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-green-400 border-2 border-brand-600 rounded-full" />
          )}
        </div>
        {!isOpen && (
          <span className="font-bold text-sm pr-2">Chat with CuansBot</span>
        )}
        {isOpen && <X className="w-6 h-6" />}
      </motion.button>
    </div>
  );
};
