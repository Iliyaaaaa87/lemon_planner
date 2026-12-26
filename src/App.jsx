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
  Clock,
  Send,
  Globe,
  Search,
  ChevronLeft,
  ChevronRight,
  Zap,
  Filter
} from 'lucide-react';

const EXTRA_CSS = `
:root {
  --bg: #f6f8f3;
  --surface: #ffffff;
  --surface-2: #eef3e6;
  --surface-3: #e5edd9;
  --text: #1c2418;
  --muted: #64705e;
  --accent: #a6d93b;
  --accent-dark: #7db01a;
  --accent-soft: rgba(166, 217, 59, 0.18);
  --accent-glow: rgba(125, 176, 26, 0.28);
  --rail-bg: linear-gradient(180deg, #b8e64c 0%, #92c828 55%, #73a315 100%);
  --rail-fg: #141f0a;
  --border: #dfe7d5;
  --danger: #e5484d;
  --info: #2da6c7;
  --teal: #1fa889;
  --warn: #d97706;
  --shadow: 0 10px 30px rgba(28, 36, 24, 0.06);
  --radius: 16px;
}

[data-theme="dark"] {
  --bg: #11160f;
  --surface: #182015;
  --surface-2: #212b1d;
  --surface-3: #2a3625;
  --text: #eff5e9;
  --muted: #94a68b;
  --accent: #b9e45a;
  --accent-dark: #96c435;
  --accent-soft: rgba(185, 228, 90, 0.14);
  --accent-glow: rgba(185, 228, 90, 0.25);
  --rail-bg: linear-gradient(180deg, #c2eb64 0%, #98c934 55%, #6e9c18 100%);
  --rail-fg: #111a08;
  --border: #2a3625;
  --danger: #ff6369;
  --info: #4cc3e0;
  --teal: #34d399;
  --warn: #f59e0b;
  --shadow: 0 14px 36px rgba(0, 0, 0, 0.35);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Tahoma, sans-serif;
}

body {
  background: var(--bg);
  color: var(--text);
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}

/* Custom Scrollbar */
::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--border); border-radius: 99px; }

/* App Shell */
.app-shell {
  min-height: 100vh;
  display: flex;
  background: var(--bg);
  color: var(--text);
}

/* Desktop Accent Icon Rail */
.accent-rail {
  width: 68px;
  flex-shrink: 0;
  background: var(--rail-bg);
  color: var(--rail-fg);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 18px 0;
  position: sticky;
  top: 0;
  height: 100vh;
  z-index: 45;
  box-shadow: 0 0 28px var(--accent-glow);
}

.rail-logo {
  width: 42px;
  height: 42px;
  border-radius: 14px;
  background: rgba(20, 31, 10, 0.14);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 900;
  font-size: 18px;
  color: var(--rail-fg);
  margin-bottom: 16px;
  cursor: pointer;
}

.rail-nav {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
  width: 100%;
}

.rail-btn {
  width: 44px;
  height: 44px;
  border-radius: 13px;
  border: none;
  background: transparent;
  color: rgba(20, 31, 10, 0.72);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  position: relative;
  transition: all 0.2s ease;
}

.rail-btn:hover {
  background: rgba(20, 31, 10, 0.12);
  color: var(--rail-fg);
}

.rail-btn.active {
  background: var(--rail-fg);
  color: var(--accent);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.22);
}

.rail-footer {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
}

.rail-pill {
  font-size: 11px;
  font-weight: 800;
  padding: 6px 8px;
  border-radius: 10px;
  border: none;
  background: rgba(20, 31, 10, 0.14);
  color: var(--rail-fg);
  cursor: pointer;
}

/* Mobile Topbar (hidden on desktop) */
.mobile-topbar {
  display: none;
  position: sticky;
  top: 0;
  z-index: 40;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
}

/* Main Workspace Area */
.workspace-wrap {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

/* Split Layout (Reference Style: Side Panel + Main Board) */
.split-board {
  display: grid;
  grid-template-columns: 330px 1fr;
  flex: 1;
  min-height: 100vh;
}

.side-panel {
  background: var(--surface);
  border-inline-end: 1px solid var(--border);
  padding: 20px 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-height: 100vh;
  overflow-y: auto;
  position: sticky;
  top: 0;
}

.main-board {
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  min-width: 0;
}

.single-board {
  padding: 22px 26px;
  max-width: 1160px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

/* Headers & Controls */
.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.panel-title {
  font-size: 15px;
  font-weight: 800;
  letter-spacing: 0.3px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.page-title {
  font-size: 20px;
  font-weight: 800;
  display: flex;
  align-items: center;
  gap: 10px;
}

.search-box {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 8px 12px;
}

.search-box input {
  flex: 1;
  border: none;
  background: transparent;
  color: var(--text);
  font-size: 13px;
  outline: none;
}

/* Segmented Control (Month | Week | Day style) */
.segmented {
  display: inline-flex;
  background: var(--surface-2);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 3px;
  gap: 2px;
}

.seg-btn {
  border: none;
  background: transparent;
  color: var(--muted);
  font-size: 12px;
  font-weight: 700;
  padding: 6px 12px;
  border-radius: 9px;
  cursor: pointer;
  transition: all 0.18s ease;
}

.seg-btn.active {
  background: var(--surface);
  color: var(--text);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
}

/* Buttons & Inputs */
.icon-btn {
  background: var(--surface-2);
  color: var(--text);
  border: 1px solid var(--border);
  width: 36px;
  height: 36px;
  border-radius: 11px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.15s ease;
}

.icon-btn:hover { background: var(--surface-3); }

.btn {
  padding: 9px 14px;
  border-radius: 11px;
  border: 1px solid transparent;
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transition: all 0.18s ease;
}

.btn-primary {
  background: var(--accent);
  color: #141f0a;
  box-shadow: 0 4px 14px var(--accent-glow);
}

.btn-primary:hover { filter: brightness(1.05); }

.btn-secondary {
  background: var(--surface-2);
  color: var(--text);
  border-color: var(--border);
}

.btn-danger {
  background: rgba(229, 72, 77, 0.14);
  color: var(--danger);
}

.input-row { display: flex; gap: 8px; }

.input {
  flex: 1;
  min-width: 0;
  padding: 9px 12px;
  border-radius: 11px;
  border: 1px solid var(--border);
  background: var(--bg);
  color: var(--text);
  font-size: 13px;
  outline: none;
}

.input:focus { border-color: var(--accent-dark); }

/* Cards */
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 16px;
  box-shadow: var(--shadow);
}

/* Reference Style Stacked Task Cards */
.task-stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.task-card {
  background: var(--surface-2);
  border: 1px solid var(--border);
  border-radius: 13px;
  padding: 11px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition: all 0.18s ease;
}

.task-card:hover {
  border-color: var(--accent-dark);
  transform: translateY(-1px);
}

.task-card.done { opacity: 0.65; }
.task-card.done .task-title { text-decoration: line-through; color: var(--muted); }

.task-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.task-left {
  display: flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
}

.task-title {
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.task-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  flex-wrap: wrap;
  font-size: 11px;
  color: var(--muted);
}

.check-btn {
  width: 20px;
  height: 20px;
  border-radius: 6px;
  border: 2px solid var(--accent-dark);
  background: transparent;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  color: #141f0a;
}

.check-btn.checked {
  background: var(--accent);
  border-color: var(--accent);
}

/* Pills & Badges */
.pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 7px;
  background: var(--accent-soft);
  color: var(--accent-dark);
}

.pill.high { background: rgba(229, 72, 77, 0.16); color: var(--danger); }
.pill.med { background: rgba(245, 158, 11, 0.16); color: var(--warn); }
.pill.low { background: var(--accent-soft); color: var(--accent-dark); }
.pill.info { background: rgba(76, 195, 224, 0.16); color: var(--info); }
.pill.teal { background: rgba(52, 211, 153, 0.16); color: var(--teal); }

/* Reference Style Modern Calendar Grid */
.cal-shell {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: var(--shadow);
}

.cal-weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  background: var(--surface-2);
  border-bottom: 1px solid var(--border);
}

.cal-weekday {
  text-align: center;
  padding: 10px 4px;
  font-size: 12px;
  font-weight: 700;
  color: var(--muted);
}

.cal-board {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
}

.cal-cell {
  min-height: 82px;
  border-inline-end: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  cursor: pointer;
  background: var(--surface);
  transition: background 0.15s ease;
}

.cal-cell:hover { background: var(--surface-2); }
.cal-cell.selected {
  background: var(--accent-soft);
  box-shadow: inset 0 0 0 1.5px var(--accent-dark);
}

.cal-num {
  font-size: 12px;
  font-weight: 700;
  color: var(--muted);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.cal-cell.selected .cal-num { color: var(--text); }

.cal-event-chip {
  font-size: 10px;
  font-weight: 700;
  padding: 3px 6px;
  border-radius: 6px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.cal-event-chip.accent { background: var(--accent); color: #141f0a; }
.cal-event-chip.info { background: rgba(76, 195, 224, 0.22); color: var(--info); border-inline-start: 2px solid var(--info); }
.cal-event-chip.teal { background: rgba(52, 211, 153, 0.22); color: var(--teal); border-inline-start: 2px solid var(--teal); }
.cal-event-chip.danger { background: rgba(229, 72, 77, 0.22); color: var(--danger); border-inline-start: 2px solid var(--danger); }

/* Bottom Analytics Strip (Matching Reference Bottom Widgets) */
.widgets-strip {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.widget-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 14px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 10px;
  box-shadow: var(--shadow);
  cursor: pointer;
  transition: transform 0.18s ease, border-color 0.18s ease;
}

.widget-card:hover {
  border-color: var(--accent-dark);
  transform: translateY(-2px);
}

.widget-lbl { font-size: 12px; color: var(--muted); font-weight: 600; }
.widget-val { font-size: 20px; font-weight: 800; }

/* Progress Bars */
.progress-bar {
  width: 100%;
  height: 8px;
  background: var(--surface-2);
  border-radius: 999px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: var(--accent);
  border-radius: 999px;
  transition: width 0.3s ease;
}

/* Grids for Other Pages */
.grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
.grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }

/* Pomodoro Ring */
.pomo-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 16px 0;
  gap: 16px;
}

.pomo-ring-box {
  position: relative;
  width: 210px;
  height: 210px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.pomo-time {
  position: absolute;
  font-size: 42px;
  font-weight: 900;
  letter-spacing: 1px;
  font-variant-numeric: tabular-nums;
  direction: ltr;
}

/* Chips */
.chips { display: flex; gap: 6px; flex-wrap: wrap; }
.chip {
  padding: 5px 11px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--bg);
  color: var(--muted);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}
.chip.active {
  background: var(--accent);
  color: #141f0a;
  border-color: var(--accent);
  font-weight: 700;
}

/* Mobile Drawer & Bottom Nav */
.drawer-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 60; }
.drawer {
  position: fixed; top: 0; right: 0; bottom: 0; width: 270px; max-width: 82vw;
  background: var(--surface); z-index: 70; padding: 18px 14px;
  display: flex; flex-direction: column; gap: 6px;
  box-shadow: -8px 0 24px rgba(0,0,0,0.25);
}
[dir="ltr"] .drawer { right: auto; left: 0; box-shadow: 8px 0 24px rgba(0,0,0,0.25); }
.nav-item {
  display: flex; align-items: center; gap: 12px; width: 100%;
  padding: 11px 14px; border-radius: 12px; border: none; background: transparent;
  color: var(--text); font-size: 14px; font-weight: 600; cursor: pointer; text-align: start;
}
.nav-item.active { background: var(--accent); color: #141f0a; }

.bottom-nav {
  display: none;
  position: fixed; bottom: 0; left: 0; right: 0; z-index: 40;
  background: var(--surface); border-top: 1px solid var(--border);
  grid-template-columns: repeat(5, 1fr); padding: 6px 4px;
}
.bottom-btn {
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px;
  border: none; background: transparent; color: var(--muted); font-size: 11px; font-weight: 600;
  padding: 6px 2px; cursor: pointer; border-radius: 10px;
}
.bottom-btn.active { color: var(--accent-dark); }

/* Floating AI Button */
.fab-ai {
  position: fixed; bottom: 24px; left: 24px; z-index: 45;
  width: 52px; height: 52px; border-radius: 16px; border: none;
  background: var(--accent); color: #141f0a;
  box-shadow: 0 8px 24px var(--accent-glow);
  display: flex; align-items: center; justify-content: center; cursor: pointer;
  transition: transform 0.18s ease;
}
.fab-ai:hover { transform: scale(1.06); }
[dir="ltr"] .fab-ai { left: auto; right: 24px; }

/* AI Modal */
.modal-backdrop {
  position: fixed; inset: 0; background: rgba(0,0,0,0.55); z-index: 80;
  display: flex; align-items: flex-end; justify-content: center; padding: 14px;
  backdrop-filter: blur(4px);
}
.modal-box {
  width: 100%; max-width: 520px; background: var(--surface); border: 1px solid var(--border);
  border-radius: 20px; padding: 16px; max-height: 76vh; display: flex; flex-direction: column; gap: 10px;
  box-shadow: var(--shadow);
}
.chat-log { flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 8px; max-height: 300px; }
.chat-msg { padding: 10px 13px; border-radius: 13px; font-size: 13px; line-height: 1.6; max-width: 88%; }
.chat-msg.ai { background: var(--surface-2); align-self: flex-start; }
.chat-msg.user { background: var(--accent); color: #141f0a; align-self: flex-end; font-weight: 600; }

/* Responsive Breakpoints */
@media (max-width: 1080px) {
  .split-board { grid-template-columns: 280px 1fr; }
  .widgets-strip { grid-template-columns: repeat(2, 1fr); }
  .grid-3 { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 860px) {
  .accent-rail { display: none; }
  .mobile-topbar { display: flex; }
  .bottom-nav { display: grid; }
  .workspace-wrap { padding-bottom: 72px; }
  .split-board { grid-template-columns: 1fr; }
  .side-panel { position: static; max-height: none; border-inline-end: none; border-bottom: 1px solid var(--border); }
  .main-board, .single-board { padding: 14px; }
  .grid-2, .grid-3 { grid-template-columns: 1fr; }
  .cal-cell { min-height: 58px; padding: 4px; }
  .fab-ai { bottom: 82px; left: 16px; width: 48px; height: 48px; border-radius: 50%; }
  [dir="ltr"] .fab-ai { left: auto; right: 16px; }
}
`;

