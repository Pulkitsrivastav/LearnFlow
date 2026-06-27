import { useState } from 'react';
import { Trophy, Clock, BookOpen, Target, ArrowUpRight, TrendingUp, Calendar as CalendarIcon, Award, CheckCircle } from 'lucide-react';
import LFAreaChart from '../../components/charts/AreaChart';
import LFBarChart from '../../components/charts/BarChart';
import LFPieChart from '../../components/charts/PieChart';
import HeatMap from '../../components/charts/HeatMap';
import { monthlyProgress, courseProgress, categoryDistribution, heatmapData, performanceStats } from '../../data/analytics';

function StatCard({ title, value, subtitle, icon: Icon, trend }) {
  return (
    <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-6 shadow-sm hover:border-[var(--lf-primary-subtle)] transition-colors animate-fade-in-up">
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-xl bg-[var(--lf-primary-subtle)] flex items-center justify-center text-[var(--lf-primary)]">
          <Icon size={24} />
        </div>
        {trend && (
          <div className="flex items-center text-sm font-medium text-[var(--lf-success)] bg-[var(--lf-success)]/10 px-2 py-1 rounded-lg">
            <TrendingUp size={16} className="mr-1" />
            {trend}
          </div>
        )}
      </div>
      <div>
        <h3 className="text-[var(--lf-text-secondary)] text-sm font-medium mb-1">{title}</h3>
        <p className="text-3xl font-bold text-[var(--lf-text)]">{value}</p>
        <p className="text-xs text-[var(--lf-text-tertiary)] mt-2">{subtitle}</p>
      </div>
    </div>
  );
}

export default function Analytics() {
  const [timeRange, setTimeRange] = useState('30d');

  return (
    <div className="max-w-7xl mx-auto animate-fade-in pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[var(--lf-text)] mb-2">Learning Analytics</h1>
          <p className="text-[var(--lf-text-secondary)]">Track your progress and learning patterns.</p>
        </div>
        <div className="flex bg-[var(--lf-bg)] border border-[var(--lf-border)] rounded-xl p-1 shadow-sm">
          {['7d', '30d', '3m', '1y'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                timeRange === range
                  ? 'bg-[var(--lf-primary)] text-white shadow-sm'
                  : 'text-[var(--lf-text-secondary)] hover:text-[var(--lf-text)] hover:bg-[var(--lf-hover)]'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard
          title="Total Learning Hours"
          value={performanceStats.totalHours}
          subtitle="Hours spent across all courses"
          icon={Clock}
          trend="+12%"
        />
        <StatCard
          title="Average Score"
          value={`${performanceStats.avgScore}%`}
          subtitle="Across all quizzes & assignments"
          icon={Target}
          trend="+5%"
        />
        <StatCard
          title="Current Streak"
          value={`${performanceStats.currentStreak} Days`}
          subtitle="Consecutive learning days"
          icon={Trophy}
        />
        <StatCard
          title="Certificates"
          value={performanceStats.certificates}
          subtitle="Earned certifications"
          icon={Award}
          trend="+1"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Learning Hours - Area Chart */}
        <div className="lg:col-span-2 bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-6 shadow-sm animate-fade-in-up">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[var(--lf-text)]">Learning Hours</h2>
          </div>
          <div className="-ml-4 -mr-2">
            <LFAreaChart data={monthlyProgress} dataKey="hours" xKey="date" height={320} color="var(--lf-primary)" gradientId="learningHoursGrad" />
          </div>
        </div>

        {/* Category Distribution - Pie Chart */}
        <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-6 shadow-sm animate-fade-in-up">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[var(--lf-text)]">Categories</h2>
          </div>
          <div className="flex items-center justify-center">
            <LFPieChart data={categoryDistribution} height={320} innerRadius={80} outerRadius={110} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
         {/* Course Progress - Bar Chart */}
         <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-6 shadow-sm animate-fade-in-up">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[var(--lf-text)]">Course Progress</h2>
          </div>
          <div className="-ml-4 -mr-2">
            <LFBarChart data={courseProgress} dataKey="progress" xKey="course" height={320} color="var(--lf-accent)" />
          </div>
        </div>

        {/* Activity Heatmap */}
        <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-6 shadow-sm animate-fade-in-up">
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-[var(--lf-text)]">Activity Heatmap</h2>
              <div className="flex items-center text-sm text-[var(--lf-text-secondary)]">
                <CalendarIcon size={16} className="mr-2" />
                Last 365 Days
              </div>
            </div>
            <div className="flex-1 flex items-center justify-center overflow-x-auto custom-scrollbar pb-4">
              <HeatMap data={heatmapData} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
