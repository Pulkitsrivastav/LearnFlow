import { Clock, HelpCircle, Trophy, Lock, Play, RotateCcw } from 'lucide-react';

const statusConfig = {
  available: {
    badge: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    label: 'Available',
    action: 'Start Quiz',
    actionIcon: Play,
    actionClass: 'bg-[var(--lf-primary)] text-white hover:bg-[var(--lf-primary-hover)]',
  },
  completed: {
    badge: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
    label: 'Completed',
    action: 'Review',
    actionIcon: RotateCcw,
    actionClass: 'bg-[var(--lf-hover)] text-[var(--lf-text)] hover:bg-[var(--lf-active)]',
  },
  locked: {
    badge: 'bg-gray-500/10 text-gray-500',
    label: 'Locked',
    action: 'Locked',
    actionIcon: Lock,
    actionClass: 'bg-[var(--lf-hover)] text-[var(--lf-text-tertiary)] cursor-not-allowed opacity-60',
  },
};

export default function QuizCard({ quiz, onClick }) {
  const config = statusConfig[quiz.status] || statusConfig.available;
  const ActionIcon = config.actionIcon;

  return (
    <div
      onClick={() => quiz.status !== 'locked' && onClick?.(quiz)}
      className={`group bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-5 transition-all duration-200 ${
        quiz.status !== 'locked'
          ? 'cursor-pointer hover:border-[var(--lf-primary)] hover:shadow-[var(--lf-shadow)]'
          : 'opacity-75'
      }`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-sm text-[var(--lf-text)] truncate group-hover:text-[var(--lf-primary)] transition-colors">
            {quiz.title}
          </h3>
          <p className="text-xs text-[var(--lf-text-tertiary)] mt-0.5 truncate">
            {quiz.course}
          </p>
        </div>
        <span className={`flex-shrink-0 ml-3 px-2.5 py-1 rounded-lg text-xs font-medium ${config.badge}`}>
          {config.label}
        </span>
      </div>

      {/* Meta */}
      <div className="flex items-center gap-4 mb-4">
        <div className="flex items-center gap-1.5 text-[var(--lf-text-secondary)]">
          <Clock className="w-3.5 h-3.5" />
          <span className="text-xs">{quiz.duration} min</span>
        </div>
        <div className="flex items-center gap-1.5 text-[var(--lf-text-secondary)]">
          <HelpCircle className="w-3.5 h-3.5" />
          <span className="text-xs">{quiz.questions} questions</span>
        </div>
        {quiz.attempts > 0 && (
          <div className="text-xs text-[var(--lf-text-tertiary)]">
            {quiz.attempts} attempt{quiz.attempts !== 1 ? 's' : ''}
          </div>
        )}
      </div>

      {/* Best Score */}
      {quiz.bestScore !== null && (
        <div className="flex items-center gap-2 mb-4 px-3 py-2 rounded-xl bg-[var(--lf-hover)]">
          <Trophy className="w-4 h-4 text-amber-500" />
          <span className="text-xs text-[var(--lf-text-secondary)]">Best Score</span>
          <span className="text-sm font-bold text-[var(--lf-text)] ml-auto">{quiz.bestScore}%</span>
        </div>
      )}

      {/* Action Button */}
      <button
        className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${config.actionClass}`}
        disabled={quiz.status === 'locked'}
      >
        <ActionIcon className="w-4 h-4" />
        {config.action}
      </button>
    </div>
  );
}