const TEXTS = {
  fa: {
    nav: {
      overview: 'نمای کلی',
      calendar: 'تقویم',
      tasks: 'وظایف و پروژه‌ها',
      study: 'برنامه مطالعه',
      habits: 'عادت‌ها',
      goals: 'اهداف',
      reports: 'گزارش‌ها',
      settings: 'تنظیمات',
    },
    bottom: {
      overview: 'خانه',
      calendar: 'تقویم',
      tasks: 'وظایف',
      study: 'مطالعه',
      habits: 'عادت‌ها',
    },
    weekdays: ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'],
    tasksProjects: 'وظایف و پروژه‌ها',
    searchPlaceholder: 'جستجوی وظیفه...',
    newEvent: 'رویداد جدید',
    newTask: 'وظیفه جدید',
    month: 'ماهانه',
    week: 'هفتگی',
    day: 'روزانه',
    currentMonthLabel: 'دی ۱۴۰۵',
    due: 'مهلت',
    projectTag: 'پروژه',
    tasksDone: 'وظایف انجام‌شده',
    habitsToday: 'عادت‌های امروز',
    totalStudy: 'مجموع مطالعه',
    goalsProgress: 'پیشرفت اهداف',
    min: 'دقیقه',
    allTasksDone: 'همه کارها انجام شده! 🎉',
    priority: { high: 'بالا', med: 'متوسط', low: 'پایین' },
    selectedDay: 'روز انتخابی',
    dayEvents: 'رویدادهای روز',
    eventPlaceholder: 'عنوان رویداد (مثلاً جلسه یا ددلاین)...',
    atTime: 'ساعت',
    noEvents: 'رویدادی برای این روز ثبت نشده است.',
    taskPlaceholder: 'کار جدید بنویس...',
    filterAll: 'همه',
    filterActive: 'فعال',
    filterDone: 'تکمیل‌شده',
    pomoTitle: 'تایمر پومودورو',
    focus25: 'تمرکز ۲۵m',
    break5: 'استراحت ۵m',
    pause: 'توقف',
    start: 'شروع',
    reset: 'ریست',
    studySessionsTitle: 'جلسات مطالعه ثبت‌شده',
    subjectPlaceholder: 'نام درس یا موضوع...',
    pomoSessionName: 'جلسه پومودورو',
    habitsTitle: 'عادت‌های روزانه',
    habitPlaceholder: 'عادت جدید...',
    streak: 'زنجیره',
    days: 'روز',
    goalsTitle: 'اهداف بلندمدت',
    goalPlaceholder: 'عنوان هدف...',
    deadlinePlaceholder: 'مهلت (اختیاری)',
    noDeadline: 'بدون مهلت',
    deadline: 'مهلت',
    reportsTitle: 'گزارش و تحلیل عملکرد',
    tasksCompletion: 'نرخ تکمیل وظایف',
    habitsCompletion: 'عادت‌های امروز',
    avgGoals: 'میانگین پیشرفت اهداف',
    totalStudyLogged: 'مجموع مطالعه ثبت‌شده',
    settingsTitle: 'تنظیمات برنامه',
    username: 'نام کاربری',
    language: 'زبان برنامه (Language)',
    darkMode: 'حالت تاریک (Dark Mode)',
    cloudSync: 'همگام‌سازی ابری',
    reminders: 'یادآورها',
    on: 'روشن',
    off: 'خاموش',
    active: 'فعال',
    inactive: 'غیرفعال',
    resetSample: 'بازگردانی داده‌های نمونه',
    aiTitle: 'دستیار هوشمند لیمون',
    aiPlaceholder: 'مثلاً: برنامه امروز من چیه؟',
    aiWelcome: 'سلام! من دستیار هوشمند لیمون هستم. بگو چه برنامه‌ای می‌خواهی تا برایت بچینم یا وضعیت کارهایت را تحلیل کنم.',
  },
  en: {
    nav: {
      overview: 'Overview',
      calendar: 'Calendar',
      tasks: 'Tasks & Projects',
      study: 'Study Planner',
      habits: 'Habits',
      goals: 'Goals',
      reports: 'Reports',
      settings: 'Settings',
    },
    bottom: {
      overview: 'Home',
      calendar: 'Calendar',
      tasks: 'Tasks',
      study: 'Study',
      habits: 'Habits',
    },
    weekdays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    tasksProjects: 'TASKS & PROJECTS',
    searchPlaceholder: 'Search tasks...',
    newEvent: 'New Event',
    newTask: 'New Task',
    month: 'Month',
    week: 'Week',
    day: 'Day',
    currentMonthLabel: 'DECEMBER 2026',
    due: 'Due',
    projectTag: 'Project',
    tasksDone: 'Tasks Done',
    habitsToday: 'Habits Today',
    totalStudy: 'Study Time',
    goalsProgress: 'Goals Progress',
    min: 'min',
    allTasksDone: 'All tasks completed! 🎉',
    priority: { high: 'High', med: 'Medium', low: 'Low' },
    selectedDay: 'Selected Day',
    dayEvents: 'Events for Day',
    eventPlaceholder: 'Event title (e.g. Meeting or Deadline)...',
    atTime: 'At',
    noEvents: 'No events scheduled for this day.',
    taskPlaceholder: 'Add a new task...',
    filterAll: 'All',
    filterActive: 'Active',
    filterDone: 'Done',
    pomoTitle: 'Pomodoro Timer',
    focus25: 'Focus 25m',
    break5: 'Break 5m',
    pause: 'Pause',
    start: 'Start',
    reset: 'Reset',
    studySessionsTitle: 'Logged Study Sessions',
    subjectPlaceholder: 'Subject or topic...',
    pomoSessionName: 'Pomodoro Session',
    habitsTitle: 'Daily Habits',
    habitPlaceholder: 'New habit...',
    streak: 'Streak',
    days: 'days',
    goalsTitle: 'Long-Term Goals',
    goalPlaceholder: 'Goal title...',
    deadlinePlaceholder: 'Deadline (optional)',
    noDeadline: 'No deadline',
    deadline: 'Deadline',
    reportsTitle: 'Performance Analytics',
    tasksCompletion: 'Tasks Completion Rate',
    habitsCompletion: 'Today\'s Habits',
    avgGoals: 'Average Goals Progress',
    totalStudyLogged: 'Total Study Logged',
    settingsTitle: 'App Settings',
    username: 'Username',
    language: 'App Language (زبان)',
    darkMode: 'Dark Mode',
    cloudSync: 'Cloud Sync',
    reminders: 'Reminders',
    on: 'On',
    off: 'Off',
    active: 'Enabled',
    inactive: 'Disabled',
    resetSample: 'Restore Sample Data',
    aiTitle: 'Lemon AI Assistant',
    aiPlaceholder: 'e.g. What is my plan for today?',
    aiWelcome: 'Hi! I am Lemon AI Assistant. Ask me to plan your day or analyze your progress.',
  },
};

