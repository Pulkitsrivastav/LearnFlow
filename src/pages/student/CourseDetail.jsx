import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { Star, Users, Clock, BookOpen, Play, FileText, HelpCircle, Award, ChevronDown, ChevronRight, CheckCircle, Lock, ArrowLeft, Heart } from 'lucide-react';
import { courses } from '../../data/courses';

export default function CourseDetail() {
  const { id } = useParams();
  const course = courses.find(c => c.id === id) || courses[0];
  const [activeTab, setActiveTab] = useState('overview');
  const [expandedModules, setExpandedModules] = useState([0]);

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'curriculum', label: 'Curriculum' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'discussion', label: 'Discussion' },
  ];

  const toggleModule = (idx) => {
    setExpandedModules(prev =>
      prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]
    );
  };

  const gradients = {
    Programming: 'from-indigo-600 to-purple-600',
    Design: 'from-emerald-600 to-teal-600',
    'Data Science': 'from-blue-600 to-cyan-600',
    Business: 'from-amber-600 to-orange-600',
    'AI/ML': 'from-violet-600 to-fuchsia-600',
    Cybersecurity: 'from-red-600 to-rose-600',
  };

  const gradient = gradients[course.category] || gradients.Programming;
  const totalLessons = course.curriculum?.reduce((sum, m) => sum + m.lessons.length, 0) || course.lessons;
  const completedLessons = course.curriculum?.reduce((sum, m) => sum + m.lessons.filter(l => l.completed).length, 0) || 0;

  return (
    <div className="max-w-7xl mx-auto animate-fade-in">
      {/* Back */}
      <Link to="/explore" className="inline-flex items-center gap-2 text-sm text-[var(--lf-text-secondary)] hover:text-[var(--lf-text)] mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to courses
      </Link>

      {/* Hero */}
      <div className={`bg-gradient-to-r ${gradient} rounded-2xl p-6 lg:p-8 mb-8 relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 flex flex-col lg:flex-row gap-6">
          <div className="flex-1">
            <span className="text-xs font-medium px-3 py-1 rounded-lg bg-white/20 text-white inline-block mb-4">
              {course.category} · {course.level}
            </span>
            <h1 className="text-2xl lg:text-3xl font-bold text-white mb-3">{course.title}</h1>
            <p className="text-white/80 text-sm mb-4 max-w-2xl">{course.description}</p>
            <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm">
              <span className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="text-white font-medium">{course.rating}</span>
                ({course.reviews} reviews)
              </span>
              <span className="flex items-center gap-1"><Users className="w-4 h-4" />{course.students.toLocaleString()} students</span>
              <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{course.duration}</span>
              <span className="flex items-center gap-1"><BookOpen className="w-4 h-4" />{totalLessons} lessons</span>
            </div>
            <div className="flex items-center gap-3 mt-4">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white font-semibold text-sm">
                {course.instructor.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <p className="text-white font-medium text-sm">{course.instructor.name}</p>
                <p className="text-white/60 text-xs">{course.instructor.title}</p>
              </div>
            </div>
          </div>

          {/* Enrollment Card */}
          <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-5 lg:w-80 flex-shrink-0">
            {course.enrolled ? (
              <>
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-[var(--lf-text-secondary)]">Your Progress</span>
                    <span className="font-semibold text-[var(--lf-primary)]">{course.progress}%</span>
                  </div>
                  <div className="h-2 bg-[var(--lf-border)] rounded-full overflow-hidden">
                    <div className="h-full bg-[var(--lf-primary)] rounded-full transition-all" style={{ width: `${course.progress}%` }} />
                  </div>
                  <p className="text-xs text-[var(--lf-text-tertiary)] mt-2">{completedLessons} of {totalLessons} lessons completed</p>
                </div>
                <Link
                  to={`/courses/${course.id}/learn`}
                  className="w-full flex items-center justify-center gap-2 bg-[var(--lf-primary)] hover:bg-[var(--lf-primary-hover)] text-white rounded-xl py-3 font-semibold text-sm transition-colors"
                >
                  <Play className="w-4 h-4" /> Continue Learning
                </Link>
              </>
            ) : (
              <>
                <p className="text-3xl font-bold text-[var(--lf-text)] mb-4">
                  {course.price === 0 ? 'Free' : `$${course.price}`}
                </p>
                <button className="w-full bg-[var(--lf-primary)] hover:bg-[var(--lf-primary-hover)] text-white rounded-xl py-3 font-semibold text-sm transition-colors mb-3">
                  Enroll Now
                </button>
                <button className="w-full flex items-center justify-center gap-2 border border-[var(--lf-border)] rounded-xl py-3 text-[var(--lf-text-secondary)] hover:text-[var(--lf-text)] hover:border-[var(--lf-primary)] text-sm transition-colors">
                  <Heart className="w-4 h-4" /> Add to Wishlist
                </button>
              </>
            )}
            <div className="mt-4 pt-4 border-t border-[var(--lf-border)] space-y-2.5">
              {[
                { icon: Clock, label: 'Duration', value: course.duration },
                { icon: BookOpen, label: 'Lessons', value: totalLessons },
                { icon: Award, label: 'Certificate', value: 'Yes' },
                { icon: Users, label: 'Level', value: course.level },
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-[var(--lf-text-secondary)]">
                    <item.icon className="w-4 h-4" />{item.label}
                  </span>
                  <span className="text-[var(--lf-text)] font-medium">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-[var(--lf-border)] mb-6">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-3 text-sm font-medium transition-colors relative ${
              activeTab === tab.id
                ? 'text-[var(--lf-primary)]'
                : 'text-[var(--lf-text-secondary)] hover:text-[var(--lf-text)]'
            }`}
          >
            {tab.label}
            {activeTab === tab.id && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--lf-primary)] rounded-full" />
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="max-w-3xl animate-fade-in">
          <h2 className="text-lg font-semibold text-[var(--lf-text)] mb-3">About this course</h2>
          <p className="text-sm text-[var(--lf-text-secondary)] leading-relaxed mb-6">{course.description}</p>
          <h3 className="text-base font-semibold text-[var(--lf-text)] mb-3">What you'll learn</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            {['Core fundamentals and best practices', 'Real-world project implementation', 'Advanced patterns and techniques', 'Industry-standard tools and workflows', 'Performance optimization', 'Testing and deployment strategies'].map((item, i) => (
              <div key={i} className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-[var(--lf-success)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--lf-text-secondary)]">{item}</span>
              </div>
            ))}
          </div>
          <h3 className="text-base font-semibold text-[var(--lf-text)] mb-3">Tags</h3>
          <div className="flex flex-wrap gap-2">
            {course.tags.map(tag => (
              <span key={tag} className="text-xs px-3 py-1.5 rounded-lg bg-[var(--lf-hover)] text-[var(--lf-text-secondary)]">{tag}</span>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'curriculum' && (
        <div className="max-w-3xl animate-fade-in space-y-3">
          {course.curriculum?.map((module, idx) => (
            <div key={idx} className="border border-[var(--lf-border)] rounded-xl overflow-hidden">
              <button
                onClick={() => toggleModule(idx)}
                className="w-full flex items-center justify-between p-4 hover:bg-[var(--lf-hover)] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <ChevronDown className={`w-4 h-4 text-[var(--lf-text-tertiary)] transition-transform ${expandedModules.includes(idx) ? 'rotate-0' : '-rotate-90'}`} />
                  <span className="font-medium text-[var(--lf-text)] text-sm">{module.title}</span>
                </div>
                <span className="text-xs text-[var(--lf-text-tertiary)]">{module.lessons.length} lessons</span>
              </button>
              {expandedModules.includes(idx) && (
                <div className="border-t border-[var(--lf-border)]">
                  {module.lessons.map((lesson, li) => (
                    <div key={li} className="flex items-center gap-3 px-4 py-3 hover:bg-[var(--lf-hover)] transition-colors border-b border-[var(--lf-border)] last:border-b-0">
                      {lesson.completed ? (
                        <CheckCircle className="w-4 h-4 text-[var(--lf-success)] flex-shrink-0" />
                      ) : course.enrolled ? (
                        <Play className="w-4 h-4 text-[var(--lf-text-tertiary)] flex-shrink-0" />
                      ) : (
                        <Lock className="w-4 h-4 text-[var(--lf-text-tertiary)] flex-shrink-0" />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm ${lesson.completed ? 'text-[var(--lf-text-secondary)]' : 'text-[var(--lf-text)]'}`}>{lesson.title}</p>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-[var(--lf-text-tertiary)]">
                        {lesson.type === 'video' && <Play className="w-3 h-3" />}
                        {lesson.type === 'reading' && <FileText className="w-3 h-3" />}
                        {lesson.type === 'quiz' && <HelpCircle className="w-3 h-3" />}
                        {lesson.duration}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {activeTab === 'reviews' && (
        <div className="max-w-3xl animate-fade-in">
          <div className="bg-[var(--lf-card)] border border-[var(--lf-border)] rounded-2xl p-6 mb-6">
            <div className="flex items-center gap-6">
              <div className="text-center">
                <p className="text-4xl font-bold text-[var(--lf-text)]">{course.rating}</p>
                <div className="flex gap-0.5 my-1">
                  {[1, 2, 3, 4, 5].map(s => (
                    <Star key={s} className={`w-4 h-4 ${s <= Math.round(course.rating) ? 'fill-[var(--lf-warning)] text-[var(--lf-warning)]' : 'text-[var(--lf-border)]'}`} />
                  ))}
                </div>
                <p className="text-xs text-[var(--lf-text-tertiary)]">{course.reviews} reviews</p>
              </div>
              <div className="flex-1 space-y-2">
                {[5, 4, 3, 2, 1].map(stars => {
                  const pct = stars === 5 ? 60 : stars === 4 ? 25 : stars === 3 ? 10 : stars === 2 ? 3 : 2;
                  return (
                    <div key={stars} className="flex items-center gap-2">
                      <span className="text-xs text-[var(--lf-text-secondary)] w-3">{stars}</span>
                      <Star className="w-3 h-3 fill-[var(--lf-warning)] text-[var(--lf-warning)]" />
                      <div className="flex-1 h-1.5 bg-[var(--lf-border)] rounded-full overflow-hidden">
                        <div className="h-full bg-[var(--lf-warning)] rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-xs text-[var(--lf-text-tertiary)] w-8">{pct}%</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          {/* Sample reviews */}
          {[
            { name: 'Alex Rivera', rating: 5, text: 'Excellent course! The instructor explains complex topics in a very approachable way. Highly recommended for anyone looking to level up their skills.', time: '2 weeks ago' },
            { name: 'Mira Patel', rating: 4, text: 'Great content and well-structured curriculum. Would have loved more hands-on exercises, but overall a fantastic learning experience.', time: '1 month ago' },
            { name: 'James Chen', rating: 5, text: 'This course transformed my understanding of the subject. The projects are practical and the pace is perfect.', time: '2 months ago' },
          ].map((review, i) => (
            <div key={i} className="border-b border-[var(--lf-border)] py-4 last:border-b-0">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-full bg-[var(--lf-primary-subtle)] flex items-center justify-center text-xs font-semibold text-[var(--lf-primary)]">
                  {review.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="text-sm font-medium text-[var(--lf-text)]">{review.name}</p>
                  <div className="flex items-center gap-2">
                    <div className="flex">{[1,2,3,4,5].map(s => <Star key={s} className={`w-3 h-3 ${s <= review.rating ? 'fill-[var(--lf-warning)] text-[var(--lf-warning)]' : 'text-[var(--lf-border)]'}`} />)}</div>
                    <span className="text-xs text-[var(--lf-text-tertiary)]">{review.time}</span>
                  </div>
                </div>
              </div>
              <p className="text-sm text-[var(--lf-text-secondary)] leading-relaxed">{review.text}</p>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'discussion' && (
        <div className="max-w-3xl animate-fade-in text-center py-16">
          <BookOpen className="w-12 h-12 text-[var(--lf-text-tertiary)] mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-[var(--lf-text)]">Join the discussion</h3>
          <p className="text-sm text-[var(--lf-text-secondary)] mt-1">Enroll in this course to participate in discussions</p>
        </div>
      )}
    </div>
  );
}
