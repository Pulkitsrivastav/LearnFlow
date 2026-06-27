import { useState, useMemo } from 'react';
import { Link } from 'react-router';
import { Search, Filter, Star, Users, Clock, ChevronDown, Sparkles, TrendingUp, BookOpen } from 'lucide-react';
import { courses, categories } from '../../data/courses';

const LEVELS = ['All Levels', 'Beginner', 'Intermediate', 'Advanced'];
const SORT_OPTIONS = ['Most Popular', 'Highest Rated', 'Newest', 'Price: Low to High'];

const categoryGradients = {
  Programming: 'from-indigo-600/20 to-purple-600/20',
  Design: 'from-emerald-600/20 to-teal-600/20',
  'Data Science': 'from-blue-600/20 to-cyan-600/20',
  Business: 'from-amber-600/20 to-orange-600/20',
  'AI/ML': 'from-violet-600/20 to-fuchsia-600/20',
  Cybersecurity: 'from-red-600/20 to-rose-600/20',
  'Cloud Computing': 'from-sky-600/20 to-blue-600/20',
  'Mobile Development': 'from-pink-600/20 to-rose-600/20',
};

function ExploreCard({ course }) {
  const gradient = categoryGradients[course.category] || categoryGradients.Programming;

  return (
    <Link
      to={`/courses/${course.id}`}
      className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl overflow-hidden transition-all duration-200 hover:border-[var(--lf-primary)] hover:shadow-lg hover:-translate-y-0.5 group"
    >
      <div className={`h-36 bg-gradient-to-br ${gradient} relative flex items-center justify-center`}>
        <BookOpen className="w-12 h-12 text-white/30" />
        <div className="absolute top-3 left-3">
          <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-black/20 text-white backdrop-blur-sm">
            {course.category}
          </span>
        </div>
        {course.trending && (
          <div className="absolute top-3 right-3">
            <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-[var(--lf-warning)] text-white flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> Trending
            </span>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-[var(--lf-text)] text-sm line-clamp-2 min-h-[2.5rem] group-hover:text-[var(--lf-primary)] transition-colors">
          {course.title}
        </h3>
        <p className="text-xs text-[var(--lf-text-tertiary)] mt-1">{course.instructor.name}</p>
        <div className="flex items-center gap-3 mt-3">
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-[var(--lf-warning)] text-[var(--lf-warning)]" />
            <span className="text-xs font-medium text-[var(--lf-text)]">{course.rating}</span>
            <span className="text-xs text-[var(--lf-text-tertiary)]">({course.reviews})</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-[var(--lf-text-tertiary)]">
            <Users className="w-3 h-3" />
            {course.students.toLocaleString()}
          </div>
        </div>
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-[var(--lf-border)]">
          <div className="flex items-center gap-1 text-xs text-[var(--lf-text-secondary)]">
            <Clock className="w-3 h-3" />
            {course.duration}
          </div>
          <span className={`text-sm font-semibold ${course.price === 0 ? 'text-[var(--lf-success)]' : 'text-[var(--lf-text)]'}`}>
            {course.price === 0 ? 'Free' : `$${course.price}`}
          </span>
        </div>
        {course.enrolled && course.progress > 0 && (
          <div className="mt-3">
            <div className="h-1.5 bg-[var(--lf-border)] rounded-full overflow-hidden">
              <div className="h-full bg-[var(--lf-primary)] rounded-full" style={{ width: `${course.progress}%` }} />
            </div>
            <p className="text-xs text-[var(--lf-primary)] mt-1 font-medium">{course.progress}% complete</p>
          </div>
        )}
      </div>
    </Link>
  );
}

export default function Explore() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All Levels');
  const [sortBy, setSortBy] = useState('Most Popular');

  const filteredCourses = useMemo(() => {
    let result = [...courses];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(c =>
        c.title.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.instructor.name.toLowerCase().includes(q)
      );
    }

    if (selectedCategory !== 'All') {
      result = result.filter(c => c.category === selectedCategory);
    }

    if (selectedLevel !== 'All Levels') {
      result = result.filter(c => c.level === selectedLevel);
    }

    switch (sortBy) {
      case 'Highest Rated': result.sort((a, b) => b.rating - a.rating); break;
      case 'Newest': result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)); break;
      case 'Price: Low to High': result.sort((a, b) => a.price - b.price); break;
      default: result.sort((a, b) => b.students - a.students);
    }

    return result;
  }, [searchQuery, selectedCategory, selectedLevel, sortBy]);

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-[var(--lf-text)]">Explore Courses</h1>
        <p className="text-[var(--lf-text-secondary)] mt-1">Discover new skills and advance your career</p>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--lf-text-tertiary)]" />
          <input
            type="text"
            placeholder="Search courses, topics, or instructors..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-[var(--lf-input-bg)] border border-[var(--lf-border)] rounded-xl pl-11 pr-4 py-3 text-sm text-[var(--lf-text)] placeholder-[var(--lf-text-tertiary)] focus:border-[var(--lf-primary)] focus:outline-none transition-colors"
          />
        </div>
        <div className="flex gap-3">
          <select
            value={selectedLevel}
            onChange={e => setSelectedLevel(e.target.value)}
            className="bg-[var(--lf-input-bg)] border border-[var(--lf-border)] rounded-xl px-4 py-3 text-sm text-[var(--lf-text)] focus:border-[var(--lf-primary)] focus:outline-none appearance-none cursor-pointer min-w-[140px]"
          >
            {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className="bg-[var(--lf-input-bg)] border border-[var(--lf-border)] rounded-xl px-4 py-3 text-sm text-[var(--lf-text)] focus:border-[var(--lf-primary)] focus:outline-none appearance-none cursor-pointer min-w-[160px]"
          >
            {SORT_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
        {['All', ...categories.map(c => c.name)].map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 ${
              selectedCategory === cat
                ? 'bg-[var(--lf-primary)] text-white'
                : 'bg-[var(--lf-card)] border border-[var(--lf-border)] text-[var(--lf-text-secondary)] hover:text-[var(--lf-text)] hover:border-[var(--lf-primary)]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results */}
      <div>
        <p className="text-sm text-[var(--lf-text-secondary)] mb-4">
          Showing <span className="font-medium text-[var(--lf-text)]">{filteredCourses.length}</span> courses
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 stagger-children">
          {filteredCourses.map(course => (
            <ExploreCard key={course.id} course={course} />
          ))}
        </div>
        {filteredCourses.length === 0 && (
          <div className="text-center py-16">
            <Search className="w-12 h-12 text-[var(--lf-text-tertiary)] mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-[var(--lf-text)]">No courses found</h3>
            <p className="text-sm text-[var(--lf-text-secondary)] mt-1">Try adjusting your filters or search terms</p>
          </div>
        )}
      </div>
    </div>
  );
}
