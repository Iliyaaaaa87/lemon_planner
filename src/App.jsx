import React, { useState, useEffect, useMemo } from 'react';
import {
  LayoutDashboard,
  Calendar,
  CheckSquare,
  BookOpen,
  Flame,
  Target,
  BarChart3,
  Settings,
  Menu,
  X,
  Plus,
  Trash2,
  Check,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Sun,
  Moon,
  User,
  Bell,
  Cloud,
  ChevronRight,
  ChevronLeft,
  Clock,
  Send
} from 'lucide-react';

const EXTRA_CSS = `
:root {
  --bg: #f6f8f3;
  --surface: #ffffff;
  --surface-2: #eef3e6;
  --text: #1c2418;
  --muted: #64705e;
  --accent: #a6d93b;
  --accent-dark: #7db01a;
  --border: #e1e8d8;
  --danger: #e5484d;
  --radius: 16px;
}
[data-theme="dark"] {
  --bg: #11160f;
  --surface: #1a2117;
  --surface-2: #242e20;
  --text: #eff5e9;
  --muted: #98a88f;
  --accent: #b9e45a;
  --accent-dark: #96c435;
  --border: #2c3827;
  --danger: #ff6369;
}
* { box-sizing: border-box; margin: 0; padding: 0; font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Tahoma, sans-serif; }
body { background: var(--bg); color: var(--text); direction: rtl; overflow-x: hidden; }
.lemon-app { min-height: 100vh; display: flex; flex-direction: column; padding-bottom: 76px; }
.topbar {
  position: sticky; top: 0; z-index: 40;
  display: flex; align-items: center; justify-content: space-between;
  padding: 12px 16px; background: var(--surface); border-bottom: 1px solid var(--border);
}
.topbar-right { display: flex; align-items: center; gap: 10px; }
.brand { font-weight: 800; font-size: 18px; display: flex; align-items: center; gap: 6px; }
.brand-dot { width: 12px; height: 12px; border-radius: 50%; background: var(--accent); display: inline-block; }
.icon-btn {
  background: var(--surface-2); color: var(--text); border: none;
  width: 38px; height: 38px; border-radius: 12px;
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
}
.icon-btn:active { transform: scale(0.95); }
.mini-pomo {
  display: inline-flex; align-items: center; gap: 6px;
  background: var(--accent); color: #16200d; font-weight: 700; font-size: 12px;
  padding: 6px 10px; border-radius: 999px; cursor: pointer; border: none;
}
.drawer-backdrop {
  position: fixed; inset: 0; background: rgba(0,0,0,0.45); z-index: 60;
}
.drawer {
  position: fixed; top: 0; right: 0; bottom: 0; width: 270px; max-width: 82vw;
  background: var(--surface); z-index: 70; padding: 18px 14px;
  display: flex; flex-direction: column; gap: 6px;
  box-shadow: -8px 0 24px rgba(0,0,0,0.2);
}
.drawer-header {
  display: flex; align-items: center; justify-content: space-between;
  padding-bottom: 12px; margin-bottom: 8px; border-bottom: 1px solid var(--border);
}
.nav-item {
  display: flex; align-items: center; gap: 12px; width: 100%;
  padding: 12px 14px; border-radius: 12px; border: none; background: transparent;
  color: var(--text); font-size: 14px; font-weight: 600; cursor: pointer; text-align: right;
}
.nav-item.active { background: var(--accent); color: #16200d; }
.main-content { padding: 16px; max-width: 820px; width: 100%; margin: 0 auto; display: flex; flex-direction: column; gap: 14px; }
.card {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: var(--radius); padding: 16px;
}
.card-title { font-size: 16px; font-weight: 700; margin-bottom: 12px; display: flex; align-items: center; justify-content: space-between; }
.stats-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
.stat-box { background: var(--surface-2); border-radius: 14px; padding: 14px; }
.stat-val { font-size: 22px; font-weight: 800; margin-top: 4px; }
.stat-lbl { font-size: 12px; color: var(--muted); }
.input-row { display: flex; gap: 8px; margin-bottom: 12px; }
.input {
  flex: 1; padding: 10px 12px; border-radius: 12px; border: 1px solid var(--border);
  background: var(--bg); color: var(--text); font-size: 14px; outline: none;
}
.btn {
  padding: 10px 14px; border-radius: 12px; border: none; font-weight: 700;
  font-size: 13px; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 6px;
}
.btn-primary { background: var(--accent); color: #16200d; }
.btn-secondary { background: var(--surface-2); color: var(--text); }
.btn-danger { background: rgba(229,72,77,0.14); color: var(--danger); }
.list { display: flex; flex-direction: column; gap: 8px; }
.list-item {
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 12px; border-radius: 12px; background: var(--bg); border: 1px solid var(--border);
}
.list-item.done .item-text { text-decoration: line-through; color: var(--muted); }
.check-btn {
  width: 24px; height: 24px; border-radius: 8px; border: 2px solid var(--accent-dark);
  background: transparent; display: inline-flex; align-items: center; justify-content: center;
  cursor: pointer; flex-shrink: 0; color: #16200d;
}
.check-btn.checked { background: var(--accent); border-color: var(--accent); }
.badge { font-size: 11px; padding: 3px 8px; border-radius: 999px; font-weight: 700; background: var(--surface-2); color: var(--muted); }
.badge.high { background: rgba(229,72,77,0.15); color: var(--danger); }
.badge.med { background: rgba(245,158,11,0.18); color: #d97706; }
.badge.low { background: rgba(166,217,59,0.22); color: var(--accent-dark); }
.pomo-display { font-size: 52px; font-weight: 800; text-align: center; margin: 16px 0; letter-spacing: 2px; font-variant-numeric: tabular-nums; }
.pomo-controls { display: flex; justify-content: center; gap: 10px; }
.progress-bar { width: 100%; height: 10px; background: var(--surface-2); border-radius: 999px; overflow: hidden; margin: 8px 0; }
.progress-fill { height: 100%; background: var(--accent); border-radius: 999px; transition: width 0.25s ease; }
.cal-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; margin-top: 10px; }
.cal-day {
  aspect-ratio: 1; border-radius: 10px; border: 1px solid var(--border); background: var(--bg);
  color: var(--text); font-weight: 600; font-size: 13px; cursor: pointer;
  display: flex; flex-direction: column; align-items: center; justify-content: center; position: relative;
}
.cal-day.selected { background: var(--accent); color: #16200d; border-color: var(--accent); }
.cal-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--accent-dark); margin-top: 2px; }
.bottom-nav {
  position: fixed; bottom: 0; left: 0; right: 0; z-index: 40;
  background: var(--surface); border-top: 1px solid var(--border);
  display: grid; grid-template-columns: repeat(5, 1fr); padding: 6px 4px;
}
.bottom-btn {
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px;
  border: none; background: transparent; color: var(--muted); font-size: 11px; font-weight: 600;
  padding: 6px 2px; cursor: pointer; border-radius: 10px;
}
.bottom-btn.active { color: var(--accent-dark); }
.fab-ai {
  position: fixed; bottom: 82px; left: 16px; z-index: 45;
  width: 50px; height: 50px; border-radius: 50%; border: none;
  background: var(--accent); color: #16200d; box-shadow: 0 6px 18px rgba(0,0,0,0.22);
  display: flex; align-items: center; justify-content: center; cursor: pointer;
}
.modal-backdrop {
  position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 80;
  display: flex; align-items: flex-end; justify-content: center; padding: 12px;
}
.modal-box {
  width: 100%; max-width: 500px; background: var(--surface); border-radius: 20px;
  padding: 16px; max-height: 75vh; display: flex; flex-direction: column; gap: 10px;
}
.chat-log { flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 8px; max-height: 300px; }
.chat-msg { padding: 10px 12px; border-radius: 12px; font-size: 13px; line-height: 1.6; }
.chat-msg.ai { background: var(--surface-2); align-self: flex-start; }
.chat-msg.user { background: var(--accent); color: #16200d; align-self: flex-end; }
.chips { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 10px; }
.chip { padding: 6px 12px; border-radius: 999px; border: 1px solid var(--border); background: var(--bg); color: var(--text); font-size: 12px; cursor: pointer; }
.chip.active { background: var(--accent); color: #16200d; border-color: var(--accent); font-weight: 700; }
`;

