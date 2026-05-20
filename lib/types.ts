export type Priority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  priority: Priority;
  createdAt: string; // ISO date string
  completedAt?: string;
  date: string; // YYYY-MM-DD
}

export interface DayRecord {
  date: string; // YYYY-MM-DD
  total: number;
  completed: number;
}
