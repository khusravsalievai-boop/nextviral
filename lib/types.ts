export type Priority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  priority: Priority;
  recurring: boolean;
  createdAt: string; // ISO date string
  completedAt?: string;
  date: string; // YYYY-MM-DD — for recurring tasks this tracks last-reset date
}

export interface DayRecord {
  date: string; // YYYY-MM-DD
  total: number;
  completed: number;
}