const NAV_ITEMS = [
  { id: 'overview', label: 'نمای کلی', icon: LayoutDashboard },
  { id: 'calendar', label: 'تقویم', icon: Calendar },
  { id: 'tasks', label: 'وظایف', icon: CheckSquare },
  { id: 'study', label: 'برنامه مطالعه', icon: BookOpen },
  { id: 'habits', label: 'عادت‌ها', icon: Flame },
  { id: 'goals', label: 'اهداف', icon: Target },
  { id: 'reports', label: 'گزارش‌ها', icon: BarChart3 },
  { id: 'settings', label: 'تنظیمات', icon: Settings },
];

const INITIAL_DATA = {
  tasks: [
    { id: 1, title: 'مرور جزوه و خلاصه‌نویسی فصل ۱', priority: 'high', done: false },
    { id: 2, title: 'تمرین کدنویسی ۳۰ دقیقه', priority: 'med', done: true },
    { id: 3, title: 'مرتب کردن میز مطالعه', priority: 'low', done: false },
  ],
  habits: [
    { id: 1, title: 'نوشیدن ۸ لیوان آب', streak: 5, doneToday: true },
    { id: 2, title: '۲۰ دقیقه مطالعه آزاد', streak: 3, doneToday: false },
    { id: 3, title: 'پیاده‌روی روزانه', streak: 7, doneToday: false },
  ],
  goals: [
    { id: 1, title: 'تکمیل پروژه اپلیکیشن Lemon', progress: 85, deadline: 'پایان ماه' },
    { id: 2, title: 'یادگیری کامل React و CSS', progress: 55, deadline: 'فصل آینده' },
  ],
  events: [
    { id: 1, day: 15, title: 'تحویل تمرین پروژه', time: '18:00' },
    { id: 2, day: 20, title: 'آزمون میان‌ترم', time: '10:00' },
  ],
  studySessions: [
    { id: 1, subject: 'طراحی وب (HTML/CSS)', minutes: 50 },
    { id: 2, subject: 'جاوااسکریپت و ری‌اکت', minutes: 45 },
  ],
};