const NAV_ITEMS = [
  { id: 'overview', icon: LayoutDashboard },
  { id: 'tasks', icon: CheckSquare },
  { id: 'calendar', icon: Calendar },
  { id: 'study', icon: BookOpen },
  { id: 'habits', icon: Flame },
  { id: 'goals', icon: Target },
  { id: 'reports', icon: BarChart3 },
  { id: 'settings', icon: Settings },
];

const INITIAL_DATA = {
  tasks: [
    { id: 1, title: 'مرور جزوه و خلاصه‌نویسی فصل ۱', project: 'Study', due: 'Day 18', priority: 'high', done: false },
    { id: 2, title: 'طراحی رابط کاربری Lemon Planner', project: 'Web Dev', due: 'Day 20', priority: 'med', done: true },
    { id: 3, title: 'تمرین کدنویسی React و CSS', project: 'Web Dev', due: 'Day 22', priority: 'high', done: false },
    { id: 4, title: 'مرتب کردن میز مطالعه و نوت‌ها', project: 'Personal', due: 'Day 25', priority: 'low', done: false },
  ],
  habits: [
    { id: 1, title: 'نوشیدن ۸ لیوان آب', streak: 5, doneToday: true },
    { id: 2, title: '۳۰ دقیقه مطالعه آزاد', streak: 3, doneToday: false },
    { id: 3, title: 'پیاده‌روی روزانه', streak: 7, doneToday: true },
  ],
  goals: [
    { id: 1, title: 'تکمیل پروژه اپلیکیشن Lemon', progress: 85, deadline: 'پایان ماه' },
    { id: 2, title: 'تسلط بر طراحی UI و React', progress: 60, deadline: 'فصل آینده' },
  ],
  events: [
    { id: 1, day: 5, title: 'Meeting', time: '10:00', color: 'info' },
    { id: 2, day: 8, title: 'Deadline', time: '18:00', color: 'accent' },
    { id: 3, day: 12, title: 'UI Review', time: '14:00', color: 'teal' },
    { id: 4, day: 15, title: 'تحویل پروژه', time: '18:00', color: 'danger' },
    { id: 5, day: 20, title: 'آزمون میان‌ترم', time: '10:00', color: 'info' },
    { id: 6, day: 24, title: 'Sprint Plan', time: '11:30', color: 'teal' },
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
  const [lang, setLang] = useState(() => loadState('lemon_lang', 'fa'));
  const t = TEXTS[lang] || TEXTS.fa;

  const [activeTab, setActiveTab] = useState('overview');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => loadState('lemon_dark', true));

  // Core Data
  const [tasks, setTasks] = useState(() => loadState('lemon_tasks', INITIAL_DATA.tasks));
  const [habits, setHabits] = useState(() => loadState('lemon_habits', INITIAL_DATA.habits));
  const [goals, setGoals] = useState(() => loadState('lemon_goals', INITIAL_DATA.goals));
  const [events, setEvents] = useState(() => loadState('lemon_events', INITIAL_DATA.events));
  const [studySessions, setStudySessions] = useState(() => loadState('lemon_study', INITIAL_DATA.studySessions));

  // Filters & Inputs
  const [searchQuery, setSearchQuery] = useState('');
  const [newTask, setNewTask] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState('med');
  const [taskFilter, setTaskFilter] = useState('all');

  const [calView, setCalView] = useState('month');
  const [selectedDay, setSelectedDay] = useState(15);
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventTime, setNewEventTime] = useState('10:00');
  const [newEventColor, setNewEventColor] = useState('accent');

  const [newHabit, setNewHabit] = useState('');
  const [newGoal, setNewGoal] = useState('');
  const [newGoalDeadline, setNewGoalDeadline] = useState('');
  const [newSubject, setNewSubject] = useState('');

  // Pomodoro
  const [pomoMode, setPomoMode] = useState('focus');
  const [pomoSeconds, setPomoSeconds] = useState(25 * 60);
  const [pomoRunning, setPomoRunning] = useState(false);

  // Settings
  const [userName, setUserName] = useState(() => loadState('lemon_user', 'کاربر لیمون'));
  const [cloudSync, setCloudSync] = useState(() => loadState('lemon_sync', true));
  const [remindersOn, setRemindersOn] = useState(() => loadState('lemon_rem', true));

  // AI Assistant
  const [aiOpen, setAiOpen] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [aiMessages, setAiMessages] = useState([{ role: 'ai', text: t.aiWelcome }]);

  useEffect(() => {
    let styleEl = document.getElementById('lemon-extra-css');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'lemon-extra-css';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = EXTRA_CSS;
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('dir', lang === 'fa' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', lang);
    localStorage.setItem('lemon_lang', JSON.stringify(lang));
  }, [lang]);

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

  useEffect(() => {
    if (!pomoRunning) return;
    const timer = setInterval(() => {
      setPomoSeconds((prev) => {
        if (prev <= 1) {
          setPomoRunning(false);
          if (pomoMode === 'focus') {
            setStudySessions((s) => [{ id: Date.now(), subject: t.pomoSessionName, minutes: 25 }, ...s]);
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
  }, [pomoRunning, pomoMode, t.pomoSessionName]);

  const formatTime = (sec) => {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  const toggleLanguage = () => setLang((prev) => (prev === 'fa' ? 'en' : 'fa'));
  const navigateTo = (tabId) => { setActiveTab(tabId); setDrawerOpen(false); };

  const stats = useMemo(() => {
    const doneTasks = tasks.filter((item) => item.done).length;
    const taskPct = tasks.length ? Math.round((doneTasks / tasks.length) * 100) : 0;
    const doneHabits = habits.filter((h) => h.doneToday).length;
    const habitPct = habits.length ? Math.round((doneHabits / habits.length) * 100) : 0;
    const totalStudy = studySessions.reduce((acc, s) => acc + s.minutes, 0);
    const avgGoal = goals.length ? Math.round(goals.reduce((a, g) => a + g.progress, 0) / goals.length) : 0;
    return { doneTasks, totalTasks: tasks.length, taskPct, doneHabits, totalHabits: habits.length, habitPct, totalStudy, avgGoal };
  }, [tasks, habits, studySessions, goals]);

  // Handlers
  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks([
      { id: Date.now(), title: newTask.trim(), project: 'Lemon', due: `Day ${selectedDay}`, priority: newTaskPriority, done: false },
      ...tasks,
    ]);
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
    setGoals([{ id: Date.now(), title: newGoal.trim(), progress: 0, deadline: newGoalDeadline.trim() || t.noDeadline }, ...goals]);
    setNewGoal('');
    setNewGoalDeadline('');
  };

  const addEvent = () => {
    if (!newEventTitle.trim()) return;
    setEvents([...events, { id: Date.now(), day: selectedDay, title: newEventTitle.trim(), time: newEventTime, color: newEventColor }]);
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
    const ql = q.toLowerCase();
    const pending = tasks.filter((item) => !item.done);
    let reply = '';
    if (lang === 'en') {
      if (ql.includes('plan') || ql.includes('today')) {
        reply = pending.length
          ? `Suggested plan: Start with "${pending[0].title}" using a 25m Pomodoro. You completed ${stats.doneTasks}/${stats.totalTasks} tasks.`
          : 'All tasks are done! Add a new goal or run a focus session.';
      } else {
        reply = `Summary: ${pending.length} pending tasks, ${stats.doneHabits} habits done today, ${stats.totalStudy}m studied, and ${stats.avgGoal}% goal progress.`;
      }
    } else {
      if (q.includes('برنامه') || q.includes('امروز')) {
        reply = pending.length
          ? `پیشنهاد امروز: اول با «${pending[0].title}» شروع کن و یک پومودورو ۲۵ دقیقه‌ای بذار. تا الان ${stats.doneTasks} از ${stats.totalTasks} کار انجام شده.`
          : 'همه کارهای امروزت انجام شده! می‌تونی هدف جدید اضافه کنی یا مطالعه آزاد داشته باشی.';
      } else {
        reply = `وضعیت فعلی: ${pending.length} وظیفه باقی‌مانده، ${stats.doneHabits} عادت امروز، ${stats.totalStudy} دقیقه مطالعه و میانگین پیشرفت اهداف ${stats.avgGoal}٪.`;
      }
    }
    setAiMessages([...aiMessages, { role: 'user', text: q }, { role: 'ai', text: reply }]);
    setAiInput('');
  };

  const filteredTasks = tasks.filter((item) => {
    const matchSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchSearch) return false;
    if (taskFilter === 'active') return !item.done;
    if (taskFilter === 'done') return item.done;
    return true;
  });

  const visibleDays = useMemo(() => {
    if (calView === 'week') {
      const start = Math.max(1, selectedDay - 3);
      return Array.from({ length: 7 }, (_, i) => Math.min(30, start + i));
    }
    if (calView === 'day') return [selectedDay];
    return Array.from({ length: 28 }, (_, i) => i + 1);
  }, [calView, selectedDay]);

  const pomoTotal = pomoMode === 'focus' ? 25 * 60 : 5 * 60;
  const pomoDash = 2 * Math.PI * 88;
  const pomoOffset = pomoDash * (1 - pomoSeconds / pomoTotal);

  // Reusable Tasks Panel (Left column of Reference Design)
  const renderTasksSidePanel = () => (
    <aside className="side-panel">
      <div className="panel-header">
        <div className="panel-title">
          <CheckSquare size={17} style={{ color: 'var(--accent-dark)' }} />
          <span>{t.tasksProjects}</span>
        </div>
        <span className="pill">{stats.doneTasks}/{stats.totalTasks}</span>
      </div>

      <div className="search-box">
        <Search size={15} style={{ color: 'var(--muted)' }} />
        <input
          placeholder={t.searchPlaceholder}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="chips">
        <button className={`chip ${taskFilter === 'all' ? 'active' : ''}`} onClick={() => setTaskFilter('all')}>{t.filterAll}</button>
        <button className={`chip ${taskFilter === 'active' ? 'active' : ''}`} onClick={() => setTaskFilter('active')}>{t.filterActive}</button>
        <button className={`chip ${taskFilter === 'done' ? 'active' : ''}`} onClick={() => setTaskFilter('done')}>{t.filterDone}</button>
      </div>

      <div className="input-row">
        <input
          className="input"
          placeholder={t.taskPlaceholder}
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTask()}
        />
        <button className="btn btn-primary" style={{ padding: '8px 10px' }} onClick={addTask}>
          <Plus size={16} />
        </button>
      </div>

      <div className="task-stack">
        {filteredTasks.map((item) => (
          <div key={item.id} className={`task-card ${item.done ? 'done' : ''}`}>
            <div className="task-top">
              <div className="task-left">
                <button
                  className={`check-btn ${item.done ? 'checked' : ''}`}
                  onClick={() => setTasks(tasks.map((x) => x.id === item.id ? { ...x, done: !x.done } : x))}
                >
                  {item.done && <Check size={12} />}
                </button>
                <span className="task-title">{item.title}</span>
              </div>
              <button
                style={{ border: 'none', background: 'transparent', color: 'var(--muted)', cursor: 'pointer' }}
                onClick={() => setTasks(tasks.filter((x) => x.id !== item.id))}
              >
                <Trash2 size={14} />
              </button>
            </div>
            <div className="task-meta">
              <span className="pill">{item.project || t.projectTag}</span>
              <span>{t.due}: {item.due || 'Today'}</span>
              <span className={`pill ${item.priority}`}>
                <Zap size={10} /> {t.priority[item.priority]}
              </span>
            </div>
          </div>
        ))}
        {filteredTasks.length === 0 && (
          <div style={{ fontSize: 13, color: 'var(--muted)', textAlign: 'center', padding: 16 }}>
            {t.allTasksDone}
          </div>
        )}
      </div>
    </aside>
  );

  // Reusable Calendar + Bottom Analytics Board (Main column of Reference Design)
  const renderCalendarBoard = (showAnalytics = true) => (
    <div className="main-board">
      {/* Top Toolbar */}
      <div className="panel-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <h1 className="page-title">{t.currentMonthLabel}</h1>
          <div className="segmented">
            <button className={`seg-btn ${calView === 'month' ? 'active' : ''}`} onClick={() => setCalView('month')}>{t.month}</button>
            <button className={`seg-btn ${calView === 'week' ? 'active' : ''}`} onClick={() => setCalView('week')}>{t.week}</button>
            <button className={`seg-btn ${calView === 'day' ? 'active' : ''}`} onClick={() => setCalView('day')}>{t.day}</button>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {pomoRunning && (
            <button className="btn btn-primary" onClick={() => navigateTo('study')}>
              <Clock size={14} /> {formatTime(pomoSeconds)}
            </button>
          )}
          <button className="icon-btn" onClick={() => setSelectedDay((d) => Math.max(1, d - 1))}><ChevronRight size={16} /></button>
          <span className="pill">{t.selectedDay}: {selectedDay}</span>
          <button className="icon-btn" onClick={() => setSelectedDay((d) => Math.min(28, d + 1))}><ChevronLeft size={16} /></button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="cal-shell">
        {calView !== 'day' && (
          <div className="cal-weekdays">
            {t.weekdays.map((wd) => (
              <div key={wd} className="cal-weekday">{wd}</div>
            ))}
          </div>
        )}
        <div className="cal-board" style={{ gridTemplateColumns: calView === 'day' ? '1fr' : 'repeat(7, 1fr)' }}>
          {visibleDays.map((day) => {
            const dayEvs = events.filter((e) => e.day === day);
            return (
              <div
                key={day}
                className={`cal-cell ${selectedDay === day ? 'selected' : ''}`}
                onClick={() => setSelectedDay(day)}
              >
                <div className="cal-num">
                  <span>{day}</span>
                  {dayEvs.length > 0 && <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent-dark)' }} />}
                </div>
                {dayEvs.slice(0, calView === 'day' ? 6 : 2).map((ev) => (
                  <div key={ev.id} className={`cal-event-chip ${ev.color || 'accent'}`}>
                    {ev.title}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Event Add for Selected Day */}
      <div className="card" style={{ padding: 12 }}>
        <div className="input-row" style={{ flexWrap: 'wrap' }}>
          <input
            className="input"
            placeholder={`${t.dayEvents} ${selectedDay} — ${t.eventPlaceholder}`}
            value={newEventTitle}
            onChange={(e) => setNewEventTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addEvent()}
          />
          <input className="input" type="time" style={{ maxWidth: 105 }} value={newEventTime} onChange={(e) => setNewEventTime(e.target.value)} />
          <select className="input" style={{ maxWidth: 105 }} value={newEventColor} onChange={(e) => setNewEventColor(e.target.value)}>
            <option value="accent">Lemon</option>
            <option value="info">Blue</option>
            <option value="teal">Teal</option>
            <option value="danger">Alert</option>
          </select>
          <button className="btn btn-primary" onClick={addEvent}>
            <Plus size={15} /> {t.newEvent}
          </button>
        </div>
        {events.filter((e) => e.day === selectedDay).length > 0 && (
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
            {events.filter((e) => e.day === selectedDay).map((ev) => (
              <div key={ev.id} className="pill" style={{ gap: 8, padding: '5px 10px' }}>
                <span>{ev.title} ({ev.time})</span>
                <Trash2 size={12} style={{ cursor: 'pointer' }} onClick={() => setEvents(events.filter((x) => x.id !== ev.id))} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Visual Analytics Strip (Matching Reference Bottom Widgets) */}
      {showAnalytics && (
        <div className="widgets-strip">
          {/* Ring Chart Widget */}
          <div className="widget-card" onClick={() => navigateTo('tasks')}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div className="widget-lbl">{t.tasksDone}</div>
                <div className="widget-val">{stats.taskPct}%</div>
              </div>
              <svg width="46" height="46" viewBox="0 0 46 46">
                <circle cx="23" cy="23" r="18" fill="none" stroke="var(--surface-2)" strokeWidth="5" />
                <circle
                  cx="23" cy="23" r="18" fill="none" stroke="var(--accent)" strokeWidth="5"
                  strokeDasharray={113} strokeDashoffset={113 - (113 * stats.taskPct) / 100}
                  strokeLinecap="round" transform="rotate(-90 23 23)"
                />
              </svg>
            </div>
            <div className="widget-lbl">{stats.doneTasks} / {stats.totalTasks}</div>
          </div>

          {/* Horizontal Bars Widget */}
          <div className="widget-card" onClick={() => navigateTo('habits')}>
            <div className="widget-lbl">{t.habitsToday}</div>
            <div className="widget-val">{stats.doneHabits} / {stats.totalHabits}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <div className="progress-bar"><div className="progress-fill" style={{ width: `${stats.habitPct}%` }} /></div>
              <div className="progress-bar"><div className="progress-fill" style={{ width: `${Math.min(100, stats.habitPct + 20)}%`, background: 'var(--teal)' }} /></div>
            </div>
          </div>

          {/* Wave Sparkline Widget */}
          <div className="widget-card" onClick={() => navigateTo('study')}>
            <div className="widget-lbl">{t.totalStudy}</div>
            <div className="widget-val">{stats.totalStudy} {t.min}</div>
            <svg width="100%" height="28" viewBox="0 0 120 28" preserveAspectRatio="none">
              <path
                d="M0 22 Q 20 8, 40 16 T 80 10 T 120 4"
                fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Goals Bar Sparkline Widget */}
          <div className="widget-card" onClick={() => navigateTo('goals')}>
            <div className="widget-lbl">{t.goalsProgress}</div>
            <div className="widget-val">{stats.avgGoal}%</div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 26 }}>
              {[40, 65, 50, 85, stats.avgGoal || 30].map((v, i) => (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: `${Math.max(20, v)}%`,
                    borderRadius: 4,
                    background: i === 4 ? 'var(--accent)' : 'var(--surface-3)',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="app-shell">
      {/* Desktop Slim Accent Icon Rail (Signature of Reference Design) */}
      <nav className="accent-rail">
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
          <div className="rail-logo" onClick={() => navigateTo('overview')} title="Lemon Planner">
            L
          </div>
          <div className="rail-nav">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  className={`rail-btn ${activeTab === item.id ? 'active' : ''}`}
                  onClick={() => navigateTo(item.id)}
                  title={t.nav[item.id]}
                >
                  <Icon size={20} />
                </button>
              );
            })}
          </div>
        </div>

        <div className="rail-footer">
          <button className="rail-pill" onClick={toggleLanguage} title="Language">
            {lang === 'fa' ? 'EN' : 'فا'}
          </button>
          <button className="rail-btn" onClick={() => setDarkMode(!darkMode)} title="Theme">
            {darkMode ? <Sun size={19} /> : <Moon size={19} />}
          </button>
        </div>
      </nav>

      {/* Main Container */}
      <div className="workspace-wrap">
        {/* Mobile Topbar */}
        <header className="mobile-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button className="icon-btn" onClick={() => setDrawerOpen(true)}><Menu size={19} /></button>
            <span style={{ fontWeight: 800, fontSize: 16 }}>{t.nav[activeTab]}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <button className="icon-btn" style={{ width: 'auto', padding: '0 10px', fontSize: 12, fontWeight: 800 }} onClick={toggleLanguage}>
              <Globe size={14} style={{ marginInlineEnd: 4 }} /> {lang === 'fa' ? 'EN' : 'فا'}
            </button>
            <button className="icon-btn" onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </header>

        {/* Mobile Drawer */}
        {drawerOpen && (
          <>
            <div className="drawer-backdrop" onClick={() => setDrawerOpen(false)} />
            <aside className="drawer">
              <div className="panel-header" style={{ paddingBottom: 12, borderBottom: '1px solid var(--border)', marginBottom: 6 }}>
                <span style={{ fontWeight: 900, fontSize: 17 }}>🍋 Lemon Planner</span>
                <button className="icon-btn" onClick={() => setDrawerOpen(false)}><X size={17} /></button>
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
                    <span>{t.nav[item.id]}</span>
                  </button>
                );
              })}
            </aside>
          </>
        )}

        {/* 1. OVERVIEW (Full Split Layout Matching Reference Image) */}
        {activeTab === 'overview' && (
          <div className="split-board">
            {renderTasksSidePanel()}
            {renderCalendarBoard(true)}
          </div>
        )}

        {/* 2. TASKS & PROJECTS */}
        {activeTab === 'tasks' && (
          <div className="single-board">
            <div className="panel-header">
              <h1 className="page-title"><CheckSquare size={22} style={{ color: 'var(--accent-dark)' }} /> {t.tasksProjects}</h1>
              <div className="chips">
                <button className={`chip ${taskFilter === 'all' ? 'active' : ''}`} onClick={() => setTaskFilter('all')}>{t.filterAll}</button>
                <button className={`chip ${taskFilter === 'active' ? 'active' : ''}`} onClick={() => setTaskFilter('active')}>{t.filterActive}</button>
                <button className={`chip ${taskFilter === 'done' ? 'active' : ''}`} onClick={() => setTaskFilter('done')}>{t.filterDone}</button>
              </div>
            </div>

            <div className="card">
              <div className="input-row" style={{ flexWrap: 'wrap' }}>
                <input
                  className="input"
                  placeholder={t.taskPlaceholder}
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addTask()}
                />
                <select className="input" style={{ maxWidth: 110 }} value={newTaskPriority} onChange={(e) => setNewTaskPriority(e.target.value)}>
                  <option value="high">{t.priority.high}</option>
                  <option value="med">{t.priority.med}</option>
                  <option value="low">{t.priority.low}</option>
                </select>
                <button className="btn btn-primary" onClick={addTask}><Plus size={16} /> {t.newTask}</button>
              </div>
            </div>

            <div className="grid-2">
              {filteredTasks.map((item) => (
                <div key={item.id} className={`task-card ${item.done ? 'done' : ''}`} style={{ padding: 15 }}>
                  <div className="task-top">
                    <div className="task-left">
                      <button
                        className={`check-btn ${item.done ? 'checked' : ''}`}
                        onClick={() => setTasks(tasks.map((x) => x.id === item.id ? { ...x, done: !x.done } : x))}
                      >
                        {item.done && <Check size={12} />}
                      </button>
                      <span className="task-title" style={{ fontSize: 14 }}>{item.title}</span>
                    </div>
                    <button className="icon-btn" onClick={() => setTasks(tasks.filter((x) => x.id !== item.id))}>
                      <Trash2 size={15} />
                    </button>
                  </div>
                  <div className="task-meta">
                    <span className="pill">{item.project || t.projectTag}</span>
                    <span>{t.due}: {item.due || 'Today'}</span>
                    <span className={`pill ${item.priority}`}><Zap size={10} /> {t.priority[item.priority]}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. CALENDAR */}
        {activeTab === 'calendar' && renderCalendarBoard(false)}

        {/* 4. STUDY PLANNER & POMODORO */}
        {activeTab === 'study' && (
          <div className="single-board">
            <h1 className="page-title"><BookOpen size={22} style={{ color: 'var(--accent-dark)' }} /> {t.nav.study}</h1>
            <div className="grid-2">
              <div className="card">
                <div className="panel-header">
                  <span className="panel-title">{t.pomoTitle}</span>
                  <div className="segmented">
                    <button
                      className={`seg-btn ${pomoMode === 'focus' ? 'active' : ''}`}
                      onClick={() => { setPomoRunning(false); setPomoMode('focus'); setPomoSeconds(25 * 60); }}
                    >{t.focus25}</button>
                    <button
                      className={`seg-btn ${pomoMode === 'break' ? 'active' : ''}`}
                      onClick={() => { setPomoRunning(false); setPomoMode('break'); setPomoSeconds(5 * 60); }}
                    >{t.break5}</button>
                  </div>
                </div>
                <div className="pomo-wrap">
                  <div className="pomo-ring-box">
                    <svg width="200" height="200" viewBox="0 0 200 200">
                      <circle cx="100" cy="100" r="88" fill="none" stroke="var(--surface-2)" strokeWidth="10" />
                      <circle
                        cx="100" cy="100" r="88" fill="none" stroke="var(--accent)" strokeWidth="10"
                        strokeDasharray={pomoDash} strokeDashoffset={pomoOffset}
                        strokeLinecap="round" transform="rotate(-90 100 100)"
                      />
                    </svg>
                    <div className="pomo-time">{formatTime(pomoSeconds)}</div>
                  </div>
                  <div style={{ display: 'flex', gap: 10 }}>
                    <button className="btn btn-primary" onClick={() => setPomoRunning(!pomoRunning)}>
                      {pomoRunning ? <><Pause size={16} /> {t.pause}</> : <><Play size={16} /> {t.start}</>}
                    </button>
                    <button
                      className="btn btn-secondary"
                      onClick={() => { setPomoRunning(false); setPomoSeconds(pomoMode === 'focus' ? 25 * 60 : 5 * 60); }}
                    >
                      <RotateCcw size={16} /> {t.reset}
                    </button>
                  </div>
                </div>
              </div>

              <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div className="panel-title">{t.studySessionsTitle}</div>
                <div className="input-row">
                  <input
                    className="input"
                    placeholder={t.subjectPlaceholder}
                    value={newSubject}
                    onChange={(e) => setNewSubject(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addStudySession()}
                  />
                  <button className="btn btn-primary" onClick={addStudySession}><Plus size={16} /></button>
                </div>
                <div className="task-stack">
                  {studySessions.map((s) => (
                    <div key={s.id} className="task-card">
                      <div className="task-top">
                        <span className="task-title">{s.subject}</span>
                        <span className="pill">{s.minutes} {t.min}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 5. HABITS */}
        {activeTab === 'habits' && (
          <div className="single-board">
            <h1 className="page-title"><Flame size={22} style={{ color: 'var(--accent-dark)' }} /> {t.habitsTitle}</h1>
            <div className="card">
              <div className="input-row">
                <input
                  className="input"
                  placeholder={t.habitPlaceholder}
                  value={newHabit}
                  onChange={(e) => setNewHabit(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addHabit()}
                />
                <button className="btn btn-primary" onClick={addHabit}><Plus size={16} /></button>
              </div>
            </div>
            <div className="grid-3">
              {habits.map((h) => (
                <div key={h.id} className={`card ${h.doneToday ? '' : ''}`} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div className="task-top">
                    <div className="task-left">
                      <button className={`check-btn ${h.doneToday ? 'checked' : ''}`} onClick={() => toggleHabit(h.id)}>
                        {h.doneToday && <Check size={12} />}
                      </button>
                      <span style={{ fontWeight: 700, fontSize: 14, textDecoration: h.doneToday ? 'line-through' : 'none', color: h.doneToday ? 'var(--muted)' : 'var(--text)' }}>
                        {h.title}
                      </span>
                    </div>
                    <button className="icon-btn" onClick={() => setHabits(habits.filter((x) => x.id !== h.id))}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <div className="task-meta">
                    <span className="pill">🔥 {t.streak}: {h.streak} {t.days}</span>
                    <div style={{ display: 'flex', gap: 4 }}>
                      {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                        <span
                          key={d}
                          style={{
                            width: 8, height: 8, borderRadius: '50%',
                            background: d <= (h.streak % 8) ? 'var(--accent)' : 'var(--surface-3)',
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. GOALS */}
        {activeTab === 'goals' && (
          <div className="single-board">
            <h1 className="page-title"><Target size={22} style={{ color: 'var(--accent-dark)' }} /> {t.goalsTitle}</h1>
            <div className="card">
              <div className="input-row" style={{ flexWrap: 'wrap' }}>
                <input className="input" placeholder={t.goalPlaceholder} value={newGoal} onChange={(e) => setNewGoal(e.target.value)} />
                <input className="input" placeholder={t.deadlinePlaceholder} style={{ maxWidth: 160 }} value={newGoalDeadline} onChange={(e) => setNewGoalDeadline(e.target.value)} />
                <button className="btn btn-primary" onClick={addGoal}><Plus size={16} /></button>
              </div>
            </div>
            <div className="grid-2">
              {goals.map((g) => (
                <div key={g.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div className="task-top">
                    <span style={{ fontWeight: 800, fontSize: 15 }}>{g.title}</span>
                    <button className="icon-btn" onClick={() => setGoals(goals.filter((x) => x.id !== g.id))}>
                      <Trash2 size={15} />
                    </button>
                  </div>
                  <div className="task-meta">
                    <span className="pill">{t.deadline}: {g.deadline}</span>
                    <strong style={{ color: 'var(--accent-dark)', fontSize: 14 }}>{g.progress}%</strong>
                  </div>
                  <div className="progress-bar"><div className="progress-fill" style={{ width: `${g.progress}%` }} /></div>
                  <input
                    type="range" min="0" max="100" value={g.progress}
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
          <div className="single-board">
            <h1 className="page-title"><BarChart3 size={22} style={{ color: 'var(--accent-dark)' }} /> {t.reportsTitle}</h1>
            <div className="widgets-strip">
              <div className="widget-card"><div className="widget-lbl">{t.tasksCompletion}</div><div className="widget-val">{stats.taskPct}%</div><div className="progress-bar"><div className="progress-fill" style={{ width: `${stats.taskPct}%` }} /></div></div>
              <div className="widget-card"><div className="widget-lbl">{t.habitsCompletion}</div><div className="widget-val">{stats.habitPct}%</div><div className="progress-bar"><div className="progress-fill" style={{ width: `${stats.habitPct}%`, background: 'var(--teal)' }} /></div></div>
              <div className="widget-card"><div className="widget-lbl">{t.avgGoals}</div><div className="widget-val">{stats.avgGoal}%</div><div className="progress-bar"><div className="progress-fill" style={{ width: `${stats.avgGoal}%`, background: 'var(--info)' }} /></div></div>
              <div className="widget-card"><div className="widget-lbl">{t.totalStudyLogged}</div><div className="widget-val">{stats.totalStudy} {t.min}</div><span className="pill">Pomodoro</span></div>
            </div>
          </div>
        )}

        {/* 8. SETTINGS */}
        {activeTab === 'settings' && (
          <div className="single-board">
            <h1 className="page-title"><Settings size={22} style={{ color: 'var(--accent-dark)' }} /> {t.settingsTitle}</h1>
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="task-card" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <div className="task-left"><User size={18} /> <span>{t.username}</span></div>
                <input className="input" style={{ maxWidth: 180 }} value={userName} onChange={(e) => setUserName(e.target.value)} />
              </div>
              <div className="task-card" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <div className="task-left"><Globe size={18} /> <span>{t.language}</span></div>
                <button className="btn btn-primary" onClick={toggleLanguage}>
                  {lang === 'fa' ? 'فارسی → English' : 'English → فارسی'}
                </button>
              </div>
              <div className="task-card" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <div className="task-left">{darkMode ? <Moon size={18} /> : <Sun size={18} />} <span>{t.darkMode}</span></div>
                <button className="btn btn-secondary" onClick={() => setDarkMode(!darkMode)}>{darkMode ? t.on : t.off}</button>
              </div>
              <div className="task-card" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <div className="task-left"><Cloud size={18} /> <span>{t.cloudSync}</span></div>
                <button className="btn btn-secondary" onClick={() => setCloudSync(!cloudSync)}>{cloudSync ? t.active : t.inactive}</button>
              </div>
              <div className="task-card" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <div className="task-left"><Bell size={18} /> <span>{t.reminders}</span></div>
                <button className="btn btn-secondary" onClick={() => setRemindersOn(!remindersOn)}>{remindersOn ? t.active : t.inactive}</button>
              </div>
              <button
                className="btn btn-danger"
                style={{ alignSelf: 'flex-start', marginTop: 6 }}
                onClick={() => {
                  setTasks(INITIAL_DATA.tasks);
                  setHabits(INITIAL_DATA.habits);
                  setGoals(INITIAL_DATA.goals);
                  setEvents(INITIAL_DATA.events);
                  setStudySessions(INITIAL_DATA.studySessions);
                }}
              >
                {t.resetSample}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Floating AI Assistant */}
      <button className="fab-ai" onClick={() => setAiOpen(true)} aria-label="AI Assistant">
        <Sparkles size={22} />
      </button>

      {/* AI Modal */}
      {aiOpen && (
        <div className="modal-backdrop" onClick={() => setAiOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="panel-header">
              <span className="panel-title"><Sparkles size={18} style={{ color: 'var(--accent-dark)' }} /> {t.aiTitle}</span>
              <button className="icon-btn" onClick={() => setAiOpen(false)}><X size={16} /></button>
            </div>
            <div className="chat-log">
              {aiMessages.map((m, idx) => (
                <div key={idx} className={`chat-msg ${m.role}`}>{m.text}</div>
              ))}
            </div>
            <div className="input-row">
              <input
                className="input"
                placeholder={t.aiPlaceholder}
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAiSend()}
              />
              <button className="btn btn-primary" onClick={handleAiSend}><Send size={15} /></button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation */}
      <nav className="bottom-nav">
        {[
          { id: 'overview', icon: LayoutDashboard },
          { id: 'calendar', icon: Calendar },
          { id: 'tasks', icon: CheckSquare },
          { id: 'study', icon: BookOpen },
          { id: 'habits', icon: Flame },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`bottom-btn ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => navigateTo(item.id)}
            >
              <Icon size={20} />
              <span>{t.bottom[item.id]}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
