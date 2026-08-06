import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Search, X, Users, BookOpen, FileCheck2, Brain, Sparkles, ArrowRight } from 'lucide-react';

interface CommandPaletteProps {
  onSelectTab: (tab: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ onSelectTab }) => {
  const { isCommandPaletteOpen, setIsCommandPaletteOpen, users, courses, assignments } = useApp();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(!isCommandPaletteOpen);
      }
      if (e.key === 'Escape' && isCommandPaletteOpen) {
        setIsCommandPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCommandPaletteOpen, setIsCommandPaletteOpen]);

  if (!isCommandPaletteOpen) return null;

  const filteredUsers = query
    ? users.filter(u => u.name.toLowerCase().includes(query.toLowerCase()) || u.email.toLowerCase().includes(query.toLowerCase()))
    : users.slice(0, 3);

  const filteredCourses = query
    ? courses.filter(c => c.title.toLowerCase().includes(query.toLowerCase()) || c.code.toLowerCase().includes(query.toLowerCase()))
    : courses.slice(0, 3);

  const filteredAssignments = query
    ? assignments.filter(a => a.title.toLowerCase().includes(query.toLowerCase()) || a.subjectName.toLowerCase().includes(query.toLowerCase()))
    : assignments.slice(0, 3);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900 overflow-hidden">
        {/* Search Bar Input */}
        <div className="flex items-center border-b border-slate-200 px-4 dark:border-slate-800">
          <Search className="h-5 w-5 text-slate-400" />
          <input
            type="text"
            autoFocus
            placeholder="Type a command or search students, courses, assignments..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent px-3 py-4 text-sm text-slate-900 placeholder-slate-400 focus:outline-none dark:text-white"
          />
          <button
            onClick={() => setIsCommandPaletteOpen(false)}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Results Sections */}
        <div className="max-h-96 overflow-y-auto p-3 space-y-4">
          {/* Quick AI Action Shortcuts */}
          <div>
            <span className="px-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Quick AI Actions
            </span>
            <div className="mt-1.5 space-y-1">
              <button
                onClick={() => { onSelectTab('ai_tutor'); setIsCommandPaletteOpen(false); }}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 dark:text-slate-300 dark:hover:bg-indigo-950/40 dark:hover:text-indigo-400 transition-colors"
              >
                <div className="flex items-center space-x-2">
                  <Brain className="h-4 w-4 text-indigo-500" />
                  <span>Ask AI Tutor a question</span>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
              </button>
              <button
                onClick={() => { onSelectTab('daily_work'); setIsCommandPaletteOpen(false); }}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 dark:text-slate-300 dark:hover:bg-indigo-950/40 dark:hover:text-indigo-400 transition-colors"
              >
                <div className="flex items-center space-x-2">
                  <Sparkles className="h-4 w-4 text-purple-500" />
                  <span>Upload Daily Work for AI Analysis</span>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
              </button>
            </div>
          </div>

          {/* Users */}
          {filteredUsers.length > 0 && (
            <div>
              <span className="px-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Students & Staff ({filteredUsers.length})
              </span>
              <div className="mt-1.5 space-y-1">
                {filteredUsers.map(u => (
                  <div
                    key={u.id}
                    className="flex items-center justify-between rounded-xl p-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center space-x-2.5">
                      <Users className="h-4 w-4 text-slate-400" />
                      <div>
                        <p className="text-xs font-semibold text-slate-900 dark:text-white">{u.name}</p>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400">{u.email} • {u.role}</p>
                      </div>
                    </div>
                    <span className="text-[10px] bg-slate-200 px-2 py-0.5 rounded text-slate-700 dark:bg-slate-700 dark:text-slate-300 capitalize">
                      {u.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Courses */}
          {filteredCourses.length > 0 && (
            <div>
              <span className="px-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Courses & Subjects ({filteredCourses.length})
              </span>
              <div className="mt-1.5 space-y-1">
                {filteredCourses.map(c => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between rounded-xl p-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center space-x-2.5">
                      <BookOpen className="h-4 w-4 text-slate-400" />
                      <div>
                        <p className="text-xs font-semibold text-slate-900 dark:text-white">{c.code}: {c.title}</p>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400">{c.department} • {c.teacherName}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Assignments */}
          {filteredAssignments.length > 0 && (
            <div>
              <span className="px-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Assignments ({filteredAssignments.length})
              </span>
              <div className="mt-1.5 space-y-1">
                {filteredAssignments.map(a => (
                  <div
                    key={a.id}
                    className="flex items-center justify-between rounded-xl p-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center space-x-2.5">
                      <FileCheck2 className="h-4 w-4 text-slate-400" />
                      <div>
                        <p className="text-xs font-semibold text-slate-900 dark:text-white">{a.title}</p>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400">{a.subjectName} • Due: {a.dueDate}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-4 py-2 text-[10px] text-slate-500 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-400">
          <span>Search powered by MentorMind Global Index</span>
          <span>Press <kbd className="rounded bg-slate-200 px-1 dark:bg-slate-700">ESC</kbd> to exit</span>
        </div>
      </div>
    </div>
  );
};
