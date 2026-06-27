import { Star, Users, Clock } from 'lucide-react';

const categoryGradients = {
  Programming: 'from-violet-500/20 to-purple-600/20',
  Design: 'from-emerald-500/20 to-teal-600/20',
  'Data Science': 'from-blue-500/20 to-cyan-600/20',
  Business: 'from-amber-500/20 to-orange-600/20',
  'AI/ML': 'from-indigo-500/20 to-blue-600/20',
  Cybersecurity: 'from-red-500/20 to-rose-600/20',
};

const categoryColors = {
  Programming: 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
  Design: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  'Data Science': 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  Business: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  'AI/ML': 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
  Cybersecurity: 'bg-red-500/10 text-red-600 dark:text-red-400',
};

export default function CourseCard({ course, onClick }) {
  const gradient = categoryGradients[course.category] || 'from-gray-500/20 to-slate-600/20';
  const categoryColor = categoryColors[course.category] || 'bg-gray-500/10 text-gray-600';

  return (
    <div
      onClick={() => onClick?.(course)}
      className="group bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl overflow-hidden cursor-pointer transition-all duration-200 hover:border-[var(--lf-primary)] hover:shadow-[var(--lf-shadow-lg)] hover:scale-[1.02]"
    >
      {/* Banner */}
      <div className={`relative h-36 bg-gradient-to-br ${gradient} flex items-center justify-center`}>
        <div className="text-4xl font-bold text-[var(--lf-text-tertiary)] opacity-30 select-none">
          {course.category}
        </div>
        {/* Category Badge */}
        <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-lg text-xs font-medium ${categoryColor}`}>
          {course.category}
        </span>
        {/* Level Badge */}
        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg text-xs font-medium bg-black/20 text-white backdrop-blur-sm">
          {course.level}
        </span>
      </div>

      {/* Body */}
      <div className="p-5">
        <h3 className="font-semibold text-[var(--lf-text)] text-sm leading-snug line-clamp-2 mb-2 group-hover:text-[var(--lf-primary)] transition-colors">
          {course.title}
        </h3>

        <p className="text-xs text-[var(--lf-text-tertiary)] mb-3">
          {course.instructor.name}
        </p>

        {/* Rating & Students */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="text-xs font-medium text-[var(--lf-text)]">{course.rating}</span>
            <span className="text-xs text-[var(--lf-text-tertiary)]">({course.reviews.toLocaleString()})</span>
          </div>
          <div className="flex items-center gap-1 text-[var(--lf-text-tertiary)]">
            <Users className="w-3.5 h-3.5" />
            <span className="text-xs">{course.students.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-1 text-[var(--lf-text-tertiary)]">
            <Clock className="w-3.5 h-3.5" />
            <span className="text-xs">{course.duration}</span>
          </div>
        </div>

        {/* Footer: Progress or Price */}
        {course.enrolled ? (
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs text-[var(--lf-text-secondary)]">Progress</span>
              <span className="text-xs font-medium text-[var(--lf-primary)]">{course.progress}%</span>
            </div>
            <div className="w-full h-1.5 bg-[var(--lf-border)] rounded-full overflow-hidden">
              <div
                className="h-full bg-[var(--lf-primary)] rounded-full transition-all duration-500"
                style={{ width: `${course.progress}%` }}
              />
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <div className="flex gap-1.5">
              {course.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-[var(--lf-hover)] text-[var(--lf-text-secondary)]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <span className="text-sm font-semibold text-[var(--lf-text)]">
              {course.price === 0 ? (
                <span className="text-[var(--lf-success)]">Free</span>
              ) : (
                `$${course.price}`
              )}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
