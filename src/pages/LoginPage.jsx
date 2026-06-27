import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';

const BAR_DATA = [
  { height: '40%', color: 'bar-purple' },
  { height: '55%', color: 'bar-teal' },
  { height: '65%', color: 'bar-purple' },
  { height: '45%', color: 'bar-teal' },
  { height: '70%', color: 'bar-purple' },
  { height: '50%', color: 'bar-teal' },
  { height: '80%', color: 'bar-purple' },
  { height: '60%', color: 'bar-teal' },
  { height: '90%', color: 'bar-purple' },
];

const BookIcon = ({ size = 20, color = '#ffffff' }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={color}
  >
    <path d="M21 4.5V19.5C21 20.33 20.33 21 19.5 21H6.5C5.12 21 4 19.88 4 18.5V5.5C4 4.12 5.12 3 6.5 3H19.5C20.33 3 21 3.67 21 4.5ZM19 17H6.5C5.67 17 5 17.67 5 18.5C5 19.33 5.67 20 6.5 20H19V17ZM19 4.5H6.5C5.67 4.5 5 5.17 5 6V16.14C5.46 15.73 6.06 15.5 6.72 15.5H19V4.5ZM12 6.5L15.5 9L12 11.5V6.5Z" />
  </svg>
);

const EyeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zm0 12.5c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
  </svg>
);

const EyeOffIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z" />
  </svg>
);

export default function LoginPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="login-page">
      {/* ===== LEFT SECTION ===== */}
      <div className="login-left">
        {/* Logo */}
        <div className="login-logo">
          <div className="login-logo-icon">
            <BookIcon size={20} color="#ffffff" />
          </div>
          <span className="login-logo-text">LearnFlow</span>
        </div>

        {/* Hero */}
        <div className="login-hero">
          <h1 className="login-hero-heading">
            <span className="hero-white">Unlock Your </span>
            <span className="hero-green">Learning</span>
            <br />
            <span className="hero-white">Potential</span>
          </h1>
          <p className="login-subtitle">
            AI-powered courses, real-time progress tracking, and personalized
            learning paths — all in one platform.
          </p>
        </div>

        {/* Dashboard Preview Card */}
        <div className="login-preview-card">
          <span className="top-learner-badge">
            <span className="badge-star">⭐</span> Top Learner
          </span>

          {/* Bar Chart */}
          <div className="preview-chart">
            {BAR_DATA.map((bar, i) => (
              <div
                key={i}
                className={`preview-chart-bar ${bar.color}`}
                style={{ height: bar.height }}
              />
            ))}
          </div>

          {/* Chart Info */}
          <div className="preview-chart-info">
            <div className="chart-info-left">
              <p className="chart-info-label">Learning Velocity</p>
              <p className="chart-info-value">+42% this month</p>
            </div>
            <span className="on-a-roll-badge">✨ On a roll!</span>
          </div>

          {/* Streak Badge */}
          <div className="streak-badge">
            <span className="streak-dot" />
            14-day streak 🔥
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="login-stats-row">
          <div className="login-stat-item">
            <div className="stat-top">
              <span className="stat-icon">👥</span>
              <span className="stat-value">50K+</span>
            </div>
            <span className="stat-label">Active Learners</span>
          </div>
          <div className="login-stat-item">
            <div className="stat-top">
              <span className="stat-icon">📈</span>
              <span className="stat-value">1,200+</span>
            </div>
            <span className="stat-label">Courses Available</span>
          </div>
          <div className="login-stat-item">
            <div className="stat-top">
              <span className="stat-icon">⭐</span>
              <span className="stat-value gold">4.9★</span>
            </div>
            <span className="stat-label">Avg. Rating</span>
          </div>
        </div>
      </div>

      {/* ===== RIGHT SECTION ===== */}
      <div className="login-right">
        <div className="login-card">
          {/* Card Icon */}
          <div className="login-card-icon">
            <BookIcon size={24} color="#ffffff" />
          </div>

          <h2 className="login-card-title">Welcome Back</h2>
          <p className="login-card-subtitle">
            Sign in to continue your learning journey
          </p>

          {/* Form */}
          <form className="login-form" onSubmit={handleLogin}>
            {/* Email */}
            <div className="login-field">
              <label className="login-label" htmlFor="login-email">
                Email address
              </label>
              <div className="login-input-wrapper">
                <input
                  id="login-email"
                  className="login-input"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </div>
            </div>

            {/* Password */}
            <div className="login-field">
              <div className="login-label-row">
                <label className="login-label" htmlFor="login-password">
                  Password
                </label>
                <button type="button" className="login-forgot">
                  Forgot password?
                </button>
              </div>
              <div className="login-input-wrapper">
                <input
                  id="login-password"
                  className="login-input has-icon"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="login-eye-btn"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
            </div>

            {/* Login Button */}
            <button type="submit" className="login-btn">
              Login →
            </button>

            {/* Divider */}
            <div className="login-divider">
              <span className="login-divider-line" />
              <span className="login-divider-text">or continue with</span>
              <span className="login-divider-line" />
            </div>

            {/* Google */}
            <button type="button" className="login-google-btn">
              <span className="google-icon">G</span>
              Sign in with Google
            </button>

            {/* Bottom */}
            <p className="login-bottom-text">
              New here?{' '}
              <button type="button" className="login-create-link">
                Create Account
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
