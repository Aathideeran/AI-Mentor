import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DailyWork } from '../types';
import {
  Clock,
  Sparkles,
  UploadCloud,
  FileText,
  Search,
  CheckCircle2,
  Calendar,
  BookOpen,
  Brain,
  AlertCircle,
  TrendingUp,
  FileCode,
  Tag
} from 'lucide-react';

export const DailyWorkView: React.FC = () => {
  const { currentUser, dailyWorkList, addDailyWork } = useApp();

  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [subject, setSubject] = useState('Data Structures & Algorithms');
  const [topic, setTopic] = useState('');
  const [description, setDescription] = useState('');
  const [timeSpentMinutes, setTimeSpentMinutes] = useState(90);
  const [remarks, setRemarks] = useState('');
  const [fileName, setFileName] = useState('');
  const [fileType, setFileType] = useState('pdf');

  const [searchQuery, setSearchQuery] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState<'submit' | 'history'>('submit');
  const [selectedWorkForModal, setSelectedWorkForModal] = useState<DailyWork | null>(null);

  const userDailyWork = dailyWorkList.filter(
    w => w.studentId === currentUser?.id || currentUser?.role !== 'student'
  );

  const filteredWork = userDailyWork.filter(w =>
    w.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
    w.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
    w.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFileName(file.name);
      const ext = file.name.split('.').pop()?.toLowerCase() || 'pdf';
      if (['py', 'cpp', 'js', 'ts', 'java'].includes(ext)) setFileType('code');
      else if (['ppt', 'pptx'].includes(ext)) setFileType('ppt');
      else if (['png', 'jpg', 'jpeg'].includes(ext)) setFileType('image');
      else setFileType(ext);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setIsSubmitting(true);
    try {
      const createdWork = await addDailyWork({
        date,
        subject,
        topic,
        description,
        timeSpentMinutes: Number(timeSpentMinutes),
        remarks,
        fileName: fileName || undefined,
        fileType
      });

      // Clear form
      setTopic('');
      setDescription('');
      setRemarks('');
      setFileName('');
      setSelectedWorkForModal(createdWork);
      setActiveTab('history');
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-800 to-purple-900 p-6 text-white shadow-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-indigo-200 backdrop-blur-md">
                Automated AI Work Analyzer
              </span>
              <span className="flex items-center space-x-1 text-xs text-indigo-300">
                <Sparkles className="h-3.5 w-3.5 text-purple-300" />
                <span>Gemini API Powered</span>
              </span>
            </div>
            <h1 className="mt-2 text-2xl font-black tracking-tight">Daily Academic Work Log</h1>
            <p className="mt-1 text-xs text-indigo-200 max-w-xl">
              Submit your study logs, notes, code, and PDFs daily. The Gemini AI engine automatically summarizes concepts, extracts keywords, flags knowledge gaps, and creates spaced revision notes.
            </p>
          </div>

          <div className="flex rounded-2xl bg-white/10 p-1 backdrop-blur-md">
            <button
              onClick={() => setActiveTab('submit')}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                activeTab === 'submit' ? 'bg-white text-indigo-900 shadow-md' : 'text-white hover:bg-white/10'
              }`}
            >
              Log Daily Work
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                activeTab === 'history' ? 'bg-white text-indigo-900 shadow-md' : 'text-white hover:bg-white/10'
              }`}
            >
              Timeline History ({userDailyWork.length})
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'submit' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form */}
          <div className="lg:col-span-2 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
              <Clock className="h-5 w-5 text-indigo-600" />
              <span>Record Academic Work & Attach Files</span>
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Log Date
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={e => setDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Subject Name
                  </label>
                  <select
                    value={subject}
                    onChange={e => setSubject(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                  >
                    <option>Data Structures & Algorithms</option>
                    <option>Relational & Distributed Databases</option>
                    <option>Digital Signal Processing</option>
                    <option>Software Engineering</option>
                    <option>Python Programming</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Topic Covered *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dynamic Programming - 0/1 Knapsack & Edit Distance"
                  value={topic}
                  onChange={e => setTopic(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Time Spent (Minutes)
                  </label>
                  <input
                    type="number"
                    min="15"
                    max="480"
                    value={timeSpentMinutes}
                    onChange={e => setTimeSpentMinutes(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Attach Academic File (PDF, DOCX, Code, Images)
                  </label>
                  <div className="relative">
                    <input
                      type="file"
                      onChange={handleFileChange}
                      className="hidden"
                      id="daily-work-file-input"
                    />
                    <label
                      htmlFor="daily-work-file-input"
                      className="flex cursor-pointer items-center justify-between rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    >
                      <span className="truncate">{fileName || 'Choose file...'}</span>
                      <UploadCloud className="h-4 w-4 text-indigo-500 shrink-0 ml-2" />
                    </label>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Description of Study Work Done
                </label>
                <textarea
                  rows={3}
                  placeholder="Detail your key takeaways, solved equations, code functions written, or chapters read..."
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Personal Remarks & Doubts
                </label>
                <input
                  type="text"
                  placeholder="e.g. Understood state formula, need practice on space optimization"
                  value={remarks}
                  onChange={e => setRemarks(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center space-x-2 rounded-xl bg-indigo-600 py-3 text-xs font-bold text-white shadow-lg shadow-indigo-500/20 hover:bg-indigo-500 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Brain className="h-4 w-4 animate-spin" />
                    <span>Gemini AI is analyzing document & generating summary...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    <span>Submit Work & Trigger AI Analysis</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* AI Feature Info Card */}
          <div className="rounded-3xl border border-purple-200 bg-gradient-to-br from-purple-50/50 via-indigo-50/30 to-white p-6 dark:border-purple-900 dark:from-purple-950/30 dark:to-slate-900">
            <div className="flex items-center space-x-2 text-purple-700 dark:text-purple-300">
              <Brain className="h-5 w-5" />
              <h4 className="font-bold text-sm">How AI Analysis Works</h4>
            </div>

            <ul className="mt-4 space-y-3 text-xs text-slate-600 dark:text-slate-300">
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><b>Instant Summarization:</b> Converts pages of notes into concise 3-sentence executive summaries.</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><b>Concept Extraction:</b> Identifies foundational formulas, data models, and core algorithms.</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><b>Knowledge Gap Detection:</b> Flags unaddressed edge cases or prerequisite gaps automatically.</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><b>Spaced Revision Generator:</b> Auto-builds quick notes for your end-of-week revision plan.</span>
              </li>
            </ul>

            <div className="mt-6 p-4 rounded-2xl bg-white border border-purple-100 dark:bg-slate-800 dark:border-slate-700">
              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                AI Productivity Tip
              </span>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                Log work daily to keep your <b>{currentUser?.streakDays || 7}-day learning streak</b> active and maintain a high AI Productivity Score!
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* Timeline History */
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search daily work logs by subject, topic, or description..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-white pl-9 pr-4 py-2 text-xs text-slate-900 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {filteredWork.map(work => (
              <div
                key={work.id}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 transition-all hover:border-indigo-300 dark:hover:border-indigo-800"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4 dark:border-slate-800">
                  <div className="flex items-center space-x-3">
                    <span className="rounded-2xl bg-indigo-50 p-2.5 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300">
                      <BookOpen className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                        {work.subject}
                      </span>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">{work.topic}</h3>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 text-xs text-slate-500 dark:text-slate-400">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{work.date}</span>
                    <span>•</span>
                    <Clock className="h-3.5 w-3.5 text-amber-500" />
                    <span>{work.timeSpentMinutes} mins</span>
                  </div>
                </div>

                <p className="mt-3 text-xs text-slate-600 dark:text-slate-300">
                  {work.description}
                </p>

                {/* AI Summary Box */}
                {work.aiAnalysis && (
                  <div className="mt-4 rounded-2xl border border-purple-100 bg-purple-50/50 p-4 dark:border-purple-900/50 dark:bg-purple-950/20">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-xs font-bold text-purple-900 dark:text-purple-300">
                        <Sparkles className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                        <span>AI Analysis Summary</span>
                      </div>
                    </div>

                    <p className="mt-2 text-xs text-slate-700 dark:text-slate-300">
                      {work.aiAnalysis.summary}
                    </p>

                    {/* Key concepts & revision notes */}
                    <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3 pt-3 border-t border-purple-200/50 dark:border-purple-900/50 text-xs">
                      <div>
                        <span className="font-semibold text-slate-900 dark:text-white block mb-1">Key Concepts:</span>
                        <div className="flex flex-wrap gap-1">
                          {work.aiAnalysis.keyConcepts.map((kc, idx) => (
                            <span key={idx} className="rounded-lg bg-white px-2 py-0.5 text-[10px] font-medium text-purple-700 shadow-sm dark:bg-slate-800 dark:text-purple-300">
                              {kc}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="font-semibold text-slate-900 dark:text-white block mb-1">Revision Notes:</span>
                        <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                          {work.aiAnalysis.revisionNotes}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
