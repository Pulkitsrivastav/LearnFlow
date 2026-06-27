import { useState } from 'react';
import { Link } from 'react-router';
import {
  BookOpen, Clock, Award, Flame, TrendingUp, ArrowRight, Bot,
  FileText, HelpCircle, Calendar, Star, Users, Play, ChevronRight,
  Target, Zap, BarChart3
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import LFAreaChart from '../../components/charts/AreaChart';
import { weeklyActivity, performanceStats } from '../../data/analytics';
import { courses } from '../../data/courses';
import { assignments } from '../../data/assignments';
import { quizzes } from '../../data/quizzes';

function StatCard({ icon: Icon, label, value, trend, color = 'primary' }) {
  const colorMap = {
    primary: { bg: 'var(--lf-primary-subtle)', icon: 'var(--lf-primary)' },
    success: { bg: 'var(--lf-success-subtle)', icon: 'var(--lf-success)' },
    warning: { bg: 'var(--lf-warning-subtle)', icon: 'var(--lf-warning)' },
    accent: { bg: 'var(--lf-accent-subtle)', icon: 'var(--lf-accent)' },
  };
  const c = colorMap[color] || colorMap.primary;

  return (
    <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-5 transition-all duration-200 hover:border-[var(--lf-primary)] hover:shadow-lg">
      <div className="flex items-start justify-between">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: c.bg }}>
          <Icon className="w-5 h-5" style={{ color: c.icon }} />
        </div>
        {trend && (
          <span className={`text-xs font-medium px-2 py-1 rounded-lg ${trend.positive ? 'bg-[var(--lf-success-subtle)] text-[var(--lf-success)]' : 'bg-[var(--lf-danger-subtle)] text-[var(--lf-danger)]'}`}>
            <TrendingUp className={`w-3 h-3 inline mr-1 ${!trend.positive ? 'rotate-180' : ''}`} />
            {trend.value}
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-[var(--lf-text)] mt-3">{value}</p>
      <p className="text-sm text-[var(--lf-text-secondary)] mt-1">{label}</p>
    </div>
  );
}

function ContinueLearningCard({ course }) {
  const gradients = {
    Programming: 'from-indigo-600/20 to-purple-600/20',
    Design: 'from-emerald-600/20 to-teal-600/20',
    'Data Science': 'from-blue-600/20 to-cyan-600/20',
    Business: 'from-amber-600/20 to-orange-600/20',
    'AI/ML': 'from-violet-600/20 to-fuchsia-600/20',
    Cybersecurity: 'from-red-600/20 to-rose-600/20',
  };

  return (
    <Link
      to={`/courses/${course.id}/learn`}
      className="min-w-[300px] bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl overflow-hidden transition-all duration-200 hover:border-[var(--lf-primary)] hover:shadow-lg group flex-shrink-0"
    >
      <div className={`h-28 bg-gradient-to-br ${gradients[course.category] || gradients.Programming} flex items-center justify-center`}>
        <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform">
          <Play className="w-6 h-6 text-white" />
        </div>
      </div>
      <div className="p-4">
        <p className="text-xs text-[var(--lf-text-tertiary)] mb-1">{course.category}</p>
        <h3 className="font-semibold text-[var(--lf-text)] text-sm line-clamp-1">{course.title}</h3>
        <p className="text-xs text-[var(--lf-text-secondary)] mt-1">{course.instructor.name}</p>
        <div className="mt-3">
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-[var(--lf-text-secondary)]">Progress</span>
            <span className="text-[var(--lf-primary)] font-medium">{course.progress}%</span>
          </div>
          <div className="h-1.5 bg-[var(--lf-border)] rounded-full overflow-hidden">
            <div
              className="h-full bg-[var(--lf-primary)] rounded-full transition-all duration-500"
              style={{ width: `${course.progress}%` }}
            />
          </div>
        </div>
      </div>
    </Link>
  );
}

function UpcomingItem({ item, type }) {
  const isAssignment = type === 'assignment';
  const dueDate = new Date(item.dueDate);
  const now = new Date();
  const daysLeft = Math.ceil((dueDate - now) / (1000 * 60 * 60 * 24));
  const isOverdue = daysLeft < 0;
  const isUrgent = daysLeft <= 2 && daysLeft >= 0;

  return (
    <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-[var(--lf-hover)] transition-colors group cursor-pointer">
      <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
        isAssignment ? 'bg-[var(--lf-primary-subtle)]' : 'bg-[var(--lf-accent-subtle)]'
      }`}>
        {isAssignment ? (
          <FileText className="w-4 h-4" style={{ color: 'var(--lf-primary)' }} />
        ) : (
          <HelpCircle className="w-4 h-4" style={{ color: 'var(--lf-accent)' }} />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-[var(--lf-text)] truncate">{item.title}</p>
        <p className="text-xs text-[var(--lf-text-tertiary)]">{item.course}</p>
      </div>
      <div className="text-right flex-shrink-0">
        <span className={`text-xs font-medium px-2 py-1 rounded-md ${
          isOverdue ? 'bg-[var(--lf-danger-subtle)] text-[var(--lf-danger)]' :
          isUrgent ? 'bg-[var(--lf-warning-subtle)] text-[var(--lf-warning)]' :
          'bg-[var(--lf-border-subtle)] text-[var(--lf-text-secondary)]'
        }`}>
          {isOverdue ? 'Overdue' : daysLeft === 0 ? 'Today' : daysLeft === 1 ? 'Tomorrow' : `${daysLeft}d left`}
        </span>
      </div>
    </div>
  );
}

export default function StudentDashboard() {
  const { user } = useAuth();
  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  const enrolledCourses = courses.filter(c => c.enrolled && c.progress > 0 && c.progress < 100);
  const upcomingAssignments = assignments.filter(a => a.status === 'upcoming').slice(0, 4);
  const upcomingQuizzes = quizzes.filter(q => q.status === 'available').slice(0, 4);
  const stats = performanceStats;

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-fade-in">
      {/* Greeting */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-[var(--lf-text)]">
            {greeting}, {user?.name?.split(' ')[0] || 'there'} 👋
          </h1>
          <p className="text-[var(--lf-text-secondary)] mt-1">
            Continue your learning journey. You're doing great!
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-[var(--lf-warning-subtle)] px-4 py-2 rounded-xl">
            <Flame className="w-5 h-5 text-[var(--lf-warning)]" />
            <span className="font-semibold text-[var(--lf-warning)]">{stats.currentStreak}</span>
            <span className="text-sm text-[var(--lf-text-secondary)]">day streak</span>
          </div>
          <Link
            to="/ai-tutor"
            className="flex items-center gap-2 bg-[var(--lf-primary)] hover:bg-[var(--lf-primary-hover)] text-white px-4 py-2 rounded-xl transition-colors font-medium text-sm"
          >
            <Bot className="w-4 h-4" />
            AI Tutor
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={BookOpen} label="Courses Enrolled" value={stats.coursesCompleted + 4} trend={{ value: '+2', positive: true }} color="primary" />
        <StatCard icon={Target} label="Completion Rate" value={`${Math.round((stats.coursesCompleted / (stats.coursesCompleted + 4)) * 100)}%`} trend={{ value: '+5%', positive: true }} color="success" />
        <StatCard icon={Clock} label="Hours Learned" value={stats.totalHours} trend={{ value: '+18h', positive: true }} color="accent" />
        <StatCard icon={Zap} label="XP Earned" value={user?.xp?.toLocaleString() || '4,850'} trend={{ value: '+340', positive: true }} color="warning" />
      </div>

      {/* Continue Learning */}
      {enrolledCourses.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-[var(--lf-text)]">Continue Learning</h2>
            <Link to="/my-courses" className="text-sm text-[var(--lf-primary)] hover:text-[var(--lf-primary-hover)] flex items-center gap-1 transition-colors">
              View all <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2 hide-scrollbar">
            {enrolledCourses.map(course => (
              <ContinueLearningCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      )}

      {/* Upcoming + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-[var(--lf-text)]">Upcoming Assignments</h3>
              <Link to="/assignments" className="text-xs text-[var(--lf-primary)]">View all</Link>
            </div>
            <div className="space-y-1">
              {upcomingAssignments.length > 0 ? upcomingAssignments.map(a => (
                <UpcomingItem key={a.id} item={a} type="assignment" />
              )) : (
                <p className="text-sm text-[var(--lf-text-tertiary)] text-center py-4">No upcoming assignments</p>
              )}
            </div>
          </div>

          <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-[var(--lf-text)]">Upcoming Quizzes</h3>
              <Link to="/quizzes" className="text-xs text-[var(--lf-primary)]">View all</Link>
            </div>
            <div className="space-y-1">
              {upcomingQuizzes.length > 0 ? upcomingQuizzes.map(q => (
                <UpcomingItem key={q.id} item={q} type="quiz" />
              )) : (
                <p className="text-sm text-[var(--lf-text-tertiary)] text-center py-4">No upcoming quizzes</p>
              )}
            </div>
          </div>
        </div>

        {/* Weekly Activity Chart */}
        <div className="lg:col-span-2 bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-5">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-[var(--lf-text)]">Weekly Activity</h3>
              <p className="text-sm text-[var(--lf-text-secondary)] mt-0.5">Hours spent learning</p>
            </div>
            <div className="flex items-center gap-1 bg-[var(--lf-hover)] rounded-lg p-1">
              {['Week', 'Month'].map(period => (
                <button
                  key={period}
                  className="text-xs px-3 py-1.5 rounded-md font-medium transition-colors bg-[var(--lf-primary)] text-white first:bg-[var(--lf-primary)] last:bg-transparent last:text-[var(--lf-text-secondary)]"
                >
                  {period}
                </button>
              ))}
            </div>
          </div>
          <LFAreaChart data={weeklyActivity} dataKey="hours" xKey="day" height={240} />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { icon: BookOpen, label: 'Explore Courses', to: '/explore', color: 'var(--lf-primary-subtle)', iconColor: 'var(--lf-primary)' },
          { icon: BarChart3, label: 'View Analytics', to: '/analytics', color: 'var(--lf-success-subtle)', iconColor: 'var(--lf-success)' },
          { icon: Award, label: 'Certificates', to: '/certificates', color: 'var(--lf-warning-subtle)', iconColor: 'var(--lf-warning)' },
          { icon: Calendar, label: 'Calendar', to: '/calendar', color: 'var(--lf-accent-subtle)', iconColor: 'var(--lf-accent)' },
        ].map(action => (
          <Link
            key={action.label}
            to={action.to}
            className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-5 flex flex-col items-center gap-3 hover:border-[var(--lf-primary)] transition-all duration-200 group"
          >
            <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110" style={{ backgroundColor: action.color }}>
              <action.icon className="w-6 h-6" style={{ color: action.iconColor }} />
            </div>
            <span className="text-sm font-medium text-[var(--lf-text-secondary)] group-hover:text-[var(--lf-text)]">{action.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