function loadState(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => loadState('lemon_dark', false));

  // Core data states
  const [tasks, setTasks] = useState(() => loadState('lemon_tasks', INITIAL_DATA.tasks));
  const [habits, setHabits] = useState(() => loadState('lemon_habits', INITIAL_DATA.habits));
  const [goals, setGoals] = useState(() => loadState('lemon_goals', INITIAL_DATA.goals));
  const [events, setEvents] = useState(() => loadState('lemon_events', INITIAL_DATA.events));
  const [studySessions, setStudySessions] = useState(() => loadState('lemon_study', INITIAL_DATA.studySessions));

  // Inputs
  const [newTask, setNewTask] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState('med');
  const [taskFilter, setTaskFilter] = useState('all');

  const [newHabit, setNewHabit] = useState('');
  const [newGoal, setNewGoal] = useState('');
  const [newGoalDeadline, setNewGoalDeadline] = useState('');

  const [selectedDay, setSelectedDay] = useState(new Date().getDate());
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventTime, setNewEventTime] = useState('10:00');

  const [newSubject, setNewSubject] = useState('');

  // Pomodoro state
  const [pomoMode, setPomoMode] = useState('focus'); // focus | break
  const [pomoSeconds, setPomoSeconds] = useState(25 * 60);
  const [pomoRunning, setPomoRunning] = useState(false);

  // Settings / Auth / Sync
  const [userName, setUserName] = useState(() => loadState('lemon_user', 'کاربر لیمون'));
  const [cloudSync, setCloudSync] = useState(() => loadState('lemon_sync', true));
  const [remindersOn, setRemindersOn] = useState(() => loadState('lemon_rem', true));

  // AI Assistant Modal
  const [aiOpen, setAiOpen] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [aiMessages, setAiMessages] = useState([
    { role: 'ai', text: 'سلام! من دستیار هوشمند لیمون هستم. بگو چه برنامه‌ای می‌خواهی تا برایت بچینم یا وضعیت کارهایت را تحلیل کنم.' }
  ]);

  // Inject CSS once
  useEffect(() => {
    let styleEl = document.getElementById('lemon-extra-css');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'lemon-extra-css';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = EXTRA_CSS;
  }, []);

  // Theme & persistence
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    localStorage.setItem('lemon_dark', JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => { localStorage.setItem('lemon_tasks', JSON.stringify(tasks)); }, [tasks]);
  useEffect(() => { localStorage.setItem('lemon_habits', JSON.stringify(habits)); }, [habits]);
  useEffect(() => { localStorage.setItem('lemon_goals', JSON.stringify(goals)); }, [goals]);
  useEffect(() => { localStorage.setItem('lemon_events', JSON.stringify(events)); }, [events]);
  useEffect(() => { localStorage.setItem('lemon_study', JSON.stringify(studySessions)); }, [studySessions]);
  useEffect(() => { localStorage.setItem('lemon_user', JSON.stringify(userName)); }, [userName]);
  useEffect(() => { localStorage.setItem('lemon_sync', JSON.stringify(cloudSync)); }, [cloudSync]);
  useEffect(() => { localStorage.setItem('lemon_rem', JSON.stringify(remindersOn)); }, [remindersOn]);

  // Pomodoro timer effect
  useEffect(() => {
    if (!pomoRunning) return;
    const timer = setInterval(() => {
      setPomoSeconds((prev) => {
        if (prev <= 1) {
          setPomoRunning(false);
          if (pomoMode === 'focus') {
            setStudySessions((s) => [{ id: Date.now(), subject: 'جلسه پومودورو', minutes: 25 }, ...s]);
            setPomoMode('break');
            return 5 * 60;
          } else {
            setPomoMode('focus');
            return 25 * 60;
          }
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [pomoRunning, pomoMode]);

  const formatTime = (sec) => {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  const navigateTo = (tabId) => {
    setActiveTab(tabId);
    setDrawerOpen(false);
  };

  // Stats
  const stats = useMemo(() => {
    const doneTasks = tasks.filter((t) => t.done).length;
    const doneHabits = habits.filter((h) => h.doneToday).length;
    const totalStudy = studySessions.reduce((acc, s) => acc + s.minutes, 0);
    const avgGoal = goals.length ? Math.round(goals.reduce((a, g) => a + g.progress, 0) / goals.length) : 0;
    return { doneTasks, totalTasks: tasks.length, doneHabits, totalHabits: habits.length, totalStudy, avgGoal };
  }, [tasks, habits, studySessions, goals]);

  // Handlers
  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks([{ id: Date.now(), title: newTask.trim(), priority: newTaskPriority, done: false }, ...tasks]);
    setNewTask('');
  };

  const addHabit = () => {
    if (!newHabit.trim()) return;
    setHabits([{ id: Date.now(), title: newHabit.trim(), streak: 0, doneToday: false }, ...habits]);
    setNewHabit('');
  };

  const toggleHabit = (id) => {
    setHabits(habits.map((h) => {
      if (h.id !== id) return h;
      const nextDone = !h.doneToday;
      return { ...h, doneToday: nextDone, streak: nextDone ? h.streak + 1 : Math.max(0, h.streak - 1) };
    }));
  };

  const addGoal = () => {
    if (!newGoal.trim()) return;
    setGoals([{ id: Date.now(), title: newGoal.trim(), progress: 0, deadline: newGoalDeadline.trim() || 'بدون مهلت' }, ...goals]);
    setNewGoal('');
    setNewGoalDeadline('');
  };

  const addEvent = () => {
    if (!newEventTitle.trim()) return;
    setEvents([...events, { id: Date.now(), day: selectedDay, title: newEventTitle.trim(), time: newEventTime }]);
    setNewEventTitle('');
  };

  const addStudySession = () => {
    if (!newSubject.trim()) return;
    setStudySessions([{ id: Date.now(), subject: newSubject.trim(), minutes: 30 }, ...studySessions]);
    setNewSubject('');
  };

  const handleAiSend = () => {
    if (!aiInput.trim()) return;
    const q = aiInput.trim();
    const pending = tasks.filter((t) => !t.done);
    let reply = '';
    if (q.includes('برنامه') || q.includes('امروز')) {
      reply = pending.length
        ? `پیشنهاد امروز: اول با «${pending[0].title}» شروع کن و یک پومودورو ۲۵ دقیقه‌ای بذار. تا الان ${stats.doneTasks} از ${stats.totalTasks} کار رو انجام دادی.`
        : 'همه کارهای امروزت انجام شده! می‌تونی یک هدف جدید اضافه کنی یا ۲۵ دقیقه مطالعه آزاد داشته باشی.';
    } else if (q.includes('مطالعه') || q.includes('درس')) {
      reply = `تا الان ${stats.totalStudy} دقیقه مطالعه ثبت کردی. بهترین روش اینه که ۲ پومودورو ۲۵ دقیقه‌ای با ۵ دقیقه استراحت اجرا کنی.`;
    } else {
      reply = `بر اساس داده‌های فعلی تو: ${pending.length} وظیفه باقی‌مانده، ${stats.doneHabits} عادت انجام‌شده امروز و میانگین پیشرفت اهداف ${stats.avgGoal}٪ است. روی مهم‌ترین کار تمرکز کن!`;
    }
    setAiMessages([...aiMessages, { role: 'user', text: q }, { role: 'ai', text: reply }]);
    setAiInput('');
  };

  const filteredTasks = tasks.filter((t) => {
    if (taskFilter === 'active') return !t.done;
    if (taskFilter === 'done') return t.done;
    return true;
  });

  const currentNav = NAV_ITEMS.find((n) => n.id === activeTab) || NAV_ITEMS[0];

  return (
    <div className="lemon-app">
      {/* Top Bar */}
      <header className="topbar">
        <div className="topbar-right">
          <button className="icon-btn" onClick={() => setDrawerOpen(true)} aria-label="منو">
            <Menu size={20} />
          </button>
          <div className="brand">
            <span className="brand-dot" />
            <span>{currentNav.label}</span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {pomoRunning && (
            <button className="mini-pomo" onClick={() => navigateTo('study')}>
              <Clock size={14} />
              <span>{formatTime(pomoSeconds)}</span>
            </button>
          )}
          <button className="icon-btn" onClick={() => setDarkMode(!darkMode)} aria-label="تم">
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </header>

      {/* Side Drawer */}
      {drawerOpen && (
        <>
          <div className="drawer-backdrop" onClick={() => setDrawerOpen(false)} />
          <aside className="drawer">
            <div className="drawer-header">
              <div className="brand">
                <span className="brand-dot" />
                <span>Lemon Planner</span>
              </div>
              <button className="icon-btn" onClick={() => setDrawerOpen(false)}>
                <X size={18} />
              </button>
            </div>
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                  onClick={() => navigateTo(item.id)}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </aside>
        </>
      )}

      {/* Main Content */}
      <main className="main-content">
        {/* 1. OVERVIEW */}
        {activeTab === 'overview' && (
          <>
            <div className="card">
              <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 4 }}>سلام {userName} 👋</div>
              <div style={{ fontSize: 13, color: 'var(--muted)' }}>
                خلاصه وضعیت امروزت آماده است. برای شروع یکی از بخش‌ها را انتخاب کن.
              </div>
            </div>

            <div className="stats-grid">
              <div className="stat-box" onClick={() => navigateTo('tasks')} style={{ cursor: 'pointer' }}>
                <div className="stat-lbl">وظایف انجام‌شده</div>
                <div className="stat-val">{stats.doneTasks} / {stats.totalTasks}</div>
              </div>
              <div className="stat-box" onClick={() => navigateTo('habits')} style={{ cursor: 'pointer' }}>
                <div className="stat-lbl">عادت‌های امروز</div>
                <div className="stat-val">{stats.doneHabits} / {stats.totalHabits}</div>
              </div>
              <div className="stat-box" onClick={() => navigateTo('study')} style={{ cursor: 'pointer' }}>
                <div className="stat-lbl">مجموع مطالعه</div>
                <div className="stat-val">{stats.totalStudy} دقیقه</div>
              </div>
              <div className="stat-box" onClick={() => navigateTo('goals')} style={{ cursor: 'pointer' }}>
                <div className="stat-lbl">پیشرفت اهداف</div>
                <div className="stat-val">{stats.avgGoal}%</div>
              </div>
            </div>

            <div className="card">
              <div className="card-title">
                <span>وظایف باقی‌مانده</span>
                <button className="btn btn-secondary" onClick={() => navigateTo('tasks')}>مشاهده همه</button>
              </div>
              <div className="list">
                {tasks.filter((t) => !t.done).slice(0, 3).map((t) => (
                  <div key={t.id} className="list-item">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <button
                        className="check-btn"
                        onClick={() => setTasks(tasks.map((x) => x.id === t.id ? { ...x, done: !x.done } : x))}
                      />
                      <span className="item-text">{t.title}</span>
                    </div>
                    <span className={`badge ${t.priority}`}>
                      {t.priority === 'high' ? 'بالا' : t.priority === 'med' ? 'متوسط' : 'پایین'}
                    </span>
                  </div>
                ))}
                {tasks.filter((t) => !t.done).length === 0 && (
                  <div style={{ color: 'var(--muted)', fontSize: 13 }}>همه کارها انجام شده! 🎉</div>
                )}
              </div>
            </div>
          </>
        )}

        {/* 2. CALENDAR */}
        {activeTab === 'calendar' && (
          <>
            <div className="card">
              <div className="card-title">
                <span>تقویم ماه جاری</span>
                <span className="badge">روز انتخابی: {selectedDay}</span>
              </div>
              <div className="cal-grid">
                {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => {
                  const hasEvent = events.some((e) => e.day === day);
                  return (
                    <button
                      key={day}
                      className={`cal-day ${selectedDay === day ? 'selected' : ''}`}
                      onClick={() => setSelectedDay(day)}
                    >
                      <span>{day}</span>
                      {hasEvent && <span className="cal-dot" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="card">
              <div className="card-title">رویدادهای روز {selectedDay}</div>
              <div className="input-row">
                <input
                  className="input"
                  placeholder="عنوان رویداد..."
                  value={newEventTitle}
                  onChange={(e) => setNewEventTitle(e.target.value)}
                />
                <input
                  className="input"
                  type="time"
                  style={{ maxWidth: 105 }}
                  value={newEventTime}
                  onChange={(e) => setNewEventTime(e.target.value)}
                />
                <button className="btn btn-primary" onClick={addEvent}><Plus size={18} /></button>
              </div>
              <div className="list">
                {events.filter((e) => e.day === selectedDay).map((ev) => (
                  <div key={ev.id} className="list-item">
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14 }}>{ev.title}</div>
                      <div style={{ fontSize: 12, color: 'var(--muted)' }}>ساعت {ev.time}</div>
                    </div>
                    <button className="icon-btn" onClick={() => setEvents(events.filter((x) => x.id !== ev.id))}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
                {events.filter((e) => e.day === selectedDay).length === 0 && (
                  <div style={{ color: 'var(--muted)', fontSize: 13 }}>رویدادی برای این روز ثبت نشده است.</div>
                )}
              </div>
            </div>
          </>
        )}

        {/* 3. TASKS */}
        {activeTab === 'tasks' && (
          <div className="card">
            <div className="card-title">مدیریت وظایف</div>
            <div className="input-row">
              <input
                className="input"
                placeholder="کار جدید بنویس..."
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addTask()}
              />
              <select
                className="input"
                style={{ maxWidth: 95 }}
                value={newTaskPriority}
                onChange={(e) => setNewTaskPriority(e.target.value)}
              >
                <option value="high">بالا</option>
                <option value="med">متوسط</option>
                <option value="low">پایین</option>
              </select>
              <button className="btn btn-primary" onClick={addTask}><Plus size={18} /></button>
            </div>

            <div className="chips">
              <button className={`chip ${taskFilter === 'all' ? 'active' : ''}`} onClick={() => setTaskFilter('all')}>همه</button>
              <button className={`chip ${taskFilter === 'active' ? 'active' : ''}`} onClick={() => setTaskFilter('active')}>انجام‌نشده</button>
              <button className={`chip ${taskFilter === 'done' ? 'active' : ''}`} onClick={() => setTaskFilter('done')}>انجام‌شده</button>
            </div>

            <div className="list">
              {filteredTasks.map((t) => (
                <div key={t.id} className={`list-item ${t.done ? 'done' : ''}`}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <button
                      className={`check-btn ${t.done ? 'checked' : ''}`}
                      onClick={() => setTasks(tasks.map((x) => x.id === t.id ? { ...x, done: !x.done } : x))}
                    >
                      {t.done && <Check size={14} />}
                    </button>
                    <span className="item-text">{t.title}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span className={`badge ${t.priority}`}>
                      {t.priority === 'high' ? 'بالا' : t.priority === 'med' ? 'متوسط' : 'پایین'}
                    </span>
                    <button className="icon-btn" onClick={() => setTasks(tasks.filter((x) => x.id !== t.id))}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. STUDY PLANNER & POMODORO */}
        {activeTab === 'study' && (
          <>
            <div className="card">
              <div className="card-title">
                <span>تایمر پومودورو</span>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button
                    className={`chip ${pomoMode === 'focus' ? 'active' : ''}`}
                    onClick={() => { setPomoRunning(false); setPomoMode('focus'); setPomoSeconds(25 * 60); }}
                  >تمرکز ۲۵m</button>
                  <button
                    className={`chip ${pomoMode === 'break' ? 'active' : ''}`}
                    onClick={() => { setPomoRunning(false); setPomoMode('break'); setPomoSeconds(5 * 60); }}
                  >استراحت ۵m</button>
                </div>
              </div>
              <div className="pomo-display">{formatTime(pomoSeconds)}</div>
              <div className="pomo-controls">
                <button className="btn btn-primary" onClick={() => setPomoRunning(!pomoRunning)}>
                  {pomoRunning ? <><Pause size={16} /> توقف</> : <><Play size={16} /> شروع</>}
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => { setPomoRunning(false); setPomoSeconds(pomoMode === 'focus' ? 25 * 60 : 5 * 60); }}
                >
                  <RotateCcw size={16} /> ریست
                </button>
              </div>
            </div>

            <div className="card">
              <div className="card-title">جلسات مطالعه ثبت‌شده</div>
              <div className="input-row">
                <input
                  className="input"
                  placeholder="نام درس یا موضوع..."
                  value={newSubject}
                  onChange={(e) => setNewSubject(e.target.value)}
                />
                <button className="btn btn-primary" onClick={addStudySession}><Plus size={18} /></button>
              </div>
              <div className="list">
                {studySessions.map((s) => (
                  <div key={s.id} className="list-item">
                    <span>{s.subject}</span>
                    <span className="badge low">{s.minutes} دقیقه</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* 5. HABITS */}
        {activeTab === 'habits' && (
          <div className="card">
            <div className="card-title">عادت‌های روزانه</div>
            <div className="input-row">
              <input
                className="input"
                placeholder="عادت جدید..."
                value={newHabit}
                onChange={(e) => setNewHabit(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addHabit()}
              />
              <button className="btn btn-primary" onClick={addHabit}><Plus size={18} /></button>
            </div>
            <div className="list">
              {habits.map((h) => (
                <div key={h.id} className={`list-item ${h.doneToday ? 'done' : ''}`}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <button
                      className={`check-btn ${h.doneToday ? 'checked' : ''}`}
                      onClick={() => toggleHabit(h.id)}
                    >
                      {h.doneToday && <Check size={14} />}
                    </button>
                    <div>
                      <div className="item-text" style={{ fontWeight: 600 }}>{h.title}</div>
                      <div style={{ fontSize: 12, color: 'var(--muted)' }}>🔥 زنجیره: {h.streak} روز</div>
                    </div>
                  </div>
                  <button className="icon-btn" onClick={() => setHabits(habits.filter((x) => x.id !== h.id))}>
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. GOALS */}
        {activeTab === 'goals' && (
          <div className="card">
            <div className="card-title">اهداف بلندمدت</div>
            <div className="input-row">
              <input
                className="input"
                placeholder="عنوان هدف..."
                value={newGoal}
                onChange={(e) => setNewGoal(e.target.value)}
              />
              <input
                className="input"
                placeholder="مهلت (اختیاری)"
                style={{ maxWidth: 115 }}
                value={newGoalDeadline}
                onChange={(e) => setNewGoalDeadline(e.target.value)}
              />
              <button className="btn btn-primary" onClick={addGoal}><Plus size={18} /></button>
            </div>
            <div className="list">
              {goals.map((g) => (
                <div key={g.id} className="card" style={{ padding: 12, background: 'var(--bg)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 700 }}>{g.title}</span>
                    <button className="icon-btn" onClick={() => setGoals(goals.filter((x) => x.id !== g.id))}>
                      <Trash2 size={15} />
                    </button>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>مهلت: {g.deadline} — {g.progress}%</div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${g.progress}%` }} />
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={g.progress}
                    onChange={(e) => setGoals(goals.map((x) => x.id === g.id ? { ...x, progress: Number(e.target.value) } : x))}
                    style={{ width: '100%', accentColor: 'var(--accent-dark)' }}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 7. REPORTS */}
        {activeTab === 'reports' && (
          <div className="card">
            <div className="card-title">گزارش عملکرد</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                  <span>تکمیل وظایف</span>
                  <strong>{stats.totalTasks ? Math.round((stats.doneTasks / stats.totalTasks) * 100) : 0}%</strong>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${stats.totalTasks ? (stats.doneTasks / stats.totalTasks) * 100 : 0}%` }} />
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                  <span>تکمیل عادت‌های امروز</span>
                  <strong>{stats.totalHabits ? Math.round((stats.doneHabits / stats.totalHabits) * 100) : 0}%</strong>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${stats.totalHabits ? (stats.doneHabits / stats.totalHabits) * 100 : 0}%` }} />
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                  <span>میانگین پیشرفت اهداف</span>
                  <strong>{stats.avgGoal}%</strong>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${stats.avgGoal}%` }} />
                </div>
              </div>

              <div className="stat-box">
                <div className="stat-lbl">مجموع زمان مطالعه ثبت‌شده</div>
                <div className="stat-val">{stats.totalStudy} دقیقه</div>
              </div>
            </div>
          </div>
        )}

        {/* 8. SETTINGS */}
        {activeTab === 'settings' && (
          <div className="card">
            <div className="card-title">تنظیمات برنامه</div>
            <div className="list">
              <div className="list-item">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <User size={18} />
                  <span>نام کاربری</span>
                </div>
                <input
                  className="input"
                  style={{ maxWidth: 160 }}
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                />
              </div>

              <div className="list-item">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {darkMode ? <Moon size={18} /> : <Sun size={18} />}
                  <span>حالت تاریک (Dark Mode)</span>
                </div>
                <button className="btn btn-secondary" onClick={() => setDarkMode(!darkMode)}>
                  {darkMode ? 'روشن' : 'خاموش'}
                </button>
              </div>

              <div className="list-item">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Cloud size={18} />
                  <span>همگام‌سازی ابری</span>
                </div>
                <button className="btn btn-secondary" onClick={() => setCloudSync(!cloudSync)}>
                  {cloudSync ? 'فعال' : 'غیرفعال'}
                </button>
              </div>

              <div className="list-item">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Bell size={18} />
                  <span>یادآورها</span>
                </div>
                <button className="btn btn-secondary" onClick={() => setRemindersOn(!remindersOn)}>
                  {remindersOn ? 'فعال' : 'غیرفعال'}
                </button>
              </div>

              <button
                className="btn btn-danger"
                style={{ marginTop: 8 }}
                onClick={() => {
                  setTasks(INITIAL_DATA.tasks);
                  setHabits(INITIAL_DATA.habits);
                  setGoals(INITIAL_DATA.goals);
                  setEvents(INITIAL_DATA.events);
                  setStudySessions(INITIAL_DATA.studySessions);
                }}
              >
                بازگردانی داده‌های نمونه
              </button>
            </div>
          </div>
        )}
      </main>

      {/* AI Assistant Floating Button */}
      <button className="fab-ai" onClick={() => setAiOpen(true)} aria-label="دستیار هوشمند">
        <Sparkles size={22} />
      </button>

      {/* AI Modal */}
      {aiOpen && (
        <div className="modal-backdrop" onClick={() => setAiOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="card-title" style={{ marginBottom: 4 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Sparkles size={18} /> دستیار هوشمند لیمون
              </span>
              <button className="icon-btn" onClick={() => setAiOpen(false)}><X size={16} /></button>
            </div>
            <div className="chat-log">
              {aiMessages.map((m, idx) => (
                <div key={idx} className={`chat-msg ${m.role}`}>{m.text}</div>
              ))}
            </div>
            <div className="input-row" style={{ marginBottom: 0 }}>
              <input
                className="input"
                placeholder="مثلاً: برنامه امروز من چیه؟"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAiSend()}
              />
              <button className="btn btn-primary" onClick={handleAiSend}><Send size={16} /></button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation */}
      <nav className="bottom-nav">
        {[
          { id: 'overview', label: 'خانه', icon: LayoutDashboard },
          { id: 'calendar', label: 'تقویم', icon: Calendar },
          { id: 'tasks', label: 'وظایف', icon: CheckSquare },
          { id: 'study', label: 'مطالعه', icon: BookOpen },
          { id: 'habits', label: 'عادت‌ها', icon: Flame },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`bottom-btn ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => navigateTo(item.id)}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

