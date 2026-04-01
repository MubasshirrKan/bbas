"use client";

import { useState } from 'react';

export function AIChatPanel({ applicationId }: { applicationId: string }) {
  const [messages, setMessages] = useState<{role: 'ai' | 'user', text: string}[]>([
    { role: 'ai', text: 'Hello! I am the AI Assistant. Ask me anything about this application. I am powered by Gemini/OpenRouter logic.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    
    const userMessage = input.trim();
    setInput('');
    const contextMessages = [...messages]; // capture what to send
    
    setMessages(p => [...p, { role: 'user', text: userMessage }]);
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          applicationId,
          messages: contextMessages,
          newMessage: userMessage
        })
      });

      const data = await res.json();
      
      if (data.success) {
        setMessages(p => [...p, { role: 'ai', text: data.reply }]);
      } else {
        setMessages(p => [...p, { 
          role: 'ai', 
          text: `[Error querying server: ${data.error || 'Check logs'}]` 
        }]);
      }
    } catch (err) {
      console.error(err);
      setMessages(p => [...p, { role: 'ai', text: "Network error trying to reach AI route." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[500px] border border-[var(--border-color)] rounded-xl bg-[var(--bg-primary)] shadow-sm overflow-hidden">
      <div className="bg-blue-600 text-white p-3 font-medium flex justify-between">
        <span>AI Chat Assistant</span>
        <button className="text-sm bg-blue-700 hover:bg-blue-800 px-2 rounded">Export PDF</button>
      </div>
      
      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-[var(--bg-secondary)] text-sm">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-3 rounded-xl whitespace-pre-wrap ${m.role === 'user' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-bl-none'}`}>
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="max-w-[80%] p-3 rounded-xl bg-gray-200 dark:bg-gray-700 text-gray-500 rounded-bl-none">
              <span className="animate-pulse">Analyzing application data via remote API...</span>
            </div>
          </div>
        )}
      </div>

      <div className="p-3 border-t border-[var(--border-color)] bg-[var(--bg-primary)] flex space-x-2">
        <input 
          type="text" 
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && sendMessage()}
          placeholder="Ask about the application constraints..."
          className="flex-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-transparent text-[var(--text-primary)]"
        />
        <button 
          onClick={sendMessage}
          disabled={loading || !input.trim()}
          className="bg-blue-600 text-white px-4 py-2 rounded-md disabled:bg-gray-400 font-medium transition-colors"
        >
          Send
        </button>
      </div>
    </div>
  );
}
