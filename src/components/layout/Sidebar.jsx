import { useState } from 'react';
import { NavLink, useLocation } from 'react-router';
import {
  GraduationCap,
  LayoutDashboard,
  Compass,
  BookOpen,
  FileText,
  HelpCircle,
  Bot,
  BarChart3,
  CalendarDays,
  Award,
  Trophy,
  MessageSquare,
  Users,
  FileBarChart,
  Settings2,
  Activity,
  Settings,
  ChevronLeft,
  ChevronRight,
  User,
  X,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const studentNav = [
  { label: 'Dashboard', icon: LayoutDashboard, to: '/' },
  { label: 'Explore', icon: Compass, to: '/explore' },
  { label: 'My Courses', icon: BookOpen, to: '/courses' },
  { label: 'Assignments', icon: FileText, to: '/assignments' },
  { label: 'Quizzes', icon: HelpCircle, to: '/quizzes' },
  { label: 'AI Tutor', icon: Bot, to: '/ai-tutor' },
  { label: 'Analytics', icon: BarChart3, to: '/analytics' },
  { label: 'Calendar', icon: CalendarDays, to: '/calendar' },
  { label: 'Certificates', icon: Award, to: '/certificates' },
  { label: 'Leaderboard', icon: Trophy, to: '/leaderboard' },
  { label: 'Messages', icon: MessageSquare, to: '/messages' },
];

const teacherNav = [
  { label: 'Dashboard', icon: LayoutDashboard, to: '/teacher' },
  { label: 'My Courses', icon: BookOpen, to: '/teacher/courses' },
  { label: 'Assignments', icon: FileText, to: '/teacher/assignments' },
  { label: 'Quizzes', icon: HelpCircle, to: '/teacher/quizzes' },
  { label: 'Students', icon: Users, to: '/teacher/students' },
  { label: 'Analytics', icon: BarChart3, to: '/teacher/analytics' },
  { label: 'Messages', icon: MessageSquare, to: '/teacher/messages' },
];

const adminNav = [
  { label: 'Dashboard', icon: LayoutDashboard, to: '/admin' },
  { label: 'Users', icon: Users, to: '/admin/users' },
  { label: 'Courses', icon: BookOpen, to: '/admin/courses' },
  { label: 'Analytics', icon: BarChart3, to: '/admin/analytics' },
  { label: 'Reports', icon: FileBarChart, to: '/admin/reports' },
  { label: 'System', icon: Settings2, to: '/admin/system' },
  { label: 'Activity', icon: Activity, to: '/admin/activity' },
];

const bottomNav = [
  { label: 'Profile', icon: User, to: '/profile' },
  { label: 'Settings', icon: Settings, to: '/settings' },
  { label: 'Help', icon: HelpCircle, to: '/help' },
];

function getNavItems(role) {
  switch (role) {
    case 'teacher':
      return teacherNav;
    case 'admin':
      return adminNav;
    default:
      return studentNav;
  }
}

export default function Sidebar({ collapsed, setCollapsed, mobileOpen, setMobileOpen }) {
  const { user } = useAuth();
  const location = useLocation();
  const navItems = getNavItems(user?.role);

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center justify-between h-16 px-4 flex-shrink-0">
        <NavLink to="/" className="flex items-center gap-2.5 overflow-hidden">
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-[var(--lf-primary)] flex-shrink-0">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          {!collapsed && (
            <span className="text-lg font-bold text-[var(--lf-text)] whitespace-nowrap">
              Learn<span className="text-gradient">Flow</span>
            </span>
          )}
        </NavLink>

        {/* Mobile close */}
        <button
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-[var(--lf-text-secondary)] hover:text-[var(--lf-text)] hover:bg-[var(--lf-hover)] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1 hide-scrollbar">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group ${
                isActive
                  ? 'bg-[var(--lf-primary-subtle)] text-[var(--lf-primary)]'
                  : 'text-[var(--lf-text-secondary)] hover:text-[var(--lf-text)] hover:bg-[var(--lf-hover)]'
              }`
            }
            end={item.to === '/' || item.to === '/teacher' || item.to === '/admin'}
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            {!collapsed && (
              <span className="whitespace-nowrap overflow-hidden">{item.label}</span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Divider */}
      <div className="mx-3 border-t border-[var(--lf-border)]" />

      {/* Bottom Navigation */}
      <div className="px-3 py-4 space-y-1 flex-shrink-0">
        {bottomNav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-[var(--lf-primary-subtle)] text-[var(--lf-primary)]'
                  : 'text-[var(--lf-text-secondary)] hover:text-[var(--lf-text)] hover:bg-[var(--lf-hover)]'
              }`
            }
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            {!collapsed && (
              <span className="whitespace-nowrap overflow-hidden">{item.label}</span>
            )}
          </NavLink>
        ))}
      </div>

      {/* Collapse Toggle (desktop only) */}
      <div className="hidden lg:flex px-3 pb-4 flex-shrink-0">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center justify-center w-full py-2 rounded-xl text-[var(--lf-text-tertiary)] hover:text-[var(--lf-text-secondary)] hover:bg-[var(--lf-hover)] transition-colors"
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className="hidden lg:flex flex-col flex-shrink-0 h-screen bg-[var(--lf-sidebar)] border-r border-[var(--lf-border)] transition-all duration-300 ease-in-out"
        style={{ width: collapsed ? 72 : 260 }}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-[var(--lf-overlay)] lg:hidden animate-fade-in"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Sidebar Drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-[260px] bg-[var(--lf-sidebar)] border-r border-[var(--lf-border)] lg:hidden transition-transform duration-300 ease-in-out ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {sidebarContent}
      </aside>
    </>
  );
}
