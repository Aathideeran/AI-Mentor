import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AiChatMessage } from '../types';
import { Brain, Send, Sparkles, Code, BookOpen, RotateCcw, Lightbulb, MessageSquare, Copy, Check } from 'lucide-react';

export const AiTutorView: React.FC = () => {
  const { currentUser } = useApp();

  const [messages, setMessages] = useState<AiChatMessage[]>([
    {
      id: 'm-1',
      sender: 'ai',
      text: `Hello ${currentUser?.name || 'Student'}! I am your 24/7 MentorMind AI Tutor powered by Gemini API. 

How can I help you excel today? You can ask me to:
- Explain complex algorithms with intuitive analogies
- Debug your C++, Python, or Java code
- Solve step-by-step math or signal processing equations
- Generate custom revision flashcards or quick quizzes`,
      timestamp: 'Just now'
    }
  ]);

  const [input, setInput] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('Data Structures & Algorithms');
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || loading) return;

    const userMsg: AiChatMessage = {
      id: `um-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/ai/tutor-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          subject: selectedSubject,
          history: messages
        })
      });

      const data = await response.json();
      const replyText = data.reply || 'I processed your question. Let me know if you need more details.';

      const aiMsg: AiChatMessage = {
        id: `aim-${Date.now()}`,
        sender: 'ai',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (e) {
      console.error(e);
      const errorMsg: AiChatMessage = {
        id: `aim-err-${Date.now()}`,
        sender: 'ai',
        text: `I had trouble connecting to the Gemini server, but here is a quick note on ${selectedSubject}: Make sure to review core definitions, time complexity bounds, and state transition equations. Feel free to re-ask!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const copyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const quickPrompts = [
    'Explain Red-Black tree rotations simply',
    'How do I calculate Dijkstra algorithm time complexity?',
    'Show me Python code for 0/1 Knapsack with memoization',
    'Generate 3 flashcards on B-Tree Indexing in PostgreSQL'
  ];

  return (
    <div className="flex h-[calc(100vh-6rem)] flex-col rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 overflow-hidden">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50/80 px-6 py-4 dark:border-slate-800 dark:bg-slate-800/50">
        <div className="flex items-center space-x-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-md shadow-indigo-500/20">
            <Brain className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">MentorMind AI Tutor</h2>
              <span className="inline-flex items-center space-x-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                <span>Gemini 3.6-Flash 24/7</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Interactive Academic AI Assistant for Concepts, Code Debugging & Problem Solving
            </p>
          </div>
        </div>

        {/* Subject Context Selector */}
        <div className="flex items-center space-x-2">
          <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:inline-block">Context:</span>
          <select
            value={selectedSubject}
            onChange={e => setSelectedSubject(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <option>Data Structures & Algorithms</option>
            <option>Relational & Distributed Databases</option>
            <option>Digital Signal Processing</option>
            <option>Software Engineering</option>
            <option>Python Programming</option>
          </select>
        </div>
      </div>

      {/* Chat Messages Timeline */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((m) => {
          const isUser = m.sender === 'user';

          return (
            <div
              key={m.id}
              className={`flex items-start space-x-3 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}
            >
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-white ${
                  isUser ? 'bg-slate-800 dark:bg-slate-700' : 'bg-gradient-to-tr from-indigo-600 to-purple-600 shadow-md'
                }`}
              >
                {isUser ? currentUser?.name?.charAt(0) || 'U' : <Brain className="h-4 w-4" />}
              </div>

              <div
                className={`group relative max-w-2xl rounded-2xl p-4 text-xs leading-relaxed ${
                  isUser
                    ? 'bg-indigo-600 text-white rounded-tr-none shadow-md shadow-indigo-500/10'
                    : 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100 rounded-tl-none border border-slate-200/60 dark:border-slate-700/60'
                }`}
              >
                {!isUser && (
                  <button
                    onClick={() => copyText(m.id, m.text)}
                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 rounded p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-opacity"
                    title="Copy AI response"
                  >
                    {copiedId === m.id ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                  </button>
                )}

                <div className="whitespace-pre-wrap font-sans">{m.text}</div>

                <div className={`mt-2 text-[9px] ${isUser ? 'text-indigo-200' : 'text-slate-400'}`}>
                  {m.timestamp}
                </div>
              </div>
            </div>
          );
        })}

        {loading && (
          <div className="flex items-center space-x-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <Brain className="h-4 w-4 animate-spin" />
            </div>
            <div className="rounded-2xl rounded-tl-none bg-slate-100 p-4 dark:bg-slate-800">
              <div className="flex items-center space-x-2 text-xs text-slate-500 dark:text-slate-400">
                <Sparkles className="h-3.5 w-3.5 text-indigo-500 animate-pulse" />
                <span>MentorMind AI is generating detailed explanation...</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quick Prompt Suggestions */}
      <div className="border-t border-slate-200/60 bg-slate-50/50 p-3 dark:border-slate-800/60 dark:bg-slate-800/30">
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 shrink-0 flex items-center gap-1">
            <Lightbulb className="h-3 w-3 text-amber-500" /> Prompts:
          </span>
          {quickPrompts.map((qp, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(qp)}
              className="shrink-0 rounded-xl border border-slate-200 bg-white px-3 py-1 text-[11px] font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              {qp}
            </button>
          ))}
        </div>
      </div>

      {/* Input Field Bar */}
      <div className="border-t border-slate-200 p-4 dark:border-slate-800 bg-white dark:bg-slate-900">
        <form
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          className="flex items-center space-x-2"
        >
          <input
            type="text"
            placeholder={`Ask MentorMind AI Tutor regarding ${selectedSubject}...`}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-800 dark:text-white"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-md shadow-indigo-500/20 transition-all hover:bg-indigo-500 disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
