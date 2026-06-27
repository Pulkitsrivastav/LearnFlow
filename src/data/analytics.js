export const weeklyActivity = [
  { day: 'Mon', hours: 2.5 },
  { day: 'Tue', hours: 3.2 },
  { day: 'Wed', hours: 1.8 },
  { day: 'Thu', hours: 4.1 },
  { day: 'Fri', hours: 2.9 },
  { day: 'Sat', hours: 5.3 },
  { day: 'Sun', hours: 3.7 },
];

export const monthlyProgress = [
  { date: 'Jun 1', hours: 2.1, lessons: 3 },
  { date: 'Jun 2', hours: 1.5, lessons: 2 },
  { date: 'Jun 3', hours: 3.0, lessons: 4 },
  { date: 'Jun 4', hours: 0.5, lessons: 1 },
  { date: 'Jun 5', hours: 2.8, lessons: 3 },
  { date: 'Jun 6', hours: 4.2, lessons: 5 },
  { date: 'Jun 7', hours: 1.2, lessons: 2 },
  { date: 'Jun 8', hours: 3.5, lessons: 4 },
  { date: 'Jun 9', hours: 2.0, lessons: 3 },
  { date: 'Jun 10', hours: 0, lessons: 0 },
  { date: 'Jun 11', hours: 1.8, lessons: 2 },
  { date: 'Jun 12', hours: 3.3, lessons: 4 },
  { date: 'Jun 13', hours: 4.0, lessons: 5 },
  { date: 'Jun 14', hours: 2.7, lessons: 3 },
  { date: 'Jun 15', hours: 1.0, lessons: 1 },
  { date: 'Jun 16', hours: 3.8, lessons: 4 },
  { date: 'Jun 17', hours: 2.4, lessons: 3 },
  { date: 'Jun 18', hours: 0.8, lessons: 1 },
  { date: 'Jun 19', hours: 3.1, lessons: 4 },
  { date: 'Jun 20', hours: 5.0, lessons: 6 },
  { date: 'Jun 21', hours: 2.2, lessons: 3 },
  { date: 'Jun 22', hours: 1.6, lessons: 2 },
  { date: 'Jun 23', hours: 4.5, lessons: 5 },
  { date: 'Jun 24', hours: 3.0, lessons: 4 },
  { date: 'Jun 25', hours: 2.9, lessons: 3 },
  { date: 'Jun 26', hours: 1.4, lessons: 2 },
  { date: 'Jun 27', hours: 3.6, lessons: 4 },
  { date: 'Jun 28', hours: 2.3, lessons: 3 },
  { date: 'Jun 29', hours: 4.1, lessons: 5 },
  { date: 'Jun 30', hours: 3.4, lessons: 4 },
];

export const courseProgress = [
  { course: 'React & Next.js', progress: 68, color: '#8b5cf6' },
  { course: 'Python for Data Science', progress: 42, color: '#3b82f6' },
  { course: 'Deep Learning', progress: 15, color: '#f59e0b' },
  { course: 'Cloud Architecture', progress: 88, color: '#10b981' },
  { course: 'Prompt Engineering', progress: 25, color: '#ec4899' },
  { course: 'Ethical Hacking', progress: 100, color: '#6366f1' },
];

export const categoryDistribution = [
  { name: 'Programming', value: 35, color: '#8b5cf6' },
  { name: 'AI/ML', value: 25, color: '#3b82f6' },
  { name: 'Data Science', value: 15, color: '#10b981' },
  { name: 'Cybersecurity', value: 12, color: '#f59e0b' },
  { name: 'Design', value: 8, color: '#ec4899' },
  { name: 'Business', value: 5, color: '#6366f1' },
];

// Generate 364 heatmap entries (52 weeks * 7 days)
const generateHeatmapData = () => {
  const data = [];
  const startDate = new Date('2025-07-01');
  for (let i = 0; i < 364; i++) {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + i);
    const dayOfWeek = date.getDay();
    // Weekdays tend to have more activity
    let maxCount = dayOfWeek === 0 || dayOfWeek === 6 ? 3 : 5;
    // Some random variation
    const rand = Math.random();
    let count;
    if (rand < 0.15) count = 0;
    else if (rand < 0.35) count = 1;
    else if (rand < 0.55) count = 2;
    else if (rand < 0.75) count = 3;
    else if (rand < 0.9) count = 4;
    else count = 5;
    count = Math.min(count, maxCount);
    data.push({
      date: date.toISOString().split('T')[0],
      count,
    });
  }
  return data;
};

export const heatmapData = generateHeatmapData();

export const performanceStats = {
  totalHours: 247,
  coursesCompleted: 8,
  assignmentsCompleted: 34,
  quizzesCompleted: 22,
  avgScore: 87,
  currentStreak: 12,
  certificates: 5,
};
