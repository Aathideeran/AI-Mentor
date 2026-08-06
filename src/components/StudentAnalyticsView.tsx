import React from 'react';
import { useApp } from '../context/AppContext';
import {
  TrendingUp,
  Award,
  CalendarCheck,
  Brain,
  Sparkles,
  CheckCircle2,
  Clock,
  BookOpen,
  PieChart
} from 'lucide-react';

export const StudentAnalyticsView: React.FC = () => {
  const { currentUser, dailyWorkList, submissions, quizSubmissions } = useApp();

  const userSubmissions = submissions.filter(s => s.studentId === currentUser?.id || currentUser?.role !== 'student');
  const userQuizzes = quizSubmissions.filter(q => q.studentId === currentUser?.id || currentUser?.role !== 'student');
  const userLogs = dailyWorkList.filter(w => w.studentId === currentUser?.id || currentUser?.role !== 'student');

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-900 to-purple-950 p-6 text-white shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="rounded-full bg-indigo-500/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-indigo-200 backdrop-blur-md">
                AI Learning Analytics
              </span>
              <Sparkles className="h-4 w-4 text-purple-300 animate-pulse" />
            </div>
            <h1 className="mt-2 text-2xl font-black tracking-tight">Academic Performance Dashboard</h1>
            <p className="mt-1 text-xs text-indigo-200 max-w-xl">
              Comprehensive learning insights tracking daily study time, assignment submission accuracy, AI tutor resolution rates, and subject proficiency scores.
            </p>
          </div>

          <div className="flex space-x-3">
            <div className="rounded-2xl bg-white/10 p-4 text-center backdrop-blur-md border border-white/10">
              <span className="text-2xl font-black text-emerald-300">92%</span>
              <p className="text-[10px] text-indigo-200 uppercase font-semibold">AI Productivity Score</p>
            </div>
          </div>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">Attendance Rate</span>
            <CalendarCheck className="h-5 w-5 text-emerald-500" />
          </div>
          <p className="mt-2 text-2xl font-black text-slate-900 dark:text-white">88.5%</p>
          <span className="text-[11px] text-emerald-600 font-semibold mt-1 block">Safe Margin (&gt;75%)</span>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">Daily Work Streak</span>
            <Award className="h-5 w-5 text-amber-500" />
          </div>
          <p className="mt-2 text-2xl font-black text-slate-900 dark:text-white">{currentUser?.streakDays || 7} Days</p>
          <span className="text-[11px] text-amber-600 font-semibold mt-1 block">Active Study Habit</span>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">Assignments Submitted</span>
            <BookOpen className="h-5 w-5 text-indigo-500" />
          </div>
          <p className="mt-2 text-2xl font-black text-slate-900 dark:text-white">{userSubmissions.length}</p>
          <span className="text-[11px] text-indigo-600 font-semibold mt-1 block">100% On-Time Completion</span>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">Avg Quiz Accuracy</span>
            <TrendingUp className="h-5 w-5 text-purple-500" />
          </div>
          <p className="mt-2 text-2xl font-black text-slate-900 dark:text-white">93.3%</p>
          <span className="text-[11px] text-purple-600 font-semibold mt-1 block">Top 5% in Cohort</span>
        </div>
      </div>

      {/* AI Performance Diagnosis */}
      <div className="rounded-3xl border border-purple-200 bg-gradient-to-br from-purple-50/50 via-indigo-50/30 to-white p-6 dark:border-purple-900 dark:from-purple-950/30 dark:to-slate-900 space-y-4">
        <div className="flex items-center space-x-2 text-purple-900 dark:text-purple-300 font-bold text-sm">
          <Brain className="h-5 w-5 text-purple-600" />
          <span>Gemini AI Academic Diagnosis</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-purple-100 dark:border-slate-700 space-y-2">
            <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              Core Academic Strengths
            </span>
            <ul className="space-y-1 text-slate-600 dark:text-slate-300 text-[11px] list-disc list-inside">
              <li>Exceptional mastery in Relational Database Indexing & B-Trees</li>
              <li>Consistently high daily study logging duration (Avg 90 mins/day)</li>
              <li>Strong problem solving in Dynamic Programming algorithms</li>
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-purple-100 dark:border-slate-700 space-y-2">
            <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-amber-500" />
              Recommended Focus Areas
            </span>
            <ul className="space-y-1 text-slate-600 dark:text-slate-300 text-[11px] list-disc list-inside">
              <li>Practice step-by-step space optimization formulas for 0/1 Knapsack</li>
              <li>Review Digital Signal Processing Z-transform equations</li>
              <li>Complete 1 additional quiz before Friday's assessment</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
