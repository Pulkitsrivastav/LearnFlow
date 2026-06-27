import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router';
import { Clock, ArrowLeft, ArrowRight, CheckCircle, HelpCircle } from 'lucide-react';
import { quizzes } from '../../data/quizzes';

// A mock sample quiz for demo purposes
const sampleQuizData = {
  id: 'q1',
  title: 'React Hooks Mastery',
  questions: [
    { id: 1, question: 'What hook would you use to perform side effects in a component?', options: ['useRef', 'useEffect', 'useMemo', 'useCallback'], correctAnswer: 1 },
    { id: 2, question: 'What does useState return?', options: ['The current state value', 'A function to update state', 'An array with state and setter', 'An object with state properties'], correctAnswer: 2 },
    { id: 3, question: 'When should you use useMemo?', options: ['For every calculation', 'For expensive computations', 'For storing DOM references', 'For handling events'], correctAnswer: 1 },
    { id: 4, question: 'What is the purpose of the dependency array in useEffect?', options: ['To list all state variables', 'To control when the effect re-runs', 'To pass props to children', 'To memoize the effect'], correctAnswer: 1 },
    { id: 5, question: 'Which hook persists a value across renders without causing re-renders?', options: ['useState', 'useReducer', 'useRef', 'useContext'], correctAnswer: 2 },
  ]
};

