import { TrendingUp, TrendingDown } from 'lucide-react';

const colorMap = {
  primary: {
    iconBg: 'bg-[var(--lf-primary-subtle)]',
    iconText: 'text-[var(--lf-primary)]',
  },
  success: {
    iconBg: 'bg-emerald-500/10',
    iconText: 'text-emerald-600 dark:text-emerald-400',
  },
  warning: {
    iconBg: 'bg-amber-500/10',
    iconText: 'text-amber-600 dark:text-amber-400',
  },
  accent: {
    iconBg: 'bg-[var(--lf-accent-subtle)]',
    iconText: 'text-[var(--lf-accent)]',
  },
  danger: {
    iconBg: 'bg-red-500/10',
    iconText: 'text-red-600 dark:text-red-400',
  },
};

export default function StatCard({ icon: Icon, label, value, trend, color = 'primary' }) {
  const colors = colorMap[color] || colorMap.primary;

  return (
    <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-5 transition-all duration-200 hover:border-[var(--lf-primary)] hover:shadow-[var(--lf-shadow)]">
      <div className="flex items-start justify-between">
        {/* Icon */}
        <div className={`w-10 h-10 rounded-xl ${colors.iconBg} flex items-center justify-center`}>
          <Icon className={`w-5 h-5 ${colors.iconText}`} />
        </div>

        {/* Trend */}
        {trend && (
          <div
            className={`flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs font-medium ${
              trend.positive
                ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                : 'bg-red-500/10 text-red-600 dark:text-red-400'
            }`}
          >
            {trend.positive ? (
              <TrendingUp className="w-3 h-3" />
            ) : (
              <TrendingDown className="w-3 h-3" />
            )}
            {trend.value}
          </div>
        )}
      </div>

      {/* Value & Label */}
      <div className="mt-4">
        <p className="text-2xl font-bold text-[var(--lf-text)]">{value}</p>
        <p className="text-sm text-[var(--lf-text-secondary)] mt-0.5">{label}</p>
      </div>
    </div>
  );
}
