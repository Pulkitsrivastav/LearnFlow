import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate, useLocation, Link, Outlet } from 'react-router';
import { useAuth } from './contexts/AuthContext';

// Layouts
import AppLayout from './components/layout/AppLayout';
import AuthLayout from './components/layout/AuthLayout';

// Auth Pages
const Login = lazy(() => import('./pages/auth/Login'));
const Register = lazy(() => import('./pages/auth/Register'));
const ForgotPassword = lazy(() => import('./pages/auth/ForgotPassword'));
const OTPVerification = lazy(() => import('./pages/auth/OTPVerification'));

// Student Pages
const StudentDashboard = lazy(() => import('./pages/student/Dashboard'));
const Explore = lazy(() => import('./pages/student/Explore'));
const CourseDetail = lazy(() => import('./pages/student/CourseDetail'));
const CourseLearning = lazy(() => import('./pages/student/CourseLearning').catch(() => ({ default: () => <div className="p-8 text-center text-[var(--lf-text-secondary)]">Component pending...</div> })));
const Assignments = lazy(() => import('./pages/student/Assignments').catch(() => ({ default: () => <div className="p-8 text-center text-[var(--lf-text-secondary)]">Component pending...</div> })));
const Quizzes = lazy(() => import('./pages/student/Quizzes').catch(() => ({ default: () => <div className="p-8 text-center text-[var(--lf-text-secondary)]">Component pending...</div> })));
const QuizAttempt = lazy(() => import('./pages/student/QuizAttempt').catch(() => ({ default: () => <div className="p-8 text-center text-[var(--lf-text-secondary)]">Component pending...</div> })));
const AITutor = lazy(() => import('./pages/student/AITutor'));
const Analytics = lazy(() => import('./pages/student/Analytics').catch(() => ({ default: () => <div className="p-8 text-center text-[var(--lf-text-secondary)]">Component pending...</div> })));
const Calendar = lazy(() => import('./pages/student/Calendar').catch(() => ({ default: () => <div className="p-8 text-center text-[var(--lf-text-secondary)]">Component pending...</div> })));
const Certificates = lazy(() => import('./pages/student/Certificates').catch(() => ({ default: () => <div className="p-8 text-center text-[var(--lf-text-secondary)]">Component pending...</div> })));
const Leaderboard = lazy(() => import('./pages/student/Leaderboard').catch(() => ({ default: () => <div className="p-8 text-center text-[var(--lf-text-secondary)]">Component pending...</div> })));
const Messages = lazy(() => import('./pages/student/Messages').catch(() => ({ default: () => <div className="p-8 text-center text-[var(--lf-text-secondary)]">Component pending...</div> })));
const Profile = lazy(() => import('./pages/student/Profile').catch(() => ({ default: () => <div className="p-8 text-center text-[var(--lf-text-secondary)]">Component pending...</div> })));
const Settings = lazy(() => import('./pages/student/Settings').catch(() => ({ default: () => <div className="p-8 text-center text-[var(--lf-text-secondary)]">Component pending...</div> })));

// Teacher Pages
const TeacherDashboard = lazy(() => import('./pages/teacher/Dashboard').catch(() => ({ default: () => <div className="p-8 text-center text-[var(--lf-text-secondary)]">Component pending...</div> })));
const TeacherMyCourses = lazy(() => import('./pages/teacher/MyCourses').catch(() => ({ default: () => <div className="p-8 text-center text-[var(--lf-text-secondary)]">Component pending...</div> })));
const TeacherAssignments = lazy(() => import('./pages/teacher/Assignments').catch(() => ({ default: () => <div className="p-8 text-center text-[var(--lf-text-secondary)]">Component pending...</div> })));
const TeacherQuizzes = lazy(() => import('./pages/teacher/Quizzes').catch(() => ({ default: () => <div className="p-8 text-center text-[var(--lf-text-secondary)]">Component pending...</div> })));
const TeacherStudents = lazy(() => import('./pages/teacher/Students').catch(() => ({ default: () => <div className="p-8 text-center text-[var(--lf-text-secondary)]">Component pending...</div> })));
const TeacherAnalytics = lazy(() => import('./pages/teacher/Analytics').catch(() => ({ default: () => <div className="p-8 text-center text-[var(--lf-text-secondary)]">Component pending...</div> })));
const TeacherMessages = lazy(() => import('./pages/teacher/Messages').catch(() => ({ default: () => <div className="p-8 text-center text-[var(--lf-text-secondary)]">Component pending...</div> })));

