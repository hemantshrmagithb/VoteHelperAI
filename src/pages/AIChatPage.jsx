import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Mic, Trash2, Sparkles } from 'lucide-react';
import { getChatResponse, quickReplies } from '../data/chatResponses';

const AIChatPage = () => {
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      type: 'bot', 
      text: "Namaste! 🙏 I'm VoteHelper AI — your election education assistant.\n\nI can help you with:\n• **Voter registration** process\n• **Election rules** and procedures\n• **EVM/VVPAT** information\n• **Myth busting** election claims\n\nAsk me anything about Indian elections!",
      timestamp: new Date() 
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = (text) => {
    if (!text.trim()) return;

    const userMsg = {
      id: Date.now(),
      type: 'user',
      text: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const response = getChatResponse(text);
      const botMsg = {
        id: Date.now() + 1,
        type: 'bot',
        text: response,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1000);
  };

  const clearChat = () => {
    setMessages([messages[0]]);
  };

  return (
    <div className="py-8 px-4 max-w-4xl mx-auto h-[calc(100vh-160px)] flex flex-col animate-fade-in-up">
      <div className="bg-white rounded-[2.5rem] shadow-warm border border-cream-200 flex-1 flex flex-col overflow-hidden">
        {/* Chat Header */}
        <div className="px-8 py-6 border-b border-cream-100 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-500 flex items-center justify-center text-white shadow-lg shadow-brand-100">
              <Sparkles size={24} className="animate-pulse" />
            </div>
            <div>
              <h1 className="font-poppins font-black text-gray-800 text-lg">VoteHelper AI</h1>
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] font-bold text-green-600 uppercase tracking-widest">Ready to help</span>
              </div>
            </div>
          </div>
          <button 
            onClick={clearChat}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-cream-50 hover:bg-cream-100 text-brand-gray text-xs font-bold transition-all border-none cursor-pointer"
          >
            <Trash2 size={14} />
            <span>Clear Chat</span>
          </button>
        </div>

        {/* Messages Area */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-8 space-y-6 scroll-smooth bg-cream-50/30"
        >
          {messages.map((msg) => (
            <div 
              key={msg.id}
              className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex max-w-[85%] ${msg.type === 'user' ? 'flex-row-reverse' : 'flex-row'} items-end gap-3`}>
                <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-sm shadow-sm ${
                  msg.type === 'user' ? 'bg-brand-500 text-white' : 'bg-white border border-cream-200'
                }`}>
                  {msg.type === 'user' ? <User size={16} /> : <Bot size={16} className="text-brand-500" />}
                </div>
                <div className={`p-5 rounded-[1.5rem] shadow-sm text-sm font-medium leading-relaxed ${
                  msg.type === 'user' 
                    ? 'bg-brand-900 text-white rounded-br-none' 
                    : 'bg-white text-gray-800 rounded-bl-none border border-cream-100'
                }`}>
                  <div className="whitespace-pre-wrap break-words">
                    {/* Basic markdown-style formatting for bold and lists */}
                    {msg.text.split('\n').map((line, i) => {
                      const formattedLine = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                      return <p key={i} className={i > 0 ? 'mt-2' : ''} dangerouslySetInnerHTML={{ __html: formattedLine }} />;
                    })}
                  </div>
                </div>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="flex items-end gap-3">
                <div className="w-8 h-8 rounded-full bg-white border border-cream-200 flex items-center justify-center">
                  <Bot size={16} className="text-brand-500" />
                </div>
                <div className="bg-white p-4 rounded-2xl rounded-bl-none border border-cream-100 shadow-sm flex space-x-1">
                  <div className="w-1.5 h-1.5 bg-brand-300 rounded-full animate-bounce" />
                  <div className="w-1.5 h-1.5 bg-brand-300 rounded-full animate-bounce delay-75" />
                  <div className="w-1.5 h-1.5 bg-brand-300 rounded-full animate-bounce delay-150" />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Area with Quick Replies and Input */}
        <div className="p-6 bg-white border-t border-cream-100">
          <div className="flex flex-wrap gap-2 mb-6 justify-center">
            {quickReplies.map((reply, i) => (
              <button
                key={i}
                onClick={() => handleSend(reply)}
                className="px-4 py-2 rounded-full border border-cream-200 text-[11px] font-bold text-brand-gray hover:border-brand-300 hover:bg-cream-50 transition-all bg-transparent cursor-pointer"
              >
                {reply}
              </button>
            ))}
          </div>

          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(inputValue); }}
            className="relative flex items-center gap-3"
          >
            <div className="flex-1 relative">
              <input 
                type="text" 
                placeholder="Ask about elections, voting, registration..."
                className="input-field py-4 pr-12 pl-4 rounded-2xl shadow-sm"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <button 
                type="button"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-gray hover:text-brand-500 bg-transparent border-none cursor-pointer"
              >
                <Mic size={20} />
              </button>
            </div>
            <button 
              type="submit" 
              className="brown-gradient p-4 rounded-2xl text-white shadow-lg hover:brightness-110 active:scale-95 transition-all border-none cursor-pointer"
            >
              <Send size={20} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AIChatPage;