export default function QuizAttempt() {
  const { id } = useParams();
  const navigate = useNavigate();
  const quizInfo = quizzes.find(q => q.id === id) || quizzes[0];
  const quiz = sampleQuizData; // Normally we'd fetch the full quiz data based on ID

  const [started, setStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(quizInfo.duration * 60);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (started && !submitted && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            setSubmitted(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [started, submitted, timeLeft]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handleAnswer = (optionIdx) => {
    if (submitted) return;
    setAnswers(prev => ({ ...prev, [currentQuestion]: optionIdx }));
  };

  const calculateScore = () => {
    let score = 0;
    quiz.questions.forEach((q, idx) => {
      if (answers[idx] === q.correctAnswer) score++;
    });
    return Math.round((score / quiz.questions.length) * 100);
  };

  if (!started) {
    return (
      <div className="max-w-3xl mx-auto py-12 animate-fade-in">
        <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-8 text-center">
          <div className="w-16 h-16 bg-[var(--lf-accent-subtle)] rounded-2xl flex items-center justify-center mx-auto mb-6">
            <HelpCircle className="w-8 h-8 text-[var(--lf-accent)]" />
          </div>
          <h1 className="text-2xl font-bold text-[var(--lf-text)] mb-2">{quizInfo.title}</h1>
          <p className="text-[var(--lf-text-secondary)] mb-8">{quizInfo.course}</p>
          
          <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto mb-8">
            <div className="bg-[var(--lf-bg)] p-4 rounded-xl border border-[var(--lf-border)]">
              <Clock className="w-6 h-6 text-[var(--lf-text-tertiary)] mx-auto mb-2" />
              <p className="font-semibold text-[var(--lf-text)]">{quizInfo.duration} mins</p>
              <p className="text-xs text-[var(--lf-text-secondary)]">Duration</p>
            </div>
            <div className="bg-[var(--lf-bg)] p-4 rounded-xl border border-[var(--lf-border)]">
              <HelpCircle className="w-6 h-6 text-[var(--lf-text-tertiary)] mx-auto mb-2" />
              <p className="font-semibold text-[var(--lf-text)]">{quizInfo.questions} questions</p>
              <p className="text-xs text-[var(--lf-text-secondary)]">Total</p>
            </div>
          </div>

          <div className="text-left bg-[var(--lf-warning-subtle)] rounded-xl p-4 mb-8">
            <h4 className="font-semibold text-[var(--lf-warning)] mb-2">Instructions</h4>
            <ul className="list-disc list-inside text-sm text-[var(--lf-text)] space-y-1">
              <li>You must complete the quiz in one sitting.</li>
              <li>Timer will continue running if you close the tab.</li>
              <li>You can go back to previous questions before submitting.</li>
            </ul>
          </div>

          <div className="flex justify-center gap-4">
            <Link to="/quizzes" className="px-6 py-3 rounded-xl border border-[var(--lf-border)] font-medium hover:bg-[var(--lf-hover)] transition-colors">
              Cancel
            </Link>
            <button onClick={() => setStarted(true)} className="px-8 py-3 rounded-xl bg-[var(--lf-primary)] text-white font-medium hover:bg-[var(--lf-primary-hover)] transition-colors">
              Start Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (submitted) {
    const score = calculateScore();
    const passed = score >= 70;

    return (
      <div className="max-w-3xl mx-auto py-12 animate-fade-in">
        <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-8 text-center">
          <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 ${passed ? 'bg-[var(--lf-success-subtle)]' : 'bg-[var(--lf-warning-subtle)]'}`}>
            <CheckCircle className={`w-10 h-10 ${passed ? 'text-[var(--lf-success)]' : 'text-[var(--lf-warning)]'}`} />
          </div>
          <h2 className="text-2xl font-bold text-[var(--lf-text)] mb-2">Quiz Completed!</h2>
          <p className="text-[var(--lf-text-secondary)] mb-8">You have successfully submitted your answers.</p>
          
          <div className="inline-block bg-[var(--lf-bg)] border border-[var(--lf-border)] rounded-2xl p-8 mb-8">
            <p className="text-sm text-[var(--lf-text-secondary)] mb-1">Your Score</p>
            <p className={`text-5xl font-bold ${passed ? 'text-[var(--lf-success)]' : 'text-[var(--lf-warning)]'}`}>
              {score}%
            </p>
            <p className="text-sm font-medium mt-2 text-[var(--lf-text)]">
              {score}/{quiz.questions.length * 20} Points
            </p>
          </div>

          <div className="flex justify-center gap-4">
            <button onClick={() => navigate('/quizzes')} className="px-6 py-3 rounded-xl border border-[var(--lf-border)] font-medium hover:bg-[var(--lf-hover)] transition-colors">
              Back to Quizzes
            </button>
            <button className="px-6 py-3 rounded-xl bg-[var(--lf-primary)] text-white font-medium hover:bg-[var(--lf-primary-hover)] transition-colors">
              Review Answers
            </button>
          </div>
        </div>
      </div>
    );
  }

  const q = quiz.questions[currentQuestion];

  return (
    <div className="max-w-6xl mx-auto animate-fade-in">
      {/* Header with Timer */}
      <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-4 mb-6 flex items-center justify-between sticky top-20 z-10 shadow-sm">
        <div>
          <h2 className="font-semibold text-[var(--lf-text)]">{quizInfo.title}</h2>
          <p className="text-xs text-[var(--lf-text-secondary)]">Question {currentQuestion + 1} of {quiz.questions.length}</p>
        </div>
        <div className={`flex items-center gap-2 px-4 py-2 rounded-xl font-mono font-medium ${timeLeft < 60 ? 'bg-[var(--lf-danger-subtle)] text-[var(--lf-danger)] animate-pulse' : 'bg-[var(--lf-hover)] text-[var(--lf-text)]'}`}>
          <Clock className="w-4 h-4" />
          {formatTime(timeLeft)}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Main Question Area */}
        <div className="flex-1 bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-6 lg:p-8">
          <h3 className="text-lg font-medium text-[var(--lf-text)] mb-6">
            <span className="text-[var(--lf-text-tertiary)] mr-2">{currentQuestion + 1}.</span>
            {q.question}
          </h3>
          <div className="space-y-3">
            {q.options.map((opt, idx) => {
              const isSelected = answers[currentQuestion] === idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleAnswer(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-all ${
                    isSelected 
                      ? 'border-[var(--lf-primary)] bg-[var(--lf-primary-subtle)]' 
                      : 'border-[var(--lf-border)] hover:border-[var(--lf-text-tertiary)] hover:bg-[var(--lf-hover)]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center flex-shrink-0 ${
                      isSelected ? 'border-[var(--lf-primary)] bg-[var(--lf-primary)]' : 'border-[var(--lf-text-tertiary)]'
                    }`}>
                      {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                    </div>
                    <span className={`text-sm ${isSelected ? 'text-[var(--lf-primary)] font-medium' : 'text-[var(--lf-text)]'}`}>
                      {opt}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between mt-8 pt-6 border-t border-[var(--lf-border)]">
            <button
              onClick={() => setCurrentQuestion(p => Math.max(0, p - 1))}
              disabled={currentQuestion === 0}
              className="flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-[var(--lf-text)] hover:bg-[var(--lf-hover)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Previous
            </button>
            
            {currentQuestion === quiz.questions.length - 1 ? (
              <button
                onClick={() => setSubmitted(true)}
                className="flex items-center gap-2 px-6 py-2 rounded-xl font-medium bg-[var(--lf-success)] text-white hover:bg-green-600 transition-colors"
              >
                Submit Quiz <CheckCircle className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => setCurrentQuestion(p => Math.min(quiz.questions.length - 1, p + 1))}
                className="flex items-center gap-2 px-4 py-2 rounded-xl font-medium bg-[var(--lf-primary)] text-white hover:bg-[var(--lf-primary-hover)] transition-colors"
              >
                Next <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Navigation Sidebar */}
        <div className="lg:w-72 flex-shrink-0 space-y-6">
          <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-6">
            <h4 className="font-semibold text-[var(--lf-text)] mb-4">Questions</h4>
            <div className="grid grid-cols-5 gap-2">
              {quiz.questions.map((_, idx) => {
                const isCurrent = currentQuestion === idx;
                const isAnswered = answers[idx] !== undefined;
                return (
                  <button
                    key={idx}
                    onClick={() => setCurrentQuestion(idx)}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-medium transition-colors ${
                      isCurrent 
                        ? 'bg-[var(--lf-primary)] text-white ring-2 ring-[var(--lf-primary)] ring-offset-2 ring-offset-[var(--lf-card)]'
                        : isAnswered
                          ? 'bg-[var(--lf-primary-subtle)] text-[var(--lf-primary)] border border-[var(--lf-primary)]/30'
                          : 'bg-[var(--lf-bg)] border border-[var(--lf-border)] text-[var(--lf-text-secondary)] hover:border-[var(--lf-text-tertiary)]'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            
            <div className="mt-6 pt-6 border-t border-[var(--lf-border)] space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <div className="w-4 h-4 rounded-md bg-[var(--lf-primary-subtle)] border border-[var(--lf-primary)]/30" />
                <span className="text-[var(--lf-text-secondary)]">Answered</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="w-4 h-4 rounded-md bg-[var(--lf-bg)] border border-[var(--lf-border)]" />
                <span className="text-[var(--lf-text-secondary)]">Not Answered</span>
              </div>
            </div>
          </div>
          
          <button
            onClick={() => setSubmitted(true)}
            className="w-full py-3 rounded-xl font-medium border border-[var(--lf-success)] text-[var(--lf-success)] hover:bg-[var(--lf-success-subtle)] transition-colors"
          >
            Finish & Submit
          </button>
        </div>
      </div>
    </div>
  );
}
