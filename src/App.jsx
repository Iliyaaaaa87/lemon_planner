import React, { useEffect, useMemo, useState } from 'react';
import {
  LayoutDashboard, CalendarDays, CheckSquare, BookOpen, Target, Repeat2,
  BarChart3, Settings, Search, Bell, Plus, Sun, Moon, Languages, MoreHorizontal,
  Clock3, CircleCheck, Circle, ArrowUpRight, Flame, Sparkles, ChevronLeft,
  ChevronRight, X, Menu
} from 'lucide-react';

const initialTasks = [
  { id: 1, title: 'مرور فصل اول ریاضی', category: 'مطالعه', time: '09:00', priority: 'high', done: true },
  { id: 2, title: 'تکمیل تمرین‌های برنامه‌نویسی', category: 'دانشگاه', time: '11:30', priority: 'medium', done: false },
  { id: 3, title: 'مطالعه طراحی رابط کاربری', category: 'یادگیری', time: '14:00', priority: 'medium', done: false },
  { id: 4, title: 'پیاده‌روی و استراحت', category: 'شخصی', time: '18:00', priority: 'low', done: false },
];

const copy = {
  fa: {
    greeting: 'سلام، ایلیا 👋', subtitle: 'امروز فرصت خوبیه که یک قدم به هدفت نزدیک‌تر بشی.',
    overview: 'نمای کلی', today: 'برنامه امروز', calendar: 'تقویم', tasks: 'وظایف',
    study: 'برنامه درسی', habits: 'عادت‌ها', goals: 'اهداف', reports: 'گزارش‌ها',
    settings: 'تنظیمات', search: 'جستجو در برنامه‌ها...', add: 'وظیفه جدید',
    progress: 'پیشرفت امروز', completed: 'انجام‌شده', remaining: 'باقی‌مانده',
    focus: 'زمان تمرکز', streak: 'روز متوالی', schedule: 'زمان‌بندی امروز',
    all: 'همه', pending: 'در انتظار', done: 'انجام‌شده', noTasks: 'هنوز وظیفه‌ای ثبت نشده.',
    week: 'این هفته', goal: 'هدف هفتگی', quick: 'نگاهی به هفته',
    tipTitle: 'پیشنهاد Lemon', tip: 'کارهای مهم‌تر را در ساعت‌هایی انجام بده که انرژی بیشتری داری.',
    newTitle: 'افزودن وظیفه', taskName: 'عنوان وظیفه', category: 'دسته‌بندی',
    time: 'زمان', priority: 'اولویت', cancel: 'انصراف', save: 'ذخیره وظیفه',
    high: 'زیاد', medium: 'متوسط', low: 'کم', emptyTitle: 'یک کار تازه شروع کن',
    emptyText: 'اولین وظیفه‌ات را اضافه کن تا برنامه امروزت شکل بگیرد.',
    days: ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'],
    month: 'خرداد ۱۴۰۵', viewAll: 'مشاهده همه', brand: 'برنامه‌ریز شخصی',
    focusLabel: 'تمرکز عمیق', weekLabel: 'هدف مطالعه', tasksLabel: 'وظایف تکمیل‌شده',
    footer: 'قدم‌های کوچک، نتیجه‌های بزرگ.'
  },
  en: {
    greeting: 'Hello, Ilya 👋', subtitle: 'A fresh day to take one step closer to your goals.',
    overview: 'Overview', today: "Today's plan", calendar: 'Calendar', tasks: 'Tasks',
    study: 'Study planner', habits: 'Habits', goals: 'Goals', reports: 'Reports',
    settings: 'Settings', search: 'Search your plans...', add: 'New task',
    progress: "Today's progress", completed: 'Completed', remaining: 'Remaining',
    focus: 'Focus time', streak: 'Day streak', schedule: "Today's schedule",
    all: 'All', pending: 'Pending', done: 'Completed', noTasks: 'No tasks here yet.',
    week: 'This week', goal: 'Weekly goal', quick: 'Your week at a glance',
    tipTitle: 'Lemon suggests', tip: 'Try scheduling your most important work when your energy is highest.',
    newTitle: 'Add a task', taskName: 'Task title', category: 'Category',
    time: 'Time', priority: 'Priority', cancel: 'Cancel', save: 'Save task',
    high: 'High', medium: 'Medium', low: 'Low', emptyTitle: 'Start something new',
    emptyText: 'Add your first task and shape the day ahead.',
    days: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
    month: 'June 2026', viewAll: 'View all', brand: 'PERSONAL PLANNER',
    focusLabel: 'Deep focus', weekLabel: 'Study goal', tasksLabel: 'Tasks completed',
    footer: 'Small steps. Big progress.'
  }
};

