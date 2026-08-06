import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Users,
  AlertTriangle,
  Sparkles,
  CheckCircle2,
  Calendar,
  BookOpen,
  Award,
  TrendingDown,
  Clock,
  Send,
  Plus
} from 'lucide-react';

export const TeacherDashboard: React.FC = () => {
  const {
    currentUser,
    users,
    riskAlerts,
    attendanceRecords,
    markAttendance,
    assignments,
    submissions
  } = useApp();

  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedCourse, setSelectedCourse] = useState('Data Structures & Algorithms');
  const [attendanceState, setAttendanceState] = useState<Record<string, 'present' | 'absent' | 'late'>>({});

  const students = users.filter(u => u.role === 'student' && u.status === 'approved');

  const handleMarkChange = (studentId: string, status: 'present' | 'absent' | 'late') => {
    setAttendanceState(prev => ({ ...prev, [studentId]: status }));
  };

  const handleSaveAttendance = () => {
    const recordsToSave = students.map(st => ({
      studentId: st.id,
      studentName: st.name,
      courseName: selectedCourse,
      date: selectedDate,
      status: attendanceState[st.id] || 'present'
    }));

    markAttendance(recordsToSave);
    alert('Attendance successfully recorded and synced!');
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 text-white shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="rounded-full bg-indigo-500/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-indigo-200 backdrop-blur-md">
                Faculty Academic Hub
              </span>
              <Sparkles className="h-4 w-4 text-purple-300 animate-pulse" />
            </div>
            <h1 className="mt-2 text-2xl font-black tracking-tight">Welcome, {currentUser?.name || 'Professor'}</h1>
            <p className="mt-1 text-xs text-indigo-200 max-w-xl">
              Monitor student academic performance, conduct attendance marking, review AI student risk alerts, and evaluate coursework.
            </p>
          </div>

          <div className="flex space-x-3">
            <div className="rounded-2xl bg-white/10 p-3 text-center backdrop-blur-md border border-white/10">
              <span className="text-xl font-black">{students.length}</span>
              <p className="text-[10px] text-indigo-200 uppercase font-semibold">Active Students</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-3 text-center backdrop-blur-md border border-white/10">
              <span className="text-xl font-black text-amber-300">{riskAlerts.length}</span>
              <p className="text-[10px] text-indigo-200 uppercase font-semibold">AI Risk Alerts</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Attendance Marking Module */}
        <div className="lg:col-span-2 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Calendar className="h-5 w-5 text-indigo-600" />
                <span>Daily Course Attendance Register</span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Mark student presence for today's lecture</p>
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="date"
                value={selectedDate}
                onChange={e => setSelectedDate(e.target.value)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs dark:border-slate-800 dark:bg-slate-800 dark:text-white"
              />
            </div>
          </div>

          <div className="space-y-3">
            {students.map(st => (
              <div key={st.id} className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 text-xs">
                <div className="flex items-center space-x-3">
                  <img src={st.avatar} alt="" className="h-8 w-8 rounded-xl object-cover" />
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white block">{st.name}</span>
                    <span className="text-[10px] text-slate-500">{st.registerNumber} • {st.department}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => handleMarkChange(st.id, 'present')}
                    className={`rounded-xl px-3 py-1 text-[11px] font-bold transition-colors ${
                      (attendanceState[st.id] || 'present') === 'present'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                    }`}
                  >
                    Present
                  </button>
                  <button
                    onClick={() => handleMarkChange(st.id, 'absent')}
                    className={`rounded-xl px-3 py-1 text-[11px] font-bold transition-colors ${
                      attendanceState[st.id] === 'absent'
                        ? 'bg-rose-600 text-white'
                        : 'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                    }`}
                  >
                    Absent
                  </button>
                  <button
                    onClick={() => handleMarkChange(st.id, 'late')}
                    className={`rounded-xl px-3 py-1 text-[11px] font-bold transition-colors ${
                      attendanceState[st.id] === 'late'
                        ? 'bg-amber-600 text-white'
                        : 'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                    }`}
                  >
                    Late
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={handleSaveAttendance}
            className="w-full rounded-2xl bg-indigo-600 py-3 text-xs font-bold text-white hover:bg-indigo-500 shadow-md shadow-indigo-500/20"
          >
            Save & Publish Attendance Record
          </button>
        </div>

        {/* AI Risk Alert Panel */}
        <div className="rounded-3xl border border-rose-200 bg-rose-50/30 p-6 dark:border-rose-950 dark:bg-rose-950/10 space-y-4">
          <div className="flex items-center space-x-2 text-rose-700 dark:text-rose-400 font-bold text-sm">
            <AlertTriangle className="h-5 w-5" />
            <span>AI Academic At-Risk Detection</span>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-300">
            Automated predictive analysis flags students exhibiting attendance drops or declining assignment scores:
          </p>

          <div className="space-y-3">
            {riskAlerts.map(ra => (
              <div key={ra.id} className="p-3.5 rounded-2xl bg-white border border-rose-200 dark:bg-slate-900 dark:border-rose-900/60 text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 dark:text-white">{ra.studentName}</span>
                  <span className="rounded bg-rose-100 text-rose-700 px-2 py-0.5 text-[9px] font-bold uppercase dark:bg-rose-950 dark:text-rose-300">
                    {ra.riskLevel} Risk
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">{ra.reason}</p>
                <div className="pt-2 text-[10px] text-indigo-600 dark:text-indigo-400 font-semibold">
                  💡 Recommendation: {ra.recommendedAction}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
