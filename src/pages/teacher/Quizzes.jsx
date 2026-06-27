import React from 'react';
import { Plus, BrainCircuit, Users, Award } from 'lucide-react';

const mockQuizzes = [
  { id: 1, title: 'React Hooks Deep Dive', course: 'Advanced React Patterns', questions: 20, timeLimit: '30 mins', avgScore: '85%', attempts: 82, status: 'Active' },
  { id: 2, title: 'UX Principles Assessment', course: 'Introduction to UI/UX Design', questions: 15, timeLimit: '20 mins', avgScore: '92%', attempts: 115, status: 'Active' },
  { id: 3, title: 'Mid-term Evaluation', course: 'Advanced React Patterns', questions: 40, timeLimit: '60 mins', avgScore: '-', attempts: 0, status: 'Draft' },
];

export default function Quizzes() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--lf-text)]">Quizzes & Assessments</h1>
          <p className="text-[var(--lf-text-secondary)] mt-1">Manage tests and view student performance.</p>
        </div>
        <button className="inline-flex items-center gap-2 bg-[var(--lf-primary)] hover:bg-[var(--lf-primary-hover)] text-white px-4 py-2 rounded-xl font-medium transition-colors cursor-pointer">
          <Plus size={18} />
          <span>Create Quiz</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockQuizzes.map((quiz) => (
          <div key={quiz.id} className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-6 hover:border-[var(--lf-primary)] transition-all group cursor-pointer flex flex-col h-full shadow-[var(--lf-shadow)] hover:shadow-[var(--lf-shadow-lg)]">
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 rounded-xl bg-[var(--lf-accent-subtle)] text-[var(--lf-accent)] flex items-center justify-center">
                <BrainCircuit size={20} />
              </div>
              <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${quiz.status === 'Active' ? 'bg-[var(--lf-success)]/10 text-[var(--lf-success)]' : 'bg-[var(--lf-warning)]/10 text-[var(--lf-warning)]'}`}>
                {quiz.status}
              </span>
            </div>
            
            <div className="flex-1">
              <h3 className="font-medium text-lg text-[var(--lf-text)] leading-tight mb-1 group-hover:text-[var(--lf-primary)] transition-colors">{quiz.title}</h3>
              <p className="text-sm text-[var(--lf-text-secondary)] line-clamp-1 mb-6">{quiz.course}</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 py-4 border-y border-[var(--lf-border-subtle)] mb-4">
              <div>
                <p className="text-xs text-[var(--lf-text-tertiary)] uppercase tracking-wider font-semibold mb-1">Questions</p>
                <p className="text-sm font-medium text-[var(--lf-text)]">{quiz.questions} ({quiz.timeLimit})</p>
              </div>
              <div>
                <p className="text-xs text-[var(--lf-text-tertiary)] uppercase tracking-wider font-semibold mb-1">Avg Score</p>
                <p className="text-sm font-medium text-[var(--lf-text)] flex items-center gap-1.5">
                  <Award size={14} className="text-[var(--lf-accent)]" /> {quiz.avgScore}
                </p>
              </div>
            </div>
            
            <div className="flex items-center justify-between text-sm text-[var(--lf-text-secondary)] mt-auto">
              <div className="flex items-center gap-1.5">
                <Users size={16} />
                <span>{quiz.attempts} attempts</span>
              </div>
              <span className="font-medium text-[var(--lf-primary)] opacity-0 group-hover:opacity-100 transition-opacity">View Results &rarr;</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
