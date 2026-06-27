import { useState } from 'react';
import { Clock, HelpCircle, CheckCircle, PlayCircle, Trophy } from 'lucide-react';
import { useNavigate } from 'react-router';

const mockQuizzes = [
  { id: 1, title: 'React Hooks Basics', course: 'Advanced React Patterns', status: 'available', duration: '15 mins', questions: 10 },
  { id: 2, title: 'CSS Grid Mastery', course: 'Advanced CSS', status: 'completed', duration: '20 mins', questions: 15, score: 90 },
  { id: 3, title: 'State Management Patterns', course: 'Advanced React Patterns', status: 'available', duration: '30 mins', questions: 20 },
];

function QuizCard({ quiz }) {
  const navigate = useNavigate();
  const isCompleted = quiz.status === 'completed';

  const handleStart = () => {
    navigate(`/student/quizzes/${quiz.id}`);
  };

  return (
    <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-5 hover:border-[var(--lf-primary-subtle)] transition-all shadow-sm group animate-fade-in-up flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <div className="flex items-center gap-2 mb-2">
           <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
              isCompleted ? 'bg-[var(--lf-success)]/10 text-[var(--lf-success)]' : 'bg-[var(--lf-accent)]/10 text-[var(--lf-accent)]'
            }`}>
              {isCompleted ? 'Completed' : 'Available'}
            </span>
          <span className="text-xs text-[var(--lf-text-tertiary)]">{quiz.course}</span>
        </div>
        <h3 className="text-lg font-semibold text-[var(--lf-text)] mb-3">{quiz.title}</h3>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center text-sm text-[var(--lf-text-secondary)]">
            <Clock size={16} className="mr-1.5 text-[var(--lf-text-tertiary)]" />
            {quiz.duration}
          </div>
          <div className="flex items-center text-sm text-[var(--lf-text-secondary)]">
            <HelpCircle size={16} className="mr-1.5 text-[var(--lf-text-tertiary)]" />
            {quiz.questions} Questions
          </div>
        </div>
      </div>

      <div className="w-full sm:w-auto mt-2 sm:mt-0 flex justify-end">
        {isCompleted ? (
          <div className="flex items-center gap-3 bg-[var(--lf-bg)] px-4 py-2 rounded-xl border border-[var(--lf-border-subtle)]">
            <Trophy className="text-[var(--lf-accent)]" size={20} />
            <div>
              <p className="text-sm font-semibold text-[var(--lf-text)]">{quiz.score}%</p>
              <p className="text-xs text-[var(--lf-text-tertiary)]">Score</p>
            </div>
          </div>
        ) : (
          <button 
            onClick={handleStart}
            className="w-full sm:w-auto bg-[var(--lf-primary)] text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-[var(--lf-primary-hover)] transition-colors flex items-center justify-center"
          >
            <PlayCircle size={18} className="mr-2" />
            Start Quiz
          </button>
        )}
      </div>
    </div>
  );
}

export default function Quizzes() {
  const [activeTab, setActiveTab] = useState('available');

  const filteredQuizzes = mockQuizzes.filter(q => q.status === activeTab);

  return (
    <div className="max-w-4xl mx-auto animate-fade-in pb-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[var(--lf-text)] mb-2">Quizzes</h1>
        <p className="text-[var(--lf-text-secondary)]">Test your knowledge and track your progress.</p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 border-b border-[var(--lf-border-subtle)] mb-6">
        {['available', 'completed'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-3 text-sm font-medium transition-colors whitespace-nowrap capitalize ${
              activeTab === tab 
              ? 'text-[var(--lf-primary)] border-b-2 border-[var(--lf-primary)]' 
              : 'text-[var(--lf-text-secondary)] hover:text-[var(--lf-text)]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Quiz List */}
      <div className="space-y-4">
        {filteredQuizzes.length > 0 ? (
          filteredQuizzes.map(quiz => (
            <QuizCard key={quiz.id} quiz={quiz} />
          ))
        ) : (
          <div className="text-center py-16 bg-[var(--lf-card)] border border-[var(--lf-border-subtle)] rounded-2xl border-dashed">
            <CheckCircle className="mx-auto h-12 w-12 text-[var(--lf-success)]/40 mb-3" />
            <p className="text-[var(--lf-text)] font-medium">All caught up!</p>
            <p className="text-[var(--lf-text-secondary)] text-sm mt-1">No {activeTab} quizzes at the moment.</p>
          </div>
        )}
      </div>
    </div>
  );
}
