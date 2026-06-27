import React, { useState } from 'react';
import './DashboardPage.css';

/* ─── Inline SVG Icon Components ─── */

const IconDashboard = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
  </svg>
);

const IconExplore = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" fill="currentColor" />
  </svg>
);

const IconCourseDetail = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
);

const IconAnalytics = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
  </svg>
);

const IconQuiz = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const IconAssignments = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
    <line x1="9" y1="12" x2="15" y2="12" />
    <line x1="9" y1="16" x2="13" y2="16" />
  </svg>
);

const IconAITutor = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7z" />
  </svg>
);

const IconLeaderboard = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 22V8a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v14" />
    <rect x="6" y="14" width="12" height="8" rx="1" />
  </svg>
);

const IconCertificates = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="6" />
    <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
  </svg>
);

const IconProfile = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const IconHelp = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const IconSearch = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const IconBell = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

const IconGear = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const IconClock = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const IconStar = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="#f59e0b" stroke="#f59e0b" strokeWidth="2">
    <path d="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7z" />
  </svg>
);

const IconCalendar = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const IconChevronDown = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const IconBook = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </svg>
);

const IconAlert = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

const IconFlame = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22c-4.97 0-9-2.69-9-6 0-3.13 2.08-5.42 4-7.5.68-.74 1.4-1.51 2-2.5 1.38 2.5 3 4 5 5.5 1.6 1.2 3 3 3 4.5 0 3.31-2.24 6-5 6z" />
    <path d="M12 22c-1.66 0-3-1.12-3-2.5S10.34 15 12 15s3 3 3 4.5-1.34 2.5-3 2.5z" />
  </svg>
);

const IconSparkle = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2l1.5 5.5L19 9l-5.5 1.5L12 16l-1.5-5.5L5 9l5.5-1.5L12 2z" />
    <path d="M18 14l.7 2.3L21 17l-2.3.7L18 20l-.7-2.3L15 17l2.3-.7L18 14z" />
  </svg>
);

const LearnFlowLogo = () => (
  <div className="lf-sidebar-logo">
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
      <rect width="32" height="32" rx="8" fill="#14b8a6" />
      <path d="M8 10h6v12H8V10zm10 4h6v8h-6v-8z" fill="#fff" />
    </svg>
    <span className="lf-sidebar-logo-text">LearnFlow</span>
  </div>
);

/* ─── Navigation Data ─── */

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', Icon: IconDashboard },
  { id: 'explore', label: 'Explore', Icon: IconExplore },
  { id: 'course-detail', label: 'Course Detail', Icon: IconCourseDetail },
  { id: 'analytics', label: 'Analytics', Icon: IconAnalytics },
  { id: 'quiz', label: 'Quiz', Icon: IconQuiz },
  { id: 'assignments', label: 'Assignments', Icon: IconAssignments },
  { id: 'ai-tutor', label: 'AI Tutor', Icon: IconAITutor },
  { id: 'leaderboard', label: 'Leaderboard', Icon: IconLeaderboard },
  { id: 'certificates', label: 'Certificates', Icon: IconCertificates },
];

const NAV_BOTTOM = [
  { id: 'profile', label: 'Profile', Icon: IconProfile },
  { id: 'help', label: 'Help', Icon: IconHelp },
];

/* ─── Sub-Components ─── */

