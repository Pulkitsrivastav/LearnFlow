import { Bell, BookOpen, FileText, HelpCircle, Trophy, Settings } from 'lucide-react';

const typeConfig = {
  assignment: {
    icon: FileText,
    color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  },
  quiz: {
    icon: HelpCircle,
    color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  },
  course: {
    icon: BookOpen,
    color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  },
  achievement: {
    icon: Trophy,
    color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
  },
  system: {
    icon: Settings,
    color: 'bg-gray-500/10 text-gray-600 dark:text-gray-400',
  },
};

function formatRelativeTime(timestamp) {
  const now = new Date();
  const date = new Date(timestamp);
  const diffMs = now - date;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);

  if (diffSec < 60) return 'Just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHour < 24) return `${diffHour}h ago`;
  if (diffDay === 1) return 'Yesterday';
  if (diffDay < 7) return `${diffDay}d ago`;
  if (diffDay < 30) return `${Math.floor(diffDay / 7)}w ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export default function NotificationItem({ notification, onClick }) {
  const config = typeConfig[notification.type] || typeConfig.system;
  const Icon = config.icon;

  return (
    <div
      onClick={() => onClick?.(notification)}
      className={`flex items-start gap-3 p-4 rounded-xl cursor-pointer transition-all duration-150 hover:bg-[var(--lf-hover)] ${
        !notification.read ? 'bg-[var(--lf-primary-subtle)]' : ''
      }`}
    >
      {/* Icon */}
      <div className={`flex-shrink-0 w-9 h-9 rounded-xl ${config.color} flex items-center justify-center`}>
        <Icon className="w-4 h-4" />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h4 className={`text-sm leading-snug truncate ${!notification.read ? 'font-semibold text-[var(--lf-text)]' : 'font-medium text-[var(--lf-text)]'}`}>
            {notification.title}
          </h4>
          {/* Unread Dot */}
          {!notification.read && (
            <div className="flex-shrink-0 w-2 h-2 rounded-full bg-[var(--lf-primary)] mt-1.5" />
          )}
        </div>
        <p className="text-xs text-[var(--lf-text-secondary)] mt-0.5 line-clamp-2">
          {notification.message}
        </p>
        <p className="text-[11px] text-[var(--lf-text-tertiary)] mt-1.5">
          {formatRelativeTime(notification.timestamp)}
        </p>
      </div>
    </div>
  );
}
