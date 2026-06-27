import { Medal, Flame } from 'lucide-react';

const rankStyles = {
  1: 'text-amber-500',
  2: 'text-gray-400',
  3: 'text-amber-700 dark:text-amber-600',
};

function getInitials(name) {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export default function LeaderboardRow({ user, isCurrentUser = false }) {
  const isTopThree = user.rank <= 3;
  const medalColor = rankStyles[user.rank];

  return (
    <div
      className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-colors ${
        isCurrentUser
          ? 'bg-[var(--lf-primary-subtle)] border border-[var(--lf-primary)]'
          : 'hover:bg-[var(--lf-hover)]'
      }`}
    >
      {/* Rank */}
      <div className="flex-shrink-0 w-8 text-center">
        {isTopThree ? (
          <Medal className={`w-5 h-5 mx-auto ${medalColor}`} />
        ) : (
          <span className="text-sm font-medium text-[var(--lf-text-secondary)]">
            {user.rank}
          </span>
        )}
      </div>

      {/* Avatar & Name */}
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[var(--lf-hover)] flex items-center justify-center">
          {user.avatar ? (
            <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full object-cover" />
          ) : (
            <span className="text-xs font-medium text-[var(--lf-text-secondary)]">
              {getInitials(user.name)}
            </span>
          )}
        </div>
        <div className="min-w-0">
          <p className={`text-sm font-medium truncate ${isCurrentUser ? 'text-[var(--lf-primary)]' : 'text-[var(--lf-text)]'}`}>
            {user.name}
            {isCurrentUser && <span className="text-xs ml-1.5 text-[var(--lf-text-tertiary)]">(You)</span>}
          </p>
        </div>
      </div>

      {/* Level Badge */}
      <div className="flex-shrink-0">
        <span className="px-2 py-0.5 rounded-md bg-[var(--lf-primary-subtle)] text-[var(--lf-primary)] text-xs font-medium">
          Lv. {user.level}
        </span>
      </div>

      {/* XP */}
      <div className="flex-shrink-0 w-20 text-right">
        <span className="text-sm font-semibold text-[var(--lf-text)]">
          {user.xp.toLocaleString()}
        </span>
        <span className="text-[10px] text-[var(--lf-text-tertiary)] ml-1">XP</span>
      </div>

      {/* Streak */}
      <div className="flex-shrink-0 flex items-center gap-1 w-14 justify-end">
        <Flame className="w-3.5 h-3.5 text-orange-500" />
        <span className="text-xs font-medium text-[var(--lf-text-secondary)]">{user.streak}</span>
      </div>
    </div>
  );
}