function TopNavbar({ activeRole, setActiveRole }) {
  return (
    <header className="lf-topnav">
      {/* Left */}
      <div className="lf-topnav__left">
        <h1 className="lf-topnav__title">Dashboard</h1>
        <span className="lf-topnav__subtitle">Welcome back! Here's your learning ov...</span>
      </div>

      {/* Center search */}
      <div className="lf-topnav__center">
        <div className="lf-search">
          <span className="lf-search__icon"><IconSearch /></span>
          <input type="text" className="lf-search__input" placeholder="Search..." />
          <kbd className="lf-search__kbd">⌘K</kbd>
        </div>
      </div>

      {/* Right */}
      <div className="lf-topnav__right">
        <div className="lf-role-toggle">
          {['Student', 'Teacher', 'Admin'].map((role) => (
            <button
              key={role}
              className={`lf-role-toggle__btn ${activeRole === role ? 'lf-role-toggle__btn--active' : ''}`}
              onClick={() => setActiveRole(role)}
            >
              {role === 'Admin' && <IconGear />}
              {role}
            </button>
          ))}
        </div>

        <button className="lf-topnav__icon-btn lf-bell-btn" aria-label="Notifications">
          <IconBell />
          <span className="lf-bell-dot" />
        </button>

        <div className="lf-topnav__user">
          <div className="lf-avatar">P</div>
          <span className="lf-topnav__username">Pulkit</span>
          <IconChevronDown />
        </div>
      </div>
    </header>
  );
}

