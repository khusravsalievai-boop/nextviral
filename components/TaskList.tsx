'use client';

import { Task, Priority } from '@/lib/types';
import { getTodayString } from '@/lib/storage';
import TaskItem from './TaskItem';
import { ClipboardList } from 'lucide-react';

interface Props {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  filter: 'today' | 'all';
}

export default function TaskList({ tasks, onToggle, onDelete, filter }: Props) {
  const today = getTodayString();

  const visible = filter === 'today'
    ? tasks.filter(t => t.date === today)
    : tasks;

  const PRIORITY_ORDER: Record<Priority, number> = { high: 0, medium: 1, low: 2 };

  const pending = visible
    .filter(t => !t.completed)
    .sort((a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]);

  const done = visible
    .filter(t => t.completed)
    .sort((a, b) => (b.completedAt ?? '').localeCompare(a.completedAt ?? ''));

  if (visible.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-slate-600">
        <ClipboardList size={40} strokeWidth={1.2} className="mb-3 text-slate-700" />
        <p className="text-sm">Нет задач</p>
        <p className="text-xs mt-1">Добавьте первую задачу выше</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {pending.map(t => (
        <TaskItem key={t.id} task={t} onToggle={onToggle} onDelete={onDelete} />
      ))}

      {done.length > 0 && pending.length > 0 && (
        <div className="flex items-center gap-2 my-1">
          <div className="flex-1 h-px bg-white/5" />
          <span className="text-xs text-slate-600">Выполнено ({done.length})</span>
          <div className="flex-1 h-px bg-white/5" />
        </div>
      )}

      {done.map(t => (
        <TaskItem key={t.id} task={t} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </div>
  );
}
