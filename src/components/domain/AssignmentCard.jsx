import { Calendar, CheckCircle2, Clock, AlertCircle, Send } from 'lucide-react';

const statusConfig = {
  completed: {
    dot: 'bg-emerald-500',
    badge: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    label: 'Completed',
    icon: CheckCircle2,
  },
  upcoming: {
    dot: 'bg-amber-500',
    badge: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
    label: 'Upcoming',
    icon: Clock,
  },
  overdue: {
    dot: 'bg-red-500',
    badge: 'bg-red-500/10 text-red-600 dark:text-red-400',
    label: 'Overdue',
    icon: AlertCircle,
  },
  submitted: {
    dot: 'bg-blue-500',
    badge: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
    label: 'Submitted',
    icon: Send,
  },
};

function formatDueDate(dateStr) {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = date - now;
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return `${Math.abs(diffDays)} day${Math.abs(diffDays) !== 1 ? 's' : ''} ago`;
  }
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Tomorrow';
  if (diffDays <= 7) return `In ${diffDays} days`;

  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function AssignmentCard({ assignment, onClick }) {
  const config = statusConfig[assignment.status] || statusConfig.upcoming;
  const StatusIcon = config.icon;

  return (
    <div
      onClick={() => onClick?.(assignment)}
      className="group flex items-center gap-4 bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-5 cursor-pointer transition-all duration-200 hover:border-[var(--lf-primary)] hover:shadow-[var(--lf-shadow)]"
    >
      {/* Status Dot */}
      <div className="flex-shrink-0">
        <div className={`w-3 h-3 rounded-full ${config.dot} ring-4 ring-opacity-20 ${config.dot.replace('bg-', 'ring-')}`} />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-sm text-[var(--lf-text)] truncate group-hover:text-[var(--lf-primary)] transition-colors">
          {assignment.title}
        </h3>
        <p className="text-xs text-[var(--lf-text-tertiary)] mt-0.5 truncate">
          {assignment.course}
        </p>
        <div className="flex items-center gap-1.5 mt-2 text-[var(--lf-text-secondary)]">
          <Calendar className="w-3.5 h-3.5" />
          <span className="text-xs">
            {formatDueDate(assignment.dueDate)}
          </span>
        </div>
      </div>

      {/* Right: Status & Grade */}
      <div className="flex-shrink-0 flex flex-col items-end gap-2">
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium ${config.badge}`}>
          <StatusIcon className="w-3 h-3" />
          {config.label}
        </span>
        {assignment.grade && (
          <span className="text-sm font-semibold text-[var(--lf-text)]">
            {assignment.grade}
          </span>
        )}
      </div>
    </div>
  );
}