function Sidebar({ activeNav, setActiveNav }) {
  return (
    <aside className="lf-sidebar">
      <LearnFlowLogo />

      <nav className="lf-sidebar__nav">
        {NAV_ITEMS.map(({ id, label, Icon }) => (
          <button
            key={id}
            className={`lf-nav-item ${activeNav === id ? 'lf-nav-item--active' : ''}`}
            onClick={() => setActiveNav(id)}
          >
            <Icon />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <div className="lf-sidebar__bottom">
        {NAV_BOTTOM.map(({ id, label, Icon }) => (
          <button
            key={id}
            className={`lf-nav-item ${activeNav === id ? 'lf-nav-item--active' : ''}`}
            onClick={() => setActiveNav(id)}
          >
            <Icon />
            <span>{label}</span>
          </button>
        ))}

        <button className="lf-sidebar__collapse" aria-label="Collapse sidebar">×</button>
      </div>
    </aside>
  );
}

function StatsCards() {
  return (
    <div className="lf-stats-row">
      {/* Courses Enrolled */}
      <div className="lf-stat-card lf-stat-card--blue">
        <div className="lf-stat-card__icon lf-stat-card__icon--blue"><IconBook /></div>
        <div className="lf-stat-card__body">
          <span className="lf-stat-card__label">Courses Enrolled</span>
          <span className="lf-stat-card__value">8</span>
          <span className="lf-stat-card__sub lf-stat-card__sub--teal">2 in progress</span>
        </div>
      </div>

      {/* Assignments Due */}
      <div className="lf-stat-card lf-stat-card--red">
        <div className="lf-stat-card__icon lf-stat-card__icon--red"><IconAlert /></div>
        <div className="lf-stat-card__body">
          <span className="lf-stat-card__label">Assignments Due</span>
          <span className="lf-stat-card__value">3</span>
          <span className="lf-stat-card__sub lf-stat-card__sub--red">1 due today</span>
        </div>
      </div>

      {/* Current Streak */}
      <div className="lf-stat-card lf-stat-card--orange">
        <div className="lf-stat-card__icon lf-stat-card__icon--orange"><IconFlame /></div>
        <div className="lf-stat-card__body">
          <span className="lf-stat-card__label">Current Streak</span>
          <span className="lf-stat-card__value">14 days</span>
          <span className="lf-stat-card__sub lf-stat-card__sub--teal">Personal best</span>
        </div>
      </div>
    </div>
  );
}

function ContinueLearning() {
  return (
    <section className="lf-section">
      <div className="lf-section__header">
        <h2 className="lf-section__title">Continue Learning</h2>
        <a href="#!" className="lf-section__link">View all &gt;</a>
      </div>

      <div className="lf-course-row">
        {/* Card 1 */}
        <div className="lf-course-card">
          <div className="lf-course-card__top">
            <div className="lf-course-card__icon lf-course-card__icon--pink">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
            </div>
            <div className="lf-course-card__info">
              <span className="lf-tag lf-tag--purple">Frontend</span>
              <h3 className="lf-course-card__title">React Advanced Patterns</h3>
              <p className="lf-course-card__author">by Sarah Mitchell</p>
            </div>
          </div>

          <div className="lf-progress-section">
            <div className="lf-progress-section__labels">
              <span className="lf-progress-section__next">Next: Custom Hooks Deep Dive</span>
              <span className="lf-progress-section__pct">84%</span>
            </div>
            <div className="lf-progress-bar">
              <div className="lf-progress-bar__fill lf-progress-bar__fill--teal" style={{ width: '84%' }} />
            </div>
          </div>

          <div className="lf-course-card__bottom">
            <span className="lf-course-card__time"><IconClock /> 12 min left</span>
            <button className="lf-btn lf-btn--teal">Resume &gt;</button>
          </div>
        </div>

        {/* Card 2 */}
        <div className="lf-course-card">
          <div className="lf-course-card__top">
            <div className="lf-course-card__icon lf-course-card__icon--blue">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" />
                <line x1="12" y1="22" x2="12" y2="15.5" />
                <polyline points="22 8.5 12 15.5 2 8.5" />
              </svg>
            </div>
            <div className="lf-course-card__info">
              <span className="lf-tag lf-tag--blue">Language</span>
              <h3 className="lf-course-card__title">TypeScript Mastery</h3>
              <p className="lf-course-card__author">by James Park</p>
            </div>
          </div>

          <div className="lf-progress-section">
            <div className="lf-progress-section__labels">
              <span className="lf-progress-section__next">Next: Generics &amp; Utility Types</span>
              <span className="lf-progress-section__pct">61%</span>
            </div>
            <div className="lf-progress-bar">
              <div className="lf-progress-bar__fill lf-progress-bar__fill--purple" style={{ width: '61%' }} />
            </div>
          </div>

          <div className="lf-course-card__bottom">
            <span className="lf-course-card__time"><IconClock /> 28 min left</span>
            <button className="lf-btn lf-btn--teal">Resume &gt;</button>
          </div>
        </div>
      </div>
    </section>
  );
}

function QuizBanner() {
  return (
    <div className="lf-quiz-banner">
      <div className="lf-quiz-banner__icon">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      </div>
      <div className="lf-quiz-banner__body">
        <div className="lf-quiz-banner__title-row">
          <span className="lf-badge lf-badge--red">Due Today</span>
          <h3 className="lf-quiz-banner__title">React Fundamentals — Quiz Module 5</h3>
        </div>
        <p className="lf-quiz-banner__meta">10 questions · Estimated 15 min · Closes 11:59 PM</p>
      </div>
      <button className="lf-btn lf-btn--teal lf-quiz-banner__action">Start Quiz &gt;</button>
    </div>
  );
}

function RecentAchievements() {
  const badges = [
    { emoji: '🔥', gradient: 'linear-gradient(135deg, #f97316, #ea580c)' },
    { emoji: '⚡', gradient: 'linear-gradient(135deg, #facc15, #eab308)' },
    { emoji: '🏆', gradient: 'linear-gradient(135deg, #dc2626, #991b1b)' },
    { emoji: '🧩', gradient: 'linear-gradient(135deg, #8b5cf6, #6d28d9)' },
    { emoji: '💡', gradient: 'linear-gradient(135deg, #22c55e, #16a34a)' },
  ];

  return (
    <section className="lf-section">
      <div className="lf-section__header">
        <h2 className="lf-section__title">Recent Achievements</h2>
        <a href="#!" className="lf-section__link">All badges &gt;</a>
      </div>
      <div className="lf-achievements-row">
        {badges.map((b, i) => (
          <div key={i} className="lf-achievement" style={{ background: b.gradient }}>
            <span className="lf-achievement__emoji">{b.emoji}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function DailyStudyGoal() {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const progress = 0.69;
  const dashOffset = circumference * (1 - progress);

  return (
    <div className="lf-right-card">
      <div className="lf-right-card__header">
        <IconStar />
        <h3 className="lf-right-card__title">Daily Study Goal</h3>
      </div>
      <div className="lf-goal-ring">
        <svg viewBox="0 0 128 128" className="lf-goal-ring__svg">
          <circle cx="64" cy="64" r={radius} fill="none" stroke="#1e293b" strokeWidth="10" />
          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="none"
            stroke="url(#tealGrad)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            transform="rotate(-90 64 64)"
          />
          <defs>
            <linearGradient id="tealGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#14b8a6" />
              <stop offset="100%" stopColor="#0ea5e9" />
            </linearGradient>
          </defs>
          <text x="64" y="58" textAnchor="middle" className="lf-goal-ring__pct">69%</text>
          <text x="64" y="76" textAnchor="middle" className="lf-goal-ring__sub">52/90m</text>
        </svg>
      </div>
      <p className="lf-goal-ring__hint">28 min left to hit your goal</p>
    </div>
  );
}

function UpcomingDeadlines() {
  const items = [
    { color: '#ef4444', title: 'React Quiz — Module 5', time: 'Today, 11:59 PM', timeColor: '#ef4444' },
    { color: '#a855f7', title: 'TypeScript Assignment #4', time: 'Tomorrow, 6:00 PM', timeColor: '#a855f7' },
    { color: '#6b7280', title: 'System Design Essay', time: 'Jun 14, 5:00 PM', timeColor: '#6b7280' },
  ];

  return (
    <div className="lf-right-card">
      <div className="lf-right-card__header">
        <IconCalendar />
        <h3 className="lf-right-card__title">Upcoming Deadlines</h3>
      </div>
      <ul className="lf-deadlines">
        {items.map((item, i) => (
          <li key={i} className="lf-deadline-item">
            <span className="lf-deadline-dot" style={{ background: item.color }} />
            <div className="lf-deadline-item__body">
              <span className="lf-deadline-item__title">{item.title}</span>
              <span className="lf-deadline-item__time" style={{ color: item.timeColor }}>{item.time}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AITutorCard() {
  return (
    <div className="lf-right-card lf-ai-card">
      <div className="lf-ai-card__header">
        <span className="lf-ai-card__icon"><IconSparkle /></span>
        <h3 className="lf-right-card__title">AI Tutor</h3>
        <span className="lf-badge lf-badge--green">Always available</span>
      </div>
      <p className="lf-ai-card__desc">
        Stuck on something? Ask your AI tutor for instant explanations, hints, and practice problems.
      </p>
    </div>
  );
}

/* ─── Main DashboardPage ─── */

export default function DashboardPage() {
  const [activeRole, setActiveRole] = useState('Student');
  const [activeNav, setActiveNav] = useState('dashboard');

  return (
    <div className="lf-dashboard">
      <TopNavbar activeRole={activeRole} setActiveRole={setActiveRole} />
      <Sidebar activeNav={activeNav} setActiveNav={setActiveNav} />

      {/* Main content */}
      <main className="lf-main">
        {/* Greeting */}
        <div className="lf-greeting">
          <div className="lf-greeting__text">
            <h2 className="lf-greeting__heading">Hello, Pulkit! 👋</h2>
            <p className="lf-greeting__sub">You're making great progress. Keep it up!</p>
          </div>
          <div className="lf-streak-badge">
            <span className="lf-streak-badge__icon">🔥</span>
            <span>14-day streak!</span>
          </div>
        </div>

        <StatsCards />
        <ContinueLearning />
        <QuizBanner />
        <RecentAchievements />
      </main>

      {/* Right sidebar */}
      <aside className="lf-right-sidebar">
        <DailyStudyGoal />
        <UpcomingDeadlines />
        <AITutorCard />
      </aside>
    </div>
  );
}
