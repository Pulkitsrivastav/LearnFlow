import { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);

const MOCK_USERS = {
  student: {
    id: 'u1',
    name: 'Pulkit Srivastava',
    email: 'pulkit@learnflow.com',
    role: 'student',
    avatar: null,
    bio: 'Passionate learner exploring AI and Web Development',
    joinedDate: '2024-09-15',
    streak: 12,
    xp: 4850,
    level: 14,
  },
  teacher: {
    id: 'u2',
    name: 'Dr. Sarah Chen',
    email: 'sarah.chen@learnflow.com',
    role: 'teacher',
    avatar: null,
    bio: 'Computer Science Professor | 15 years of teaching experience',
    joinedDate: '2023-01-10',
    streak: 0,
    xp: 0,
    level: 0,
  },
  admin: {
    id: 'u3',
    name: 'Admin User',
    email: 'admin@learnflow.com',
    role: 'admin',
    avatar: null,
    bio: 'Platform Administrator',
    joinedDate: '2023-01-01',
    streak: 0,
    xp: 0,
    level: 0,
  },
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback(async (email, password, role = 'student') => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(r => setTimeout(r, 800));
    setUser(MOCK_USERS[role] || MOCK_USERS.student);
    setIsLoading(false);
    return true;
  }, []);

  const register = useCallback(async (data) => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 800));
    const role = data.role || 'student';
    setUser({
      ...MOCK_USERS[role],
      name: data.name || MOCK_USERS[role].name,
      email: data.email || MOCK_USERS[role].email,
    });
    setIsLoading(false);
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const switchRole = useCallback((role) => {
    setUser(MOCK_USERS[role] || MOCK_USERS.student);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout, switchRole, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
