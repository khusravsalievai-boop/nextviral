'use client';

import { useState } from 'react';
import { Check, Trash2, Flag, RefreshCw } from 'lucide-react';
import { Task } from '@/lib/types';

interface Props {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const PRIORITY_COLORS = {
  low: 'bg-emerald-500/20 border-emerald-500/30',
  medium: 'bg-amber-500/20 border-amber-500/30',
  high: 'bg-rose-500/20 border-rose-500/30',
};

const PRIORITY_DOT = {
  low: 'bg-emerald-400',
  medium: 'bg-amber-400',
  high: 'bg-rose-400',
};

export default function TaskItem({ task, onToggle, onDelete }: Props) {
  const [removing, setRemoving] = useState(false);

  const handleDelete = () => {
    setRemoving(true);
    setTimeout(() => onDelete(task.id), 200);
  };

  return (
    <div
      className={`glass glass-hover rounded-xl px-4 py-3 flex items-center gap-3 group transition-all duration-200 ${
        removing ? 'task-exit' : 'task-enter'
      }`}
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggle(task.id)}
        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all duration-200 ${
          task.completed
            ? 'bg-violet-500 border-violet-500'
            : 'border-slate-600 hover:border-violet-400'
        }`}
      >
        {task.completed && <Check size={11} strokeWidth={3} className="text-white" />}
      </button>

      {/* Priority dot */}
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${PRIORITY_DOT[task.priority]}`} />

      {/* Text */}
      <span
        className={`flex-1 text-sm transition-all duration-200 ${
          task.completed ? 'line-through text-slate-500' : 'text-slate-200'
        }`}
      >
        {task.text}
      </span>

      {/* Recurring badge — always visible */}
      {task.recurring && (
        <span className="shrink-0 flex items-center gap-1 text-xs text-sky-400 bg-sky-500/10 border border-sky-500/20 px-1.5 py-0.5 rounded-md">
          <RefreshCw size={9} />
          Ежедн.
        </span>
      )}

      {/* Priority badge */}
      <span className={`hidden group-hover:inline-flex text-xs px-1.5 py-0.5 rounded-md border ${PRIORITY_COLORS[task.priority]} text-slate-300`}>
        <Flag size={10} className="mr-1 mt-px" />
        {task.priority === 'low' ? 'Низк' : task.priority === 'medium' ? 'Сред' : 'Выс'}
      </span>

      {/* Delete */}
      <button
        onClick={handleDelete}
        className="opacity-0 group-hover:opacity-100 transition-opacity duration-150 text-slate-500 hover:text-rose-400"
      >
        <Trash2 size={15} />
      </button>
    </div>
  );
}
