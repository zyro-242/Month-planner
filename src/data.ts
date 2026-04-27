import type { MonthData, DailyData, WeeklyData, Habit } from './types';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const DAY_EMOJIS = ['🍉', '🍐', '🍎', '🍋', '🍇', '🍓', '🍊']; // Sun–Sat

const SHORT_MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

/**
 * Get total days in a given month (0-indexed month).
 */
function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

/**
 * Split the month into calendar weeks (Mon–Sun).
 * Each week is an array of Date objects (up to 7).
 * Only days actually in the target month are included.
 */
function getWeeksOfMonth(year: number, month: number): Date[][] {
  const totalDays = getDaysInMonth(year, month);
  const weeks: Date[][] = [];
  let currentWeek: Date[] = [];

  for (let day = 1; day <= totalDays; day++) {
    const date = new Date(year, month, day);
    const dow = date.getDay(); // 0=Sun

    currentWeek.push(date);

    // End week on Sunday (dow === 0) or last day of month
    if (dow === 0 || day === totalDays) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }

  return weeks;
}

/**
 * Generate a default MonthData for the given year/month.
 */
export function generateMonthData(year: number, month: number): MonthData {
  const daysInMonth = getDaysInMonth(year, month);
  const calendarWeeks = getWeeksOfMonth(year, month);

  const weeks: WeeklyData[] = calendarWeeks.map((weekDates, wIdx) => {
    const days: DailyData[] = weekDates.map((date) => {
      const dow = date.getDay();
      const dayNum = date.getDate();
      return {
        id: `w${wIdx}-d${dayNum}`,
        dayName: DAY_NAMES[dow],
        dateLabel: `${SHORT_MONTHS[month]} ${dayNum}`,
        emoji: DAY_EMOJIS[dow],
        tasks: [],
      };
    });

    return {
      id: `w${wIdx}`,
      name: `Week ${wIdx + 1}`,
      days,
    };
  });

  const habits: Habit[] = [
    { id: 'h1', title: 'Đọc sách 30p', checks: Array(daysInMonth).fill(false) },
    { id: 'h2', title: 'Thức dậy 6:00', checks: Array(daysInMonth).fill(false) },
    { id: 'h3', title: 'Workout (15 mins)', checks: Array(daysInMonth).fill(false) },
  ];

  return {
    year,
    month,
    name: MONTH_NAMES[month],
    daysInMonth,
    goals: [
      { id: 'g1', title: 'Hoàn thành đồ án cuối kỳ', type: 'priority', completed: false },
      { id: 'g2', title: 'Học xong khóa React UI', type: 'priority', completed: false },
      { id: 'g3', title: 'Tiết kiệm 500k', type: 'regular', completed: false },
      { id: 'g4', title: 'Đọc 2 cuốn sách', type: 'regular', completed: false },
    ],
    habits,
    weeks,
  };
}

// --------------- localStorage helpers ---------------

const STORAGE_KEY = 'study-planner-data';

/**
 * Try to load month data from localStorage.
 * Returns null if nothing saved or if the saved month differs from the current month.
 */
export function loadFromStorage(): MonthData | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: MonthData = JSON.parse(raw);
    // Validate it belongs to the current month
    const now = new Date();
    if (parsed.year === now.getFullYear() && parsed.month === now.getMonth()) {
      return parsed;
    }
    // Different month — discard old data
    return null;
  } catch {
    return null;
  }
}

export function saveToStorage(data: MonthData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // silently fail (e.g. storage full)
  }
}

/**
 * Get initial month data: load from storage or generate fresh for today's month.
 */
export function getInitialMonthData(): MonthData {
  const saved = loadFromStorage();
  if (saved) return saved;

  const now = new Date();
  return generateMonthData(now.getFullYear(), now.getMonth());
}

/**
 * Returns the day.id for the current physical day if it exists within the provided monthData.
 */
export function getCurrentDayId(monthData: MonthData): string | null {
  const now = new Date();
  if (now.getFullYear() !== monthData.year || now.getMonth() !== monthData.month) return null;
  const todayNum = now.getDate();
  for (const week of monthData.weeks) {
    for (const day of week.days) {
      const dayNum = parseInt(day.dateLabel.split(' ')[1]);
      if (dayNum === todayNum) return day.id;
    }
  }
  return null;
}
