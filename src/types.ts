export type TaskType = 'priority' | 'regular';

export interface Task {
  id: string;
  title: string;
  type: TaskType;
  completed: boolean;
}

export interface DailyData {
  id: string;
  dayName: string;
  dateLabel: string; // e.g. "Apr 1"
  emoji: string;
  tasks: Task[];
}

export interface WeeklyData {
  id: string;
  name: string;
  days: DailyData[];
}

export interface MonthlyGoal {
  id: string;
  title: string;
  type: TaskType;
  completed: boolean;
}

export interface Habit {
  id: string;
  title: string;
  checks: boolean[]; // length = daysInMonth
}

export interface MonthData {
  year: number;
  month: number; // 0-indexed (0=Jan, 11=Dec)
  name: string;
  daysInMonth: number;
  goals: MonthlyGoal[];
  habits: Habit[];
  weeks: WeeklyData[];
}
