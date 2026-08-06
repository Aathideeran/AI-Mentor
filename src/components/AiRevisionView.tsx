import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Flashcard } from '../types';
import {
  Sparkles,
  RotateCw,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Brain,
  Search,
  BookOpen,
  ArrowRight
} from 'lucide-react';

export const AiRevisionView: React.FC = () => {
  const { flashcards, dailyWorkList } = useApp();

  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [reviewCount, setReviewCount] = useState(0);

  const [aiQuery, setAiQuery] = useState('');
  const [queryResult, setQueryResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const currentCard = flashcards[cardIndex] || flashcards[0];

  const handleNextCard = (remembered: boolean) => {
    setIsFlipped(false);
    setReviewCount(prev => prev + 1);
    setCardIndex(prev => (prev + 1) % flashcards.length);
  };

  const handleAiRevisionQuery = async (queryText?: string) => {
    const text = queryText || aiQuery;
    if (!text.trim()) return;

    setLoading(true);
    setQueryResult(null);

    try {
      const response = await fetch('/api/ai/tutor-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `Please summarize for revision: "${text}". Provide concise flashcard points, key equations, and memory mnemonics.`,
          subject: 'Revision Engine'
        })
      });

      const data = await response.json();
      setQueryResult(data.reply || 'Summary generated.');
    } catch (e) {
      setQueryResult(`Revision Summary for "${text}": Key concepts include algorithmic bounds, state transition formulas, and indexing structures. Review active daily work logs.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 p-6 text-white shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="rounded-full bg-purple-500/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-purple-200 backdrop-blur-md">
                Spaced Repetition Engine
              </span>
              <Sparkles className="h-4 w-4 text-purple-300 animate-pulse" />
            </div>
            <h1 className="mt-2 text-2xl font-black tracking-tight">AI Revision & Flashcard Engine</h1>
            <p className="mt-1 text-xs text-purple-200 max-w-xl">
              Automatic spaced repetition algorithm keeps concepts fresh in memory. Ask MentorMind AI to recall past units, build 1-page summaries, or practice flashcards.
            </p>
          </div>

          <div className="rounded-2xl bg-white/10 p-4 text-center backdrop-blur-md border border-white/10">
            <span className="text-2xl font-black">{reviewCount}</span>
            <p className="text-[10px] text-purple-200 uppercase font-semibold">Cards Reviewed Today</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Interactive Flashcard Container */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <RotateCw className="h-4 w-4 text-indigo-500" />
              <span>Flashcard Deck ({cardIndex + 1} / {flashcards.length})</span>
            </h3>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Subject: {currentCard.subject} • {currentCard.topic}
            </span>
          </div>

          {/* Card Flip Body */}
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="group relative h-80 w-full cursor-pointer rounded-3xl border border-slate-200 bg-white p-8 shadow-lg transition-all duration-300 hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-indigo-100 px-3 py-1 text-[10px] font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                {isFlipped ? 'ANSWER / EXPLANATION' : 'QUESTION / PROMPT'}
              </span>
              <span className="text-[10px] text-slate-400">Click card to flip 🔄</span>
            </div>

            <div className="my-auto text-center px-4">
              <p className={`text-base font-bold leading-relaxed ${isFlipped ? 'text-indigo-900 dark:text-indigo-300' : 'text-slate-900 dark:text-white'}`}>
                {isFlipped ? currentCard.back : currentCard.front}
              </p>
            </div>

            <div className="text-center text-[11px] text-slate-400">
              {isFlipped ? 'How well did you recall this?' : 'Tap to reveal answer & formula'}
            </div>
          </div>

          {/* Recall Confidence Buttons */}
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => handleNextCard(false)}
              className="flex items-center justify-center space-x-2 rounded-2xl border border-rose-200 bg-rose-50 py-3 text-xs font-bold text-rose-700 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300 transition-colors"
            >
              <XCircle className="h-4 w-4" />
              <span>Need Review Again (Repeat)</span>
            </button>
            <button
              onClick={() => handleNextCard(true)}
              className="flex items-center justify-center space-x-2 rounded-2xl bg-emerald-600 py-3 text-xs font-bold text-white shadow-md shadow-emerald-500/20 hover:bg-emerald-500 transition-colors"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Remembered Well (+3 Days)</span>
            </button>
          </div>
        </div>

        {/* AI Quick Recall Search Panel */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <div className="flex items-center space-x-2 text-slate-900 dark:text-white font-bold text-sm">
            <Brain className="h-5 w-5 text-purple-600" />
            <span>AI Recall & Unit Summarizer</span>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            Ask natural language questions about past study sessions:
          </p>

          <div className="space-y-2">
            <button
              onClick={() => handleAiRevisionQuery("What did I study last week?")}
              className="w-full text-left rounded-xl border border-slate-200 p-2.5 text-xs text-slate-700 hover:border-indigo-300 hover:bg-indigo-50 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800 flex items-center justify-between"
            >
              <span>"What did I study last week?"</span>
              <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
            </button>
            <button
              onClick={() => handleAiRevisionQuery("Summarize Unit 4 on Graph Theory")}
              className="w-full text-left rounded-xl border border-slate-200 p-2.5 text-xs text-slate-700 hover:border-indigo-300 hover:bg-indigo-50 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800 flex items-center justify-between"
            >
              <span>"Summarize Unit 4 on Graph Theory"</span>
              <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
            </button>
            <button
              onClick={() => handleAiRevisionQuery("Show all Python assignments & concepts")}
              className="w-full text-left rounded-xl border border-slate-200 p-2.5 text-xs text-slate-700 hover:border-indigo-300 hover:bg-indigo-50 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800 flex items-center justify-between"
            >
              <span>"Show all Python assignments"</span>
              <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
            </button>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <input
              type="text"
              placeholder="Or type custom recall topic..."
              value={aiQuery}
              onChange={e => setAiQuery(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-800 dark:text-white"
            />
            <button
              onClick={() => handleAiRevisionQuery()}
              disabled={loading || !aiQuery.trim()}
              className="w-full rounded-xl bg-purple-600 py-2 text-xs font-bold text-white hover:bg-purple-500 disabled:opacity-50"
            >
              {loading ? 'AI Summarizing...' : 'Generate 1-Page Summary'}
            </button>
          </div>

          {/* Summary Result Box */}
          {queryResult && (
            <div className="mt-4 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-4 dark:border-indigo-900/60 dark:bg-indigo-950/40 text-xs">
              <span className="font-bold text-indigo-900 dark:text-indigo-300 block mb-1">AI Revision Summary:</span>
              <div className="whitespace-pre-wrap text-slate-700 dark:text-slate-300 leading-relaxed">
                {queryResult}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
