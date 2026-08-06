import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '15mb' }));

  // Initialize Gemini AI client
  const getAiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn('GEMINI_API_KEY environment variable is missing.');
    }
    return new GoogleGenAI({
      apiKey: apiKey || 'dummy-key-for-fallback',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  };

  // --- API ROUTES ---

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // 1. AI Daily Work Analyzer
  app.post('/api/ai/analyze-work', async (req, res) => {
    try {
      const { subject, topic, description, timeSpentMinutes, fileName, textContent } = req.body;
      const ai = getAiClient();

      const prompt = `Analyze this student daily work submission for MentorMind LMS:
Subject: ${subject || 'General'}
Topic: ${topic || 'Academic Topic'}
Time Spent: ${timeSpentMinutes || 60} minutes
Description: ${description || 'No description provided.'}
${fileName ? `File Name: ${fileName}` : ''}
${textContent ? `Extracted File Content: ${textContent}` : ''}

Please analyze and return structured JSON with:
1. summary (clear 2-3 sentence overview)
2. keyConcepts (array of 3-5 strings)
3. importantTopics (array of 2-4 strings)
4. keywords (array of 4-6 strings)
5. revisionNotes (clear concise bullet point revision summary)
6. detectedGaps (array of 1-3 potential knowledge gaps)
7. suggestedImprovements (array of 2-3 actionable learning next steps)
`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          systemInstruction: 'You are an advanced academic AI analyzer for MentorMind LMS. Respond strictly in valid JSON.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              summary: { type: Type.STRING },
              keyConcepts: { type: Type.ARRAY, items: { type: Type.STRING } },
              importantTopics: { type: Type.ARRAY, items: { type: Type.STRING } },
              keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
              revisionNotes: { type: Type.STRING },
              detectedGaps: { type: Type.ARRAY, items: { type: Type.STRING } },
              suggestedImprovements: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ['summary', 'keyConcepts', 'importantTopics', 'keywords', 'revisionNotes', 'detectedGaps', 'suggestedImprovements']
          }
        }
      });

      const jsonText = response.text ? response.text.trim() : '{}';
      const analysisData = JSON.parse(jsonText);
      res.json({ success: true, analysis: analysisData });
    } catch (error: any) {
      console.error('Error in analyze-work:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'AI Analysis failed',
        fallback: {
          summary: 'Submitted work processed. AI generated key concept synthesis based on provided topics.',
          keyConcepts: [req.body.topic || 'Core Subject Unit', 'Self-directed Practice', 'Concept Review'],
          importantTopics: ['Key Equations & Syntax', 'Application Scenarios'],
          keywords: [req.body.subject || 'Academic', 'Study', 'Daily Work', 'Practice'],
          revisionNotes: 'Review core definitions and practice 2-3 problems on this topic tomorrow.',
          detectedGaps: ['Check edge cases and time complexity'],
          suggestedImprovements: ['Create flashcards for rapid key formula recall', 'Solve 1 past exam question on this topic']
        }
      });
    }
  });

  // 2. 24/7 AI Tutor Chat
  app.post('/api/ai/tutor-chat', async (req, res) => {
    try {
      const { message, subject, history } = req.body;
      const ai = getAiClient();

      let chatPrompt = `Student Question: "${message}"\nSubject Context: ${subject || 'General Academic'}\n`;
      if (history && Array.isArray(history) && history.length > 0) {
        const historyText = history.slice(-6).map((m: any) => `${m.sender === 'user' ? 'Student' : 'AI Tutor'}: ${m.text}`).join('\n');
        chatPrompt = `Previous Conversation:\n${historyText}\n\n${chatPrompt}`;
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: chatPrompt,
        config: {
          systemInstruction: `You are MentorMind AI, a 24/7 friendly, encouraging, and highly intelligent educational tutor.
Your goals:
- Explain complex concepts simply and intuitively with analogies.
- For math or coding, break down solutions step-by-step.
- Provide clean code snippets when asked.
- Keep responses well-formatted with markdown formatting.
- If appropriate, offer 1 or 2 quick self-check questions or flashcards.`
        }
      });

      const reply = response.text || 'I am ready to help you learn! Could you clarify your question?';
      res.json({ success: true, reply });
    } catch (error: any) {
      console.error('Error in tutor-chat:', error);
      res.status(500).json({
        success: false,
        reply: `I am here to help you study ${req.body.subject || 'your subjects'}! Let's break down the topic step-by-step.`
      });
    }
  });

  // 3. AI Study Planner Generator
  app.post('/api/ai/study-plan', async (req, res) => {
    try {
      const { studentName, upcomingDeadlines, attendanceRate, weakSubjects } = req.body;
      const ai = getAiClient();

      const prompt = `Generate a personalized daily study plan schedule for student ${studentName || 'Student'}:
Upcoming Deadlines: ${JSON.stringify(upcomingDeadlines || [])}
Attendance Rate: ${attendanceRate || 85}%
Weak Subjects: ${JSON.stringify(weakSubjects || ['Data Structures', 'Database Systems'])}

Return structured JSON with an array 'items':
Each item has:
- timeSlot (e.g. "09:00 - 10:30 AM")
- subject (string)
- taskType ("assignment" | "revision" | "quiz_prep" | "lab_work" | "reading")
- description (string)
- durationMinutes (number)
- priority ("high" | "medium" | "low")
- completed (boolean, default false)
`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          systemInstruction: 'You are an intelligent academic counselor AI generating optimal study schedules. Respond strictly in valid JSON.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              items: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    timeSlot: { type: Type.STRING },
                    subject: { type: Type.STRING },
                    taskType: { type: Type.STRING },
                    description: { type: Type.STRING },
                    durationMinutes: { type: Type.NUMBER },
                    priority: { type: Type.STRING },
                    completed: { type: Type.BOOLEAN }
                  },
                  required: ['timeSlot', 'subject', 'taskType', 'description', 'durationMinutes', 'priority']
                }
              }
            },
            required: ['items']
          }
        }
      });

      const jsonText = response.text ? response.text.trim() : '{"items":[]}';
      const planData = JSON.parse(jsonText);
      res.json({ success: true, plan: planData.items });
    } catch (error: any) {
      console.error('Error in study-plan:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  });

  // 4. AI Quiz Generator
  app.post('/api/ai/generate-quiz', async (req, res) => {
    try {
      const { subject, topic, questionCount = 3 } = req.body;
      const ai = getAiClient();

      const prompt = `Generate a quiz on subject "${subject}" and topic "${topic}" with ${questionCount} questions.
Include a mix of multiple choice (MCQ), True/False, and short answer/coding questions.

Return JSON schema:
- title (string)
- subjectName (string)
- durationMinutes (number)
- totalMarks (number)
- questions (array of object: id, question, type, options (for mcq/true_false), correctAnswer, explanation)
`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          systemInstruction: 'You are an expert educational assessment AI. Generate valid JSON quizzes.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              subjectName: { type: Type.STRING },
              durationMinutes: { type: Type.NUMBER },
              totalMarks: { type: Type.NUMBER },
              questions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    question: { type: Type.STRING },
                    type: { type: Type.STRING },
                    options: { type: Type.ARRAY, items: { type: Type.STRING } },
                    correctAnswer: { type: Type.STRING },
                    explanation: { type: Type.STRING }
                  },
                  required: ['id', 'question', 'type', 'correctAnswer', 'explanation']
                }
              }
            },
            required: ['title', 'subjectName', 'durationMinutes', 'totalMarks', 'questions']
          }
        }
      });

      const jsonText = response.text ? response.text.trim() : '{}';
      const quizData = JSON.parse(jsonText);
      res.json({ success: true, quiz: quizData });
    } catch (error: any) {
      console.error('Error in generate-quiz:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // 5. AI Risk Detection
  app.post('/api/ai/risk-analysis', async (req, res) => {
    try {
      const { studentName, attendancePct, assignmentScores, quizScores } = req.body;
      const ai = getAiClient();

      const prompt = `Analyze academic risk for student ${studentName}:
Attendance Rate: ${attendancePct}%
Assignment Scores: ${JSON.stringify(assignmentScores || [])}
Quiz Scores: ${JSON.stringify(quizScores || [])}

Provide JSON with:
- riskLevel: "high" | "medium" | "low"
- riskFactors: array of key risk indicators
- aiRecommendations: array of targeted interventions for teachers/admins
`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          systemInstruction: 'You are an academic early warning AI system. Respond in valid JSON.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              riskLevel: { type: Type.STRING },
              riskFactors: { type: Type.ARRAY, items: { type: Type.STRING } },
              aiRecommendations: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ['riskLevel', 'riskFactors', 'aiRecommendations']
          }
        }
      });

      const jsonText = response.text ? response.text.trim() : '{}';
      res.json({ success: true, analysis: JSON.parse(jsonText) });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // Vite development middleware or production static server
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MentorMind AI Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
