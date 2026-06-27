import React from 'react';
import { Users, DollarSign, Activity, BookOpen, Server, Database, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const STATS = [
  { label: 'Total Users', value: '14,284', icon: Users, trend: '+5.2%', trendUp: true },
  { label: 'MRR', value: '$42,500', icon: DollarSign, trend: '+12.5%', trendUp: true },
  { label: 'Active Sessions', value: '1,248', icon: Activity, trend: '-2.1%', trendUp: false }
];

const USER_GROWTH_DATA = [
  { name: 'Jan', users: 4000 },
  { name: 'Feb', users: 5500 },
  { name: 'Mar', users: 7200 },
  { name: 'Apr', users: 8100 },
  { name: 'May', users: 11000 },
  { name: 'Jun', users: 14284 },
];

const PENDING_COURSES = [
  { id: 1, title: 'Introduction to Rust', instructor: 'Dave Gray', date: 'Oct 24, 2023' },
  { id: 2, title: 'Advanced GraphQL APIs', instructor: 'Sarah Drasner', date: 'Oct 25, 2023' },
  { id: 3, title: 'Machine Learning Basics', instructor: 'Andrew Ng', date: 'Oct 26, 2023' },
];

const SYSTEM_HEALTH = [
  { service: 'API Servers', status: 'Operational', uptime: '99.99%', icon: Server, isGood: true },
  { service: 'Database', status: 'Operational', uptime: '99.95%', icon: Database, isGood: true },
  { service: 'Authentication', status: 'Degraded', uptime: '98.50%', icon: ShieldAlert, isGood: false },
];

export default function AdminDashboard() {
  return (
    <div className="p-8 max-w-7xl mx-auto animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-[var(--lf-text)]">Admin Overview</h1>
        <p className="text-[var(--lf-text-secondary)] mt-1">Platform metrics and system health.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {STATS.map((stat, idx) => (
          <div key={idx} className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-6 hover:border-[var(--lf-primary)] transition-colors duration-200 shadow-sm shadow-[var(--lf-shadow)]">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 rounded-lg bg-[var(--lf-primary-subtle)] text-[var(--lf-primary)]">
                <stat.icon size={20} />
              </div>
              <span className={`text-sm font-medium ${stat.trendUp ? 'text-[var(--lf-success)]' : 'text-[var(--lf-danger)]'}`}>
                {stat.trend}
              </span>
            </div>
            <div>
              <p className="text-[var(--lf-text-secondary)] text-sm mb-1">{stat.label}</p>
              <h3 className="text-2xl font-semibold text-[var(--lf-text)]">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* User Growth Chart */}
        <div className="lg:col-span-2 bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-6 shadow-sm shadow-[var(--lf-shadow)]">
          <h2 className="text-lg font-semibold text-[var(--lf-text)] mb-6">User Growth</h2>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={USER_GROWTH_DATA} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--lf-border-subtle)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--lf-text-tertiary)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--lf-text-tertiary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value / 1000}k`} />
                <Tooltip
                  contentStyle={{ backgroundColor: 'var(--lf-card)', borderColor: 'var(--lf-border)', borderRadius: '12px', boxShadow: '0 4px 6px -1px var(--lf-shadow)' }}
                  itemStyle={{ color: 'var(--lf-text)' }}
                />
                <Line type="monotone" dataKey="users" stroke="var(--lf-primary)" strokeWidth={3} dot={{ fill: 'var(--lf-card)', stroke: 'var(--lf-primary)', strokeWidth: 2 }} activeDot={{ r: 6, fill: 'var(--lf-primary)' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* System Health */}
        <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-6 shadow-sm shadow-[var(--lf-shadow)]">
          <h2 className="text-lg font-semibold text-[var(--lf-text)] mb-6">System Health</h2>
          <div className="space-y-4">
            {SYSTEM_HEALTH.map((system, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 border border-[var(--lf-border-subtle)] rounded-xl bg-[var(--lf-bg)]">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg border ${system.isGood ? 'bg-[var(--lf-success)]/10 text-[var(--lf-success)] border-[var(--lf-success)]/20' : 'bg-[var(--lf-warning)]/10 text-[var(--lf-warning)] border-[var(--lf-warning)]/20'}`}>
                    <system.icon size={18} />
                  </div>
                  <div>
                    <p className="font-medium text-[var(--lf-text)] text-sm">{system.service}</p>
                    <p className="text-[var(--lf-text-tertiary)] text-xs mt-0.5">{system.uptime} Uptime</p>
                  </div>
                </div>
                {system.isGood ? (
                  <CheckCircle2 size={18} className="text-[var(--lf-success)]" />
                ) : (
                  <span className="text-xs font-medium text-[var(--lf-warning)] bg-[var(--lf-warning)]/10 px-2 py-1 rounded-full border border-[var(--lf-warning)]/20">
                    {system.status}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pending Courses */}
      <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-6 shadow-sm shadow-[var(--lf-shadow)]">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-[var(--lf-text)]">Pending Course Approvals</h2>
          <button className="text-sm text-[var(--lf-primary)] hover:text-[var(--lf-primary-hover)] font-medium transition-colors">
            View All
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-[var(--lf-border)]">
                <th className="pb-3 text-sm font-medium text-[var(--lf-text-secondary)]">Course Title</th>
                <th className="pb-3 text-sm font-medium text-[var(--lf-text-secondary)]">Instructor</th>
                <th className="pb-3 text-sm font-medium text-[var(--lf-text-secondary)]">Submitted On</th>
                <th className="pb-3 text-sm font-medium text-[var(--lf-text-secondary)] text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {PENDING_COURSES.map((course) => (
                <tr key={course.id} className="border-b border-[var(--lf-border-subtle)] last:border-0 hover:bg-[var(--lf-hover)] transition-colors">
                  <td className="py-4 text-[var(--lf-text)] font-medium flex items-center gap-2">
                    <BookOpen size={16} className="text-[var(--lf-text-tertiary)]" />
                    {course.title}
                  </td>
                  <td className="py-4 text-[var(--lf-text-secondary)]">{course.instructor}</td>
                  <td className="py-4 text-[var(--lf-text-secondary)]">{course.date}</td>
                  <td className="py-4 text-right space-x-3">
                    <button className="px-3 py-1.5 text-xs font-medium text-[var(--lf-text-secondary)] bg-[var(--lf-bg)] hover:bg-[var(--lf-hover)] border border-[var(--lf-border-subtle)] hover:border-[var(--lf-border)] rounded-lg transition-colors">
                      Review
                    </button>
                    <button className="px-3 py-1.5 text-xs font-medium text-white bg-[var(--lf-primary)] hover:bg-[var(--lf-primary-hover)] rounded-lg transition-colors shadow-sm shadow-[var(--lf-shadow)]">
                      Approve
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
