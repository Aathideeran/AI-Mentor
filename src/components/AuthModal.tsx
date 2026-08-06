import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import { X, Lock, Mail, User, Building, BookOpen, ShieldAlert, Sparkles, CheckCircle2 } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { login, registerUser, switchDemoUser } = useApp();

  const [mode, setMode] = useState<'login' | 'register_student' | 'register_teacher'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Student Form
  const [studentName, setStudentName] = useState('');
  const [registerNum, setRegisterNum] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [department, setDepartment] = useState('Computer Science & Engineering');
  const [year, setYear] = useState('3rd Year');
  const [section, setSection] = useState('Section A');
  const [studentPass, setStudentPass] = useState('');

  // Teacher Form
  const [teacherName, setTeacherName] = useState('');
  const [employeeId, setEmployeeId] = useState('');
  const [teacherEmail, setTeacherEmail] = useState('');
  const [teacherDept, setTeacherDept] = useState('Computer Science & Engineering');
  const [teacherSubjects, setTeacherSubjects] = useState('');
  const [teacherPass, setTeacherPass] = useState('');

  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    const res = login(email);
    if (res.success) {
      setMessage({ type: 'success', text: res.message });
      setTimeout(() => {
        onClose();
      }, 800);
    } else {
      setMessage({ type: 'error', text: res.message });
    }
  };

  const handleStudentRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    const res = registerUser({
      name: studentName,
      registerNumber: registerNum,
      email: studentEmail,
      department,
      year,
      section,
      role: 'student'
    });

    if (res.success) {
      setMessage({ type: 'success', text: res.message });
      // Reset form
      setStudentName('');
      setRegisterNum('');
      setStudentEmail('');
    } else {
      setMessage({ type: 'error', text: res.message });
    }
  };

  const handleTeacherRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    const res = registerUser({
      name: teacherName,
      employeeId,
      email: teacherEmail,
      department: teacherDept,
      subjects: teacherSubjects.split(',').map(s => s.trim()),
      role: 'teacher'
    });

    if (res.success) {
      setMessage({ type: 'success', text: res.message });
      setTeacherName('');
      setEmployeeId('');
      setTeacherEmail('');
    } else {
      setMessage({ type: 'error', text: res.message });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="w-full max-w-lg my-8 rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900 overflow-hidden">
        {/* Header Tabs */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/60">
          <div className="flex space-x-1 rounded-xl bg-slate-200/80 p-1 dark:bg-slate-700/80">
            <button
              onClick={() => { setMode('login'); setMessage(null); }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                mode === 'login' ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Portal Login
            </button>
            <button
              onClick={() => { setMode('register_student'); setMessage(null); }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                mode === 'register_student' ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Student Join
            </button>
            <button
              onClick={() => { setMode('register_teacher'); setMessage(null); }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                mode === 'register_teacher' ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Faculty Join
            </button>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-200 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Message Alert */}
        {message && (
          <div className={`m-4 p-3.5 rounded-2xl flex items-start space-x-2.5 text-xs ${
            message.type === 'success'
              ? 'bg-emerald-50 border border-emerald-200 text-emerald-800 dark:bg-emerald-950/50 dark:border-emerald-900 dark:text-emerald-300'
              : 'bg-rose-50 border border-rose-200 text-rose-800 dark:bg-rose-950/50 dark:border-rose-900 dark:text-rose-300'
          }`}>
            {message.type === 'success' ? <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" /> : <ShieldAlert className="h-4 w-4 shrink-0 text-rose-600 mt-0.5" />}
            <span>{message.text}</span>
          </div>
        )}

        <div className="p-6">
          {mode === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Institution Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    placeholder="e.g. alex.rivera@student.mentormind.edu"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 py-2 text-xs text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 py-2 text-xs text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-indigo-600 py-2.5 text-xs font-bold text-white shadow-lg shadow-indigo-500/20 hover:bg-indigo-500"
              >
                Sign In to MentorMind
              </button>

              {/* Quick Demo Fill Buttons */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-center">
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block mb-2">Or Quick Sign-in with Demo Credentials:</span>
                <div className="flex flex-wrap gap-2 justify-center">
                  <button
                    type="button"
                    onClick={() => { setEmail('alex.rivera@student.mentormind.edu'); setPassword('pass123'); }}
                    className="text-[11px] bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2.5 py-1 rounded-lg hover:bg-slate-200"
                  >
                    Alex (Student)
                  </button>
                  <button
                    type="button"
                    onClick={() => { setEmail('alan.turing@mentormind.edu'); setPassword('pass123'); }}
                    className="text-[11px] bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2.5 py-1 rounded-lg hover:bg-slate-200"
                  >
                    Prof. Turing (Teacher)
                  </button>
                  <button
                    type="button"
                    onClick={() => { setEmail('admin@mentormind.edu'); setPassword('pass123'); }}
                    className="text-[11px] bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2.5 py-1 rounded-lg hover:bg-slate-200"
                  >
                    Dr. Jenkins (Admin)
                  </button>
                </div>
              </div>
            </form>
          )}

          {mode === 'register_student' && (
            <form onSubmit={handleStudentRegisterSubmit} className="space-y-3">
              <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 p-2.5 text-[11px] text-amber-800 dark:text-amber-300 flex items-center space-x-2">
                <Sparkles className="h-4 w-4 shrink-0 text-amber-600" />
                <span>Student accounts require Administrator Approval before access is granted.</span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. David Kim"
                  value={studentName}
                  onChange={e => setStudentName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Register Number</label>
                  <input
                    type="text"
                    required
                    placeholder="REG-2026-089"
                    value={registerNum}
                    onChange={e => setRegisterNum(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Year</label>
                  <select
                    value={year}
                    onChange={e => setYear(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                  >
                    <option>1st Year</option>
                    <option>2nd Year</option>
                    <option>3rd Year</option>
                    <option>4th Year</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Department</label>
                  <select
                    value={department}
                    onChange={e => setDepartment(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                  >
                    <option>Computer Science & Engineering</option>
                    <option>Electronics & Communication</option>
                    <option>Information Technology</option>
                    <option>Mechanical Engineering</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Section</label>
                  <input
                    type="text"
                    value={section}
                    onChange={e => setSection(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Institution Email</label>
                <input
                  type="email"
                  required
                  placeholder="david.kim@student.mentormind.edu"
                  value={studentEmail}
                  onChange={e => setStudentEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Password</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={studentPass}
                  onChange={e => setStudentPass(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-indigo-600 py-2.5 text-xs font-bold text-white hover:bg-indigo-500 shadow-md shadow-indigo-500/20"
              >
                Submit Registration for Admin Approval
              </button>
            </form>
          )}

          {mode === 'register_teacher' && (
            <form onSubmit={handleTeacherRegisterSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Faculty Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dr. Michael Scott"
                  value={teacherName}
                  onChange={e => setTeacherName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Employee ID</label>
                  <input
                    type="text"
                    required
                    placeholder="EMP-301"
                    value={employeeId}
                    onChange={e => setEmployeeId(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Department</label>
                  <select
                    value={teacherDept}
                    onChange={e => setTeacherDept(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                  >
                    <option>Computer Science & Engineering</option>
                    <option>Electronics & Communication</option>
                    <option>Information Technology</option>
                    <option>Mechanical Engineering</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Subjects Taught (comma separated)</label>
                <input
                  type="text"
                  placeholder="e.g. Operating Systems, Computer Networks"
                  value={teacherSubjects}
                  onChange={e => setTeacherSubjects(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Faculty Email</label>
                <input
                  type="email"
                  required
                  placeholder="michael.scott@mentormind.edu"
                  value={teacherEmail}
                  onChange={e => setTeacherEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Password</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={teacherPass}
                  onChange={e => setTeacherPass(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-indigo-600 py-2.5 text-xs font-bold text-white hover:bg-indigo-500 shadow-md shadow-indigo-500/20"
              >
                Submit Faculty Access Request
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