// Admin Pages
const AdminDashboard = lazy(() => import('./pages/admin/Dashboard').catch(() => ({ default: () => <div className="p-8 text-center text-[var(--lf-text-secondary)]">Component pending...</div> })));
const AdminUsers = lazy(() => import('./pages/admin/Users').catch(() => ({ default: () => <div className="p-8 text-center text-[var(--lf-text-secondary)]">Component pending...</div> })));
const AdminCourses = lazy(() => import('./pages/admin/Courses').catch(() => ({ default: () => <div className="p-8 text-center text-[var(--lf-text-secondary)]">Component pending...</div> })));
const AdminAnalytics = lazy(() => import('./pages/admin/Analytics').catch(() => ({ default: () => <div className="p-8 text-center text-[var(--lf-text-secondary)]">Component pending...</div> })));
const AdminReports = lazy(() => import('./pages/admin/Reports').catch(() => ({ default: () => <div className="p-8 text-center text-[var(--lf-text-secondary)]">Component pending...</div> })));
const AdminSystem = lazy(() => import('./pages/admin/System').catch(() => ({ default: () => <div className="p-8 text-center text-[var(--lf-text-secondary)]">Component pending...</div> })));
const AdminActivity = lazy(() => import('./pages/admin/Activity').catch(() => ({ default: () => <div className="p-8 text-center text-[var(--lf-text-secondary)]">Component pending...</div> })));

// Loading Fallback
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[50vh]">
    <div className="w-8 h-8 border-2 border-[var(--lf-primary)] border-t-transparent rounded-full animate-spin" />
  </div>
);

// Protected Route Wrapper
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    // Redirect to their respective dashboard if they try to access another role's page
    if (user.role === 'admin') return <Navigate to="/admin" replace />;
    if (user.role === 'teacher') return <Navigate to="/teacher" replace />;
    return <Navigate to="/" replace />;
  }

  return children;
};

export default function App() {
  const { user, isAuthenticated } = useAuth();

  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Auth Routes */}
        <Route path="/auth">
          <Route index element={<Navigate to="/auth/login" replace />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="forgot-password" element={<ForgotPassword />} />
          <Route path="verify-otp" element={<OTPVerification />} />
        </Route>

        {/* Protected App Routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          {/* Default Route based on role */}
          <Route index element={
            !isAuthenticated ? <Navigate to="/auth/login" replace /> :
            user?.role === 'admin' ? <Navigate to="/admin" replace /> :
            user?.role === 'teacher' ? <Navigate to="/teacher" replace /> :
            <StudentDashboard />
          } />

          {/* Shared Routes (All Roles) */}
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />

          {/* Student Routes */}
          <Route element={<ProtectedRoute allowedRoles={['student']}><Outlet /></ProtectedRoute>}>
            <Route path="explore" element={<Explore />} />
            <Route path="my-courses" element={<StudentDashboard />} /> {/* Alias to dashboard for now */}
            <Route path="courses/:id" element={<CourseDetail />} />
            <Route path="courses/:id/learn" element={<CourseLearning />} />
            <Route path="assignments" element={<Assignments />} />
            <Route path="quizzes" element={<Quizzes />} />
            <Route path="quizzes/:id/attempt" element={<QuizAttempt />} />
            <Route path="ai-tutor" element={<AITutor />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="certificates" element={<Certificates />} />
            <Route path="leaderboard" element={<Leaderboard />} />
            <Route path="messages" element={<Messages />} />
          </Route>

          {/* Teacher Routes */}
          <Route path="teacher" element={<ProtectedRoute allowedRoles={['teacher']}><Outlet /></ProtectedRoute>}>
            <Route index element={<TeacherDashboard />} />
            <Route path="courses" element={<TeacherMyCourses />} />
            <Route path="assignments" element={<TeacherAssignments />} />
            <Route path="quizzes" element={<TeacherQuizzes />} />
            <Route path="students" element={<TeacherStudents />} />
            <Route path="analytics" element={<TeacherAnalytics />} />
            <Route path="messages" element={<TeacherMessages />} />
          </Route>

          {/* Admin Routes */}
          <Route path="admin" element={<ProtectedRoute allowedRoles={['admin']}><Outlet /></ProtectedRoute>}>
            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="courses" element={<AdminCourses />} />
            <Route path="analytics" element={<AdminAnalytics />} />
            <Route path="reports" element={<AdminReports />} />
            <Route path="system" element={<AdminSystem />} />
            <Route path="activity" element={<AdminActivity />} />
          </Route>
        </Route>

        {/* Fallback */}
        <Route path="*" element={
          <div className="flex flex-col items-center justify-center min-h-screen bg-[var(--lf-bg)] text-[var(--lf-text)]">
            <h1 className="text-6xl font-bold text-[var(--lf-primary)] mb-4">404</h1>
            <p className="text-xl text-[var(--lf-text-secondary)] mb-8">Page not found</p>
            <Link to="/" className="bg-[var(--lf-primary)] hover:bg-[var(--lf-primary-hover)] text-white px-6 py-3 rounded-xl font-medium transition-colors">
              Go Home
            </Link>
          </div>
        } />
      </Routes>
    </Suspense>
  );
}
