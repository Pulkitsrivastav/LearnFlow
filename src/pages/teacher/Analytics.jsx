import React from 'react';
import { Users, BookOpen, TrendingUp, Award } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', students: 120, engagement: 85 },
  { name: 'Tue', students: 132, engagement: 90 },
  { name: 'Wed', students: 145, engagement: 82 },
  { name: 'Thu', students: 155, engagement: 95 },
  { name: 'Fri', students: 168, engagement: 88 },
  { name: 'Sat', students: 180, engagement: 75 },
  { name: 'Sun', students: 213, engagement: 92 },
];

const StatCard = ({ title, value, change, icon: Icon, trend = 'up' }) => (
  <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-6 shadow-[var(--lf-shadow)]">
    <div className="flex justify-between items-start mb-4">
      <div className="p-2 bg-[var(--lf-hover)] rounded-xl text-[var(--lf-text-secondary)]">
        <Icon size={20} />
      </div>
      <span className={`text-xs font-medium px-2 py-1 rounded-full ${trend === 'up' ? 'bg-[var(--lf-success)]/10 text-[var(--lf-success)]' : 'bg-[var(--lf-danger)]/10 text-[var(--lf-danger)]'}`}>
        {change}
      </span>
    </div>
    <p className="text-sm text-[var(--lf-text-secondary)] mb-1">{title}</p>
    <h3 className="text-2xl font-semibold text-[var(--lf-text)]">{value}</h3>
  </div>
);

export default function Analytics() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fade-in-up">
      <div>
        <h1 className="text-2xl font-semibold text-[var(--lf-text)]">Analytics</h1>
        <p className="text-[var(--lf-text-secondary)] mt-1">Overview of your teaching performance and student engagement.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Students" value="213" change="+12.5%" icon={Users} />
        <StatCard title="Active Courses" value="2" change="+1" icon={BookOpen} />
        <StatCard title="Avg. Completion" value="68%" change="+5.2%" icon={TrendingUp} />
        <StatCard title="Avg. Quiz Score" value="88.5%" change="-1.2%" icon={Award} trend="down" />
      </div>

      <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-6 shadow-[var(--lf-shadow)]">
        <div className="mb-6">
          <h3 className="text-lg font-medium text-[var(--lf-text)]">Student Engagement Over Time</h3>
          <p className="text-sm text-[var(--lf-text-secondary)]">Weekly active students and interaction rates</p>
        </div>
        
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--lf-primary)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="var(--lf-primary)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--lf-border-subtle)" />
              <XAxis dataKey="name" stroke="var(--lf-text-tertiary)" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--lf-text-tertiary)" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'var(--lf-card)', borderColor: 'var(--lf-border)', borderRadius: '12px', boxShadow: 'var(--lf-shadow-lg)' }}
                itemStyle={{ color: 'var(--lf-text)' }}
              />
              <Area type="monotone" dataKey="students" stroke="var(--lf-primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorStudents)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
