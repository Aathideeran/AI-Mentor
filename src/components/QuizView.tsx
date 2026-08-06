import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Quiz, QuizQuestion } from '../types';
import {
  HelpCircle,
  Sparkles,
  Plus,
  Clock,
  CheckCircle2,
  XCircle,
  Award,
  Trophy,
  RotateCcw,
  BookOpen
} from 'lucide-react';

export const QuizView: React.FC = () => {
  const { currentUser, quizzes, submitQuiz, quizSubmissions, createQuiz } = useApp();

  const isTeacher = currentUser?.role === 'teacher' || currentUser?.role === 'admin';

  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [submittedResult, setSubmittedResult] = useState<{ score: number; total: number } | null>(null);

  // AI Quiz Generation Form State
  const [showAiModal, setShowAiModal] = useState(false);
  const [genSubject, setGenSubject] = useState('Data Structures & Algorithms');
  const [genTopic, setGenTopic] = useState('Graph Algorithms & Dijkstra');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleStartQuiz = (q: Quiz) => {
    setActiveQuiz(q);
    setUserAnswers({});
    setSubmittedResult(null);
  };

  const handleSelectOption = (questionId: string, value: string) => {
    setUserAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const handleSubmitQuiz = () => {
    if (!activeQuiz) return;

    let score = 0;
    activeQuiz.questions.forEach(q => {
      const ans = userAnswers[q.id];
      if (ans && ans.toLowerCase().trim() === q.correctAnswer.toLowerCase().trim()) {
        score += Math.round(activeQuiz.totalMarks / activeQuiz.questions.length);
      }
    });

    submitQuiz({
      quizId: activeQuiz.id,
      score,
      totalMarks: activeQuiz.totalMarks,
      answers: userAnswers
    });

    setSubmittedResult({ score, total: activeQuiz.totalMarks });
  };

  const handleGenerateAiQuiz = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);

    try {
      const response = await fetch('/api/ai/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: genSubject,
          topic: genTopic,
          questionCount: 3
        })
      });

      const data = await response.json();
      if (data.success && data.quiz) {
        createQuiz({
          title: data.quiz.title || `AI Assessment: ${genTopic}`,
          subjectName: genSubject,
          durationMinutes: data.quiz.durationMinutes || 15,
          totalMarks: data.quiz.totalMarks || 30,
          questions: data.quiz.questions || [],
          isAiGenerated: true
        });
        setShowAiModal(false);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="flex items-center space-x-2 text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-wider">
            <HelpCircle className="h-4 w-4" />
            <span>Interactive Quiz & Assessment Portal</span>
          </div>
          <h1 className="mt-1 text-2xl font-black text-slate-900 dark:text-white">Knowledge Evaluation</h1>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {isTeacher ? 'Create custom quizzes or generate AI quizzes instantly from syllabus topics.' : 'Take quizzes, evaluate your grasp on subject units, and view instantaneous AI explanations.'}
          </p>
        </div>

        {isTeacher && (
          <button
            onClick={() => setShowAiModal(true)}
            className="flex items-center space-x-2 rounded-2xl bg-purple-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-purple-500/20 hover:bg-purple-500"
          >
            <Sparkles className="h-4 w-4" />
            <span>AI Generate Quiz</span>
          </button>
        )}
      </div>

      {!activeQuiz ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quizzes.map(q => (
            <div
              key={q.id}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-indigo-100 px-3 py-1 text-[10px] font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    {q.subjectName}
                  </span>
                  {q.isAiGenerated && (
                    <span className="flex items-center space-x-1 text-[10px] bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-bold dark:bg-purple-950 dark:text-purple-300">
                      <Sparkles className="h-3 w-3" />
                      <span>AI Generated</span>
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-sm font-bold text-slate-900 dark:text-white">{q.title}</h3>

                <div className="mt-4 flex items-center justify-between text-xs text-slate-500 border-t border-slate-100 pt-3 dark:border-slate-800">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-amber-500" />
                    {q.durationMinutes} mins
                  </span>
                  <span className="font-bold text-slate-900 dark:text-white">{q.questions.length} Questions</span>
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">{q.totalMarks} Marks</span>
                </div>
              </div>

              <button
                onClick={() => handleStartQuiz(q)}
                className="mt-6 w-full rounded-2xl bg-indigo-600 py-2.5 text-xs font-bold text-white hover:bg-indigo-500 shadow-md shadow-indigo-500/20"
              >
                Start Quiz
              </button>
            </div>
          ))}
        </div>
      ) : (
        /* Active Quiz Taking Interface */
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
            <div>
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">{activeQuiz.subjectName}</span>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">{activeQuiz.title}</h2>
            </div>

            <button
              onClick={() => setActiveQuiz(null)}
              className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300"
            >
              Exit Quiz
            </button>
          </div>

          {submittedResult ? (
            <div className="text-center py-8 space-y-4">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-300">
                <Trophy className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Quiz Completed!</h3>
              <p className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                Your Score: {submittedResult.score} / {submittedResult.total} Marks
              </p>

              <button
                onClick={() => setActiveQuiz(null)}
                className="rounded-2xl bg-indigo-600 px-6 py-2.5 text-xs font-bold text-white hover:bg-indigo-500 shadow-md"
              >
                Return to Quizzes
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {activeQuiz.questions.map((q, idx) => (
                <div key={q.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-900 dark:text-white">Q{idx + 1}. {q.question}</span>
                    <span className="text-[10px] uppercase font-bold text-indigo-600 dark:text-indigo-400">{q.type}</span>
                  </div>

                  {q.options && q.options.length > 0 ? (
                    <div className="space-y-2">
                      {q.options.map((opt, oIdx) => (
                        <label
                          key={oIdx}
                          className={`flex items-center space-x-3 p-3 rounded-xl border text-xs cursor-pointer transition-colors ${
                            userAnswers[q.id] === opt
                              ? 'border-indigo-600 bg-indigo-50 dark:border-indigo-500 dark:bg-indigo-950/60 font-semibold text-indigo-900 dark:text-indigo-200'
                              : 'border-slate-200 bg-white hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                          }`}
                        >
                          <input
                            type="radio"
                            name={`question-${q.id}`}
                            checked={userAnswers[q.id] === opt}
                            onChange={() => handleSelectOption(q.id, opt)}
                            className="accent-indigo-600"
                          />
                          <span>{opt}</span>
                        </label>
                      ))}
                    </div>
                  ) : (
                    <input
                      type="text"
                      placeholder="Type your answer..."
                      value={userAnswers[q.id] || ''}
                      onChange={e => handleSelectOption(q.id, e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    />
                  )}
                </div>
              ))}

              <button
                onClick={handleSubmitQuiz}
                className="w-full rounded-2xl bg-indigo-600 py-3 text-xs font-bold text-white shadow-lg hover:bg-indigo-500"
              >
                Submit Answers & Evaluate
              </button>
            </div>
          )}
        </div>
      )}

      {/* AI Quiz Generator Modal */}
      {showAiModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
              <Sparkles className="h-5 w-5 text-purple-600" />
              <span>AI Quiz Generator</span>
            </h3>

            <form onSubmit={handleGenerateAiQuiz} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Subject</label>
                <select
                  value={genSubject}
                  onChange={e => setGenSubject(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                >
                  <option>Data Structures & Algorithms</option>
                  <option>Relational & Distributed Databases</option>
                  <option>Digital Signal Processing</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Topic / Unit</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Graph Algorithms & Dijkstra"
                  value={genTopic}
                  onChange={e => setGenTopic(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAiModal(false)}
                  className="rounded-xl px-4 py-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isGenerating}
                  className="rounded-xl bg-purple-600 px-4 py-2 font-bold text-white hover:bg-purple-500 disabled:opacity-50"
                >
                  {isGenerating ? 'Gemini Generating...' : 'Generate Quiz'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
