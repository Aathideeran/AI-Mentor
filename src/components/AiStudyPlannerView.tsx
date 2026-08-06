import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  CalendarDays,
  Sparkles,
  CheckCircle2,
  Clock,
  AlertTriangle,
  RotateCcw,
  Plus,
  BookOpen,
  Tag
} from 'lucide-react';

export const AiStudyPlannerView: React.FC = () => {
  const { currentUser, studyPlan, toggleStudyPlanItem, assignments, attendanceRecords } = useApp();

  const [loading, setLoading] = useState(false);
  const [availableHours, setAvailableHours] = useState(4);

  const pendingAssignmentsCount = assignments.length;

  const handleRegeneratePlan = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/ai/study-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: currentUser?.name || 'Student',
          upcomingDeadlines: assignments.map(a => ({ title: a.title, due: a.dueDate })),
          attendanceRate: 88,
          weakSubjects: ['Data Structures & Algorithms', 'Database Systems']
        })
      });

      const data = await response.json();
      if (data.success && data.plan) {
        // Updated plan
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 p-6 text-white shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="rounded-full bg-blue-500/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-200 backdrop-blur-md">
                Adaptive Study Planner
              </span>
              <Sparkles className="h-4 w-4 text-blue-300 animate-pulse" />
            </div>
            <h1 className="mt-2 text-2xl font-black tracking-tight">AI Personalized Schedule</h1>
            <p className="mt-1 text-xs text-blue-200 max-w-xl">
              MentorMind AI computes your optimal daily study schedule dynamically based on assignment deadlines, current attendance, weak subjects, and target exam dates.
            </p>
          </div>

          <button
            onClick={handleRegeneratePlan}
            disabled={loading}
            className="flex items-center space-x-2 rounded-2xl bg-white px-4 py-2.5 text-xs font-bold text-blue-900 shadow-md hover:bg-blue-50 disabled:opacity-50"
          >
            <RotateCcw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            <span>{loading ? 'AI Optimizing...' : 'Regenerate Schedule'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Schedule Time Slots */}
        <div className="lg:col-span-2 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <CalendarDays className="h-5 w-5 text-indigo-600" />
                <span>Today's Intelligent Schedule</span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Check off items as you complete them to increase your Productivity Score
              </p>
            </div>

            <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              {studyPlan.filter(i => i.completed).length} / {studyPlan.length} Done
            </span>
          </div>

          <div className="space-y-3">
            {studyPlan.map((item) => (
              <div
                key={item.id}
                onClick={() => toggleStudyPlanItem(item.id)}
                className={`flex cursor-pointer items-start justify-between rounded-2xl border p-4 transition-all ${
                  item.completed
                    ? 'border-emerald-200 bg-emerald-50/40 opacity-70 dark:border-emerald-950 dark:bg-emerald-950/20'
                    : 'border-slate-200 bg-slate-50/50 hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-800/40'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                    item.completed ? 'border-emerald-600 bg-emerald-600 text-white' : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-700'
                  }`}>
                    {item.completed && <CheckCircle2 className="h-3.5 w-3.5" />}
                  </div>

                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                        {item.timeSlot} ({item.durationMinutes}m)
                      </span>
                      <span className={`rounded px-1.5 py-0.2 text-[9px] font-bold uppercase ${
                        item.priority === 'high' ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300' : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                      }`}>
                        {item.priority}
                      </span>
                    </div>

                    <h4 className={`text-xs font-bold mt-1 ${item.completed ? 'line-through text-slate-500' : 'text-slate-900 dark:text-white'}`}>
                      {item.subject}: {item.description}
                    </h4>
                  </div>
                </div>

                <span className="rounded-xl bg-white px-2.5 py-1 text-[10px] font-semibold text-slate-600 shadow-sm dark:bg-slate-800 dark:text-slate-300 capitalize border border-slate-200 dark:border-slate-700">
                  {item.taskType}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Side Inputs & Factors */}
        <div className="space-y-4">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
            <h4 className="font-bold text-xs text-slate-900 dark:text-white uppercase tracking-wider">
              AI Schedule Drivers
            </h4>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
                <span className="text-slate-600 dark:text-slate-400">Upcoming Assignments:</span>
                <span className="font-bold text-indigo-600 dark:text-indigo-400">{pendingAssignmentsCount} Pending</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
                <span className="text-slate-600 dark:text-slate-400">Current Attendance Rate:</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">88.5% (Safe)</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
                <span className="text-slate-600 dark:text-slate-400">Target Weak Subject:</span>
                <span className="font-bold text-amber-600 dark:text-amber-400">Data Structures</span>
              </div>
            </div>

            <div className="pt-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Target Study Hours Today ({availableHours} Hours)
              </label>
              <input
                type="range"
                min="1"
                max="8"
                value={availableHours}
                onChange={e => setAvailableHours(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
