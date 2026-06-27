import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import {
  Search,
  Sun,
  Moon,
  Monitor,
  Bell,
  ChevronDown,
  Menu,
  User,
  Settings,
  ArrowLeftRight,
  LogOut,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';

const themeIcons = {
  midnight: Moon,
  cloud: Sun,
  system: Monitor,
};

const themeLabels = {
  midnight: 'Dark',
  cloud: 'Light',
  system: 'System',
};

export default function Navbar({ onMenuClick }) {
  const { user, logout, switchRole } = useAuth();
  const { theme, cycleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [profileOpen, setProfileOpen] = useState(false);
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const profileRef = useRef(null);

  const ThemeIcon = themeIcons[theme] || Moon;

  // Close profile dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
        setRoleMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Build breadcrumb from location
  const pathSegments = location.pathname
    .split('/')
    .filter(Boolean)
    .map((seg) => seg.charAt(0).toUpperCase() + seg.slice(1).replace(/-/g, ' '));

  const pageTitle = pathSegments.length > 0 ? pathSegments[pathSegments.length - 1] : 'Dashboard';

  const handleLogout = () => {
    logout();
    navigate('/login');
    setProfileOpen(false);
  };

  const handleSwitchRole = (role) => {
    switchRole(role);
    setRoleMenuOpen(false);
    setProfileOpen(false);
  };

  const initials = user?.name
    ? user.name
        .split(' ')
        .map((w) => w[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : 'U';

  return (
    <header className="sticky top-0 z-30 flex items-center h-16 px-4 lg:px-6 bg-[var(--lf-sidebar)]/80 backdrop-blur-xl border-b border-[var(--lf-border)]">
      {/* Left: Mobile menu + Page title */}
      <div className="flex items-center gap-3 flex-shrink-0">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg text-[var(--lf-text-secondary)] hover:text-[var(--lf-text)] hover:bg-[var(--lf-hover)] transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="hidden sm:flex items-center gap-1.5 text-sm">
          {pathSegments.length > 1 ? (
            pathSegments.map((seg, i) => (
              <span key={i} className="flex items-center gap-1.5">
                {i > 0 && <span className="text-[var(--lf-text-tertiary)]">/</span>}
                <span
                  className={
                    i === pathSegments.length - 1
                      ? 'text-[var(--lf-text)] font-medium'
                      : 'text-[var(--lf-text-tertiary)]'
                  }
                >
                  {seg}
                </span>
              </span>
            ))
          ) : (
            <h1 className="text-[var(--lf-text)] font-semibold text-base">{pageTitle}</h1>
          )}
        </div>
      </div>

      {/* Center: Search */}
      <div className="flex-1 flex justify-center px-4">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--lf-text-tertiary)]" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full pl-10 pr-16 py-2.5 bg-[var(--lf-input-bg)] border border-[var(--lf-border)] rounded-xl text-sm text-[var(--lf-text)] placeholder:text-[var(--lf-text-tertiary)] focus:border-[var(--lf-primary)] focus:outline-none transition-colors"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 hidden sm:inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md bg-[var(--lf-hover)] border border-[var(--lf-border)] text-[10px] font-medium text-[var(--lf-text-tertiary)]">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-1.5 flex-shrink-0">
        {/* Theme toggle */}
        <button
          onClick={cycleTheme}
          className="p-2.5 rounded-xl text-[var(--lf-text-secondary)] hover:text-[var(--lf-text)] hover:bg-[var(--lf-hover)] transition-colors"
          title={`Theme: ${themeLabels[theme]}`}
        >
          <ThemeIcon className="w-[18px] h-[18px]" />
        </button>

        {/* Notifications */}
        <button className="relative p-2.5 rounded-xl text-[var(--lf-text-secondary)] hover:text-[var(--lf-text)] hover:bg-[var(--lf-hover)] transition-colors">
          <Bell className="w-[18px] h-[18px]" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-[var(--lf-danger)] rounded-full ring-2 ring-[var(--lf-sidebar)]" />
        </button>

        {/* Profile */}
        <div className="relative ml-1.5" ref={profileRef}>
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2.5 p-1.5 pr-3 rounded-xl hover:bg-[var(--lf-hover)] transition-colors"
          >
            <div className="w-8 h-8 rounded-lg bg-[var(--lf-primary-subtle)] flex items-center justify-center text-[var(--lf-primary)] text-sm font-semibold">
              {initials}
            </div>
            <span className="hidden md:block text-sm font-medium text-[var(--lf-text)] max-w-[120px] truncate">
              {user?.name || 'User'}
            </span>
            <ChevronDown className="hidden md:block w-3.5 h-3.5 text-[var(--lf-text-tertiary)]" />
          </button>

          {/* Dropdown */}
          {profileOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-xl shadow-[var(--lf-shadow-lg)] py-1.5 animate-scale-in origin-top-right z-50">
              {/* User info */}
              <div className="px-4 py-3 border-b border-[var(--lf-border)]">
                <p className="text-sm font-medium text-[var(--lf-text)] truncate">{user?.name}</p>
                <p className="text-xs text-[var(--lf-text-tertiary)] truncate">{user?.email}</p>
                <span className="inline-block mt-1.5 px-2 py-0.5 rounded-md bg-[var(--lf-primary-subtle)] text-[var(--lf-primary)] text-[10px] font-semibold uppercase tracking-wide">
                  {user?.role}
                </span>
              </div>

              <div className="py-1.5">
                <button
                  onClick={() => {
                    navigate('/profile');
                    setProfileOpen(false);
                  }}
                  className="flex items-center gap-3 w-full px-4 py-2 text-sm text-[var(--lf-text-secondary)] hover:text-[var(--lf-text)] hover:bg-[var(--lf-hover)] transition-colors"
                >
                  <User className="w-4 h-4" />
                  Profile
                </button>
                <button
                  onClick={() => {
                    navigate('/settings');
                    setProfileOpen(false);
                  }}
                  className="flex items-center gap-3 w-full px-4 py-2 text-sm text-[var(--lf-text-secondary)] hover:text-[var(--lf-text)] hover:bg-[var(--lf-hover)] transition-colors"
                >
                  <Settings className="w-4 h-4" />
                  Settings
                </button>

                {/* Switch Role */}
                <div className="relative">
                  <button
                    onClick={() => setRoleMenuOpen(!roleMenuOpen)}
                    className="flex items-center justify-between gap-3 w-full px-4 py-2 text-sm text-[var(--lf-text-secondary)] hover:text-[var(--lf-text)] hover:bg-[var(--lf-hover)] transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <ArrowLeftRight className="w-4 h-4" />
                      Switch Role
                    </span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${roleMenuOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {roleMenuOpen && (
                    <div className="px-4 pb-1">
                      {['student', 'teacher', 'admin'].map((role) => (
                        <button
                          key={role}
                          onClick={() => handleSwitchRole(role)}
                          className={`block w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                            user?.role === role
                              ? 'bg-[var(--lf-primary-subtle)] text-[var(--lf-primary)]'
                              : 'text-[var(--lf-text-tertiary)] hover:text-[var(--lf-text-secondary)] hover:bg-[var(--lf-hover)]'
                          }`}
                        >
                          {role.charAt(0).toUpperCase() + role.slice(1)}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="border-t border-[var(--lf-border)] pt-1.5">
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 w-full px-4 py-2 text-sm text-[var(--lf-danger)] hover:bg-[var(--lf-danger-subtle)] transition-colors rounded-b-xl"
                >
                  <LogOut className="w-4 h-4" />
                  Log out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
