import { Task } from './types';

const TASKS_KEY = 'nextviral_tasks';

export function loadTasks(): Task[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(TASKS_KEY);
    if (!raw) return [];
    const tasks: Task[] = JSON.parse(raw);
    const today = getTodayString();
    let dirty = false;
    const refreshed = tasks.map(t => {
      // Migrate old tasks that lack the recurring field
      if (t.recurring === undefined) {
        dirty = true;
        return { ...t, recurring: false };
      }
      // Reset recurring tasks that haven't been reset today
      if (t.recurring && t.date !== today) {
        dirty = true;
        return { ...t, completed: false, completedAt: undefined, date: today };
      }
      return t;
    });
    if (dirty) localStorage.setItem(TASKS_KEY, JSON.stringify(refreshed));
    return refreshed;
  } catch {
    return [];
  }
}

export function saveTasks(tasks: Task[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
}

export function getTodayString(): string {
  return new Date().toISOString().split('T')[0];
}

export function getWeekDates(): string[] {
  const today = new Date();
  const day = today.getDay(); // 0=Sun, 1=Mon...
  const monday = new Date(today);
  monday.setDate(today.getDate() - ((day + 6) % 7));

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d.toISOString().split('T')[0];
  });
}

export function formatDate(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' });
}

export function getDayLabel(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('ru-RU', { weekday: 'short' }).slice(0, 2).toUpperCase();
}
