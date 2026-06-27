import React from 'react';
import { BarChart3, TrendingUp, Users, DollarSign, Activity } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const revenueData = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 3000 },
  { name: 'Mar', value: 5000 },
  { name: 'Apr', value: 4500 },
  { name: 'May', value: 6000 },
  { name: 'Jun', value: 7000 },
  { name: 'Jul', value: 8500 },
];

const enrollmentData = [
  { name: 'Jan', value: 120 },
  { name: 'Feb', value: 210 },
  { name: 'Mar', value: 180 },
  { name: 'Apr', value: 240 },
  { name: 'May', value: 290 },
  { name: 'Jun', value: 320 },
  { name: 'Jul', value: 450 },
];

export default function Analytics() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-semibold text-[var(--lf-text)]">Analytics Overview</h1>
        <p className="text-[var(--lf-text-secondary)] mt-1">Key metrics and performance indicators</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Revenue', value: '$84,500', icon: DollarSign, trend: '+15%', positive: true },
          { label: 'Active Learners', value: '4,230', icon: Users, trend: '+8%', positive: true },
          { label: 'Course Completions', value: '1,120', icon: BarChart3, trend: '+22%', positive: true },
          { label: 'Engagement Rate', value: '68%', icon: Activity, trend: '-3%', positive: false },
        ].map((stat, i) => (
          <div key={i} className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-[var(--lf-bg)] rounded-lg text-[var(--lf-primary)]">
                <stat.icon className="w-4 h-4" />
              </div>
              <p className="text-sm font-medium text-[var(--lf-text-secondary)]">{stat.label}</p>
            </div>
            <div className="flex items-baseline justify-between mt-2">
              <h3 className="text-2xl font-semibold text-[var(--lf-text)]">{stat.value}</h3>
              <span className={`text-xs font-medium px-2 py-1 rounded-md ${
                stat.positive ? 'bg-[var(--lf-success)]/10 text-[var(--lf-success)]' : 'bg-[var(--lf-danger)]/10 text-[var(--lf-danger)]'
              }`}>
                {stat.trend}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-[var(--lf-text)] mb-6">Revenue Growth</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--lf-border)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--lf-text-tertiary)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--lf-text-tertiary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--lf-card)', borderColor: 'var(--lf-border)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--lf-text)' }}
                />
                <Line type="monotone" dataKey="value" stroke="var(--lf-primary)" strokeWidth={3} dot={{ r: 4, fill: 'var(--lf-primary)', strokeWidth: 0 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-[var(--lf-text)] mb-6">New Enrollments</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={enrollmentData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--lf-border)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--lf-text-tertiary)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--lf-text-tertiary)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--lf-card)', borderColor: 'var(--lf-border)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--lf-text)' }}
                  cursor={{ fill: 'var(--lf-hover)' }}
                />
                <Bar dataKey="value" fill="var(--lf-primary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