function readTasks() {
  try {
    const saved = localStorage.getItem('lemon-tasks');
    return saved ? JSON.parse(saved) : initialTasks;
  } catch { return initialTasks; }
}

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('lemon-lang') || 'fa');
  const [theme, setTheme] = useState(() => localStorage.getItem('lemon-theme') || 'light');
  const [tasks, setTasks] = useState(readTasks);
  const [filter, setFilter] = useState('all');
  const [modal, setModal] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [activeNav, setActiveNav] = useState('overview');
  const [newTask, setNewTask] = useState({ title: '', category: 'شخصی', time: '12:00', priority: 'medium' });
  const t = copy[lang];
  const rtl = lang === 'fa';

  useEffect(() => { localStorage.setItem('lemon-tasks', JSON.stringify(tasks)); }, [tasks]);
  useEffect(() => { localStorage.setItem('lemon-lang', lang); document.documentElement.lang = lang; }, [lang]);
  useEffect(() => { localStorage.setItem('lemon-theme', theme); }, [theme]);

  const completed = tasks.filter(x => x.done).length;
  const percent = tasks.length ? Math.round(completed / tasks.length * 100) : 0;
  const visibleTasks = tasks.filter(x => filter === 'all' || (filter === 'done' ? x.done : !x.done));

  const navItems = [
    [ 'overview', LayoutDashboard, t.overview ],
    [ 'calendar', CalendarDays, t.calendar ],
    [ 'tasks', CheckSquare, t.tasks ],
    [ 'study', BookOpen, t.study ],
    [ 'habits', Repeat2, t.habits ],
    [ 'goals', Target, t.goals ],
    [ 'reports', BarChart3, t.reports ],
  ];

  function addTask(e) {
    e.preventDefault();
    if (!newTask.title.trim()) return;
    setTasks(prev => [...prev, { ...newTask, id: Date.now(), done: false }]);
    setNewTask({ title: '', category: 'شخصی', time: '12:00', priority: 'medium' });
    setModal(false);
  }

  const weekBars = [42, 68, 52, 85, 60, 76, 34];

  return (
    <div className={`app ${theme}`} dir={rtl ? 'rtl' : 'ltr'}>
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <div className="app-shell">
        <aside className={`sidebar ${mobileNav ? 'open' : ''}`}>
          <div className="brand">
            <div className="brand-mark">l<span>.</span></div>
            <div><div className="brand-name">lemon</div><div className="brand-caption">{t.brand}</div></div>
            <button className="icon-btn close-nav" onClick={() => setMobileNav(false)}><X size={18}/></button>
          </div>
          <div className="workspace-label">{rtl ? 'فضای کاری' : 'WORKSPACE'}</div>
          <nav className="nav-list">
            {navItems.map(([id, Icon, label]) => (
              <button key={id} className={`nav-item ${activeNav === id ? 'active' : ''}`} onClick={() => { setActiveNav(id); setMobileNav(false); }}>
                <Icon size={18}/><span>{label}</span>{id === 'tasks' && <span className="nav-count">{tasks.filter(x=>!x.done).length}</span>}
              </button>
            ))}
          </nav>
          <div className="sidebar-bottom">
            <div className="mini-goal">
              <div className="mini-goal-top"><span>{t.goal}</span><Target size={16}/></div>
              <div className="mini-goal-value">4.5 <small>/ 6 {rtl ? 'ساعت' : 'hrs'}</small></div>
              <div className="goal-track"><span style={{width:'75%'}}/></div>
              <div className="mini-goal-foot">{rtl ? '۷۵٪ از هدف این هفته' : '75% of this week’s goal'}</div>
            </div>
            <button className="nav-item settings-item" onClick={() => setActiveNav('settings')}><Settings size={18}/><span>{t.settings}</span></button>
            <div className="profile">
              <div className="avatar">I</div>
              <div className="profile-text"><strong>{rtl ? 'ایلیا' : 'Ilya'}</strong><span>{rtl ? 'حساب شخصی' : 'Personal account'}</span></div>
              <MoreHorizontal size={19} className="muted-icon"/>
            </div>
          </div>
        </aside>

        <main className="main-content">
          <header className="topbar">
            <button className="icon-btn mobile-menu" onClick={() => setMobileNav(true)}><Menu size={20}/></button>
            <div className="breadcrumb">{t.overview}<span>/</span><strong>{t.today}</strong></div>
            <div className="top-actions">
              <label className="search-box"><Search size={17}/><input placeholder={t.search}/><kbd>⌘ K</kbd></label>
              <button className="icon-btn" aria-label="Notifications"><Bell size={18}/><i className="notification-dot"/></button>
              <button className="icon-btn" title="Change language" onClick={() => setLang(lang === 'fa' ? 'en' : 'fa')}><Languages size={18}/></button>
              <button className="icon-btn" title="Toggle theme" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>{theme === 'light' ? <Moon size={18}/> : <Sun size={18}/>}</button>
            </div>
          </header>

          <section className="welcome-row">
            <div><div className="eyebrow"><span className="eyebrow-dot"/> {rtl ? 'پنج‌شنبه، ۴ تیر ۱۴۰۵' : 'THURSDAY, JUNE 25, 2026'}</div>
              <h1>{t.greeting}</h1><p>{t.subtitle}</p></div>
            <button className="primary-btn" onClick={() => setModal(true)}><Plus size={18}/>{t.add}</button>
          </section>

          <section className="stats-grid">
            <div className="stat-card progress-card">
              <div className="stat-top"><span>{t.progress}</span><span className="stat-icon lemon-icon"><Sparkles size={17}/></span></div>
              <div className="progress-main"><strong>{percent}<small>%</small></strong><span className="trend"><ArrowUpRight size={14}/> {rtl ? 'امروز' : 'Today'}</span></div>
              <div className="wide-track"><span style={{width:`${percent}%`}}/></div>
              <div className="stat-foot"><span>{completed} {t.completed}</span><span>{tasks.length-completed} {t.remaining}</span></div>
            </div>
            <div className="stat-card">
              <div className="stat-top"><span>{t.focus}</span><span className="stat-icon purple-icon"><Clock3 size={17}/></span></div>
              <div className="stat-number">2.5 <small>{rtl ? 'ساعت' : 'hrs'}</small></div>
              <div className="stat-note"><span className="tiny-up">↗ 12%</span> {rtl ? 'نسبت به دیروز' : 'vs. yesterday'}</div>
              <div className="sparkline"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div>
            </div>
            <div className="stat-card">
              <div className="stat-top"><span>{t.streak}</span><span className="stat-icon orange-icon"><Flame size={17}/></span></div>
              <div className="stat-number">7 <small>{rtl ? 'روز' : 'days'}</small></div>
              <div className="stat-note">{rtl ? 'عالی پیش می‌ری، ادامه بده!' : 'You’re on a roll. Keep it up!'}</div>
              <div className="streak-dots"><i/><i/><i/><i/><i/><i/><i className="today-dot"/></div>
            </div>
          </section>

          <section className="content-grid">
            <div className="panel tasks-panel">
              <div className="panel-heading">
                <div><div className="panel-title">{t.schedule}</div><div className="panel-subtitle">{rtl ? 'کارهایی که برای امروز در نظر گرفتی' : 'Things you planned for today'}</div></div>
                <button className="text-btn" onClick={() => setActiveNav('tasks')}>{t.viewAll} <ArrowUpRight size={15}/></button>
              </div>
              <div className="task-tabs">
                {['all','pending','done'].map(f => <button key={f} onClick={() => setFilter(f)} className={filter===f?'selected':''}>{t[f]}</button>)}
                <span className="task-total">{visibleTasks.length} {rtl ? 'مورد' : 'items'}</span>
              </div>
              <div className="task-list">
                {visibleTasks.length ? visibleTasks.map(task => (
                  <div className={`task-row ${task.done?'is-done':''}`} key={task.id}>
                    <button className="check-btn" onClick={() => setTasks(prev => prev.map(x => x.id===task.id ? {...x,done:!x.done}:x))} aria-label="Toggle task">
                      {task.done ? <CircleCheck size={21} className="checked"/> : <Circle size={21}/>}
                    </button>
                    <div className="task-info"><strong>{task.title}</strong><span><i className={`priority-dot ${task.priority}`}/>{task.category}</span></div>
                    <div className="task-time"><Clock3 size={14}/>{task.time}</div>
                    <button className="more-btn" aria-label="More"><MoreHorizontal size={18}/></button>
                  </div>
                )) : <div className="empty-state"><div className="empty-icon"><CheckSquare size={23}/></div><strong>{t.emptyTitle}</strong><span>{t.emptyText}</span><button className="text-btn" onClick={() => setModal(true)}><Plus size={15}/>{t.add}</button></div>}
              </div>
              <button className="add-inline" onClick={() => setModal(true)}><Plus size={16}/>{rtl ? 'افزودن وظیفه دیگر' : 'Add another task'}</button>
            </div>

            <div className="right-column">
              <div className="panel calendar-panel">
                <div className="panel-heading"><div><div className="panel-title">{t.calendar}</div><div className="panel-subtitle">{rtl ? 'برنامه هفتگی تو' : 'Your weekly overview'}</div></div><button className="icon-btn small"><MoreHorizontal size={18}/></button></div>
                <div className="calendar-month"><strong>{t.month}</strong><div><button className="tiny-arrow"><ChevronLeft size={15}/></button><button className="tiny-arrow"><ChevronRight size={15}/></button></div></div>
                <div className="week-grid">
                  {t.days.map((d,i)=><div className="day-col" key={i}><span>{d}</span><b className={i===4?'day-active':''}>{[1,2,3,4,5,6,7][i]}</b><i className={i===4?'has-event':''}/></div>)}
                </div>
              </div>
              <div className="panel week-panel">
                <div className="panel-heading"><div><div className="panel-title">{t.quick}</div><div className="panel-subtitle">{rtl ? 'فعالیت‌های هفت روز اخیر' : 'Activity over the last 7 days'}</div></div><span className="week-badge">{t.week}</span></div>
                <div className="chart-area">
                  {weekBars.map((v,i)=><div className="bar-column" key={i}><div className={`bar ${i===3?'bar-highlight':''}`} style={{height:`${v}%`}}/><span>{t.days[i]}</span></div>)}
                </div>
              </div>
            </div>
          </section>

          <section className="bottom-row">
            <div className="tip-card"><div className="tip-icon"><Sparkles size={19}/></div><div><strong>{t.tipTitle}</strong><p>{t.tip}</p></div><span className="tip-decoration">✳</span></div>
            <div className="quote-card"><span>“</span><p>{t.footer}</p><small>— LEMON</small></div>
          </section>
          <footer className="app-footer"><span>© 2026 Lemon Planner</span><span>{rtl ? 'ساخته‌شده برای روزهای بهتر' : 'Made for better days'} <span className="footer-heart">♥</span></span></footer>
        </main>
      </div>

      {modal && <div className="modal-backdrop" onMouseDown={e => e.target===e.currentTarget && setModal(false)}>
        <form className="task-modal" onSubmit={addTask}>
          <div className="modal-heading"><div><span className="modal-kicker">LEMON / TASKS</span><h2>{t.newTitle}</h2></div><button type="button" className="icon-btn" onClick={() => setModal(false)}><X size={19}/></button></div>
          <label className="field-label">{t.taskName}<input autoFocus value={newTask.title} onChange={e=>setNewTask({...newTask,title:e.target.value})} placeholder={rtl?'مثلاً مطالعه فصل دوم':'e.g. Read chapter two'} required/></label>
          <div className="form-two"><label className="field-label">{t.category}<select value={newTask.category} onChange={e=>setNewTask({...newTask,category:e.target.value})}><option value="شخصی">{rtl?'شخصی':'Personal'}</option><option value="دانشگاه">{rtl?'دانشگاه':'University'}</option><option value="مطالعه">{rtl?'مطالعه':'Study'}</option><option value="یادگیری">{rtl?'یادگیری':'Learning'}</option></select></label><label className="field-label">{t.time}<input type="time" value={newTask.time} onChange={e=>setNewTask({...newTask,time:e.target.value})}/></label></div>
          <label className="field-label">{t.priority}<select value={newTask.priority} onChange={e=>setNewTask({...newTask,priority:e.target.value})}><option value="high">{t.high}</option><option value="medium">{t.medium}</option><option value="low">{t.low}</option></select></label>
          <div className="modal-actions"><button type="button" className="secondary-btn" onClick={()=>setModal(false)}>{t.cancel}</button><button type="submit" className="primary-btn"><Plus size={17}/>{t.save}</button></div>
        </form>
      </div>}
    </div>
  );
}
