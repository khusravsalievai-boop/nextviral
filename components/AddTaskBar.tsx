'use client';

import { useState, useRef } from 'react';
import { Plus, RefreshCw, Minus } from 'lucide-react';
import { Priority } from '@/lib/types';

interface Props {
  onAdd: (text: string, priority: Priority, recurring: boolean) => void;
}

const PRIORITIES: { value: Priority; label: string; color: string }[] = [
  { value: 'low', label: 'Низкий', color: 'text-emerald-400' },
  { value: 'medium', label: 'Средний', color: 'text-amber-400' },
  { value: 'high', label: 'Высокий', color: 'text-rose-400' },
];

export default function AddTaskBar({ onAdd }: Props) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [recurring, setRecurring] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const submit = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed, priority, recurring);
    setText('');
    inputRef.current?.focus();
  };

  return (
    <div className="glass rounded-2xl p-4 flex flex-col gap-3">
      {/* Input row */}
      <div className="flex gap-2">
        <input
          ref={inputRef}
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && submit()}
          placeholder="Добавить задачу…"
          className="flex-1 bg-transparent outline-none text-slate-200 placeholder-slate-500 text-sm"
        />
        <button
          onClick={submit}
          disabled={!text.trim()}
          className="w-8 h-8 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-all duration-150 shrink-0"
        >
          <Plus size={16} />
        </button>
      </div>

      {/* Priority + recurring row */}
      <div className="flex gap-2">
        {/* Priorities */}
        <div className="flex gap-1.5 flex-1">
          {PRIORITIES.map(p => (
            <button
              key={p.value}
              onClick={() => setPriority(p.value)}
              className={`flex-1 py-1 rounded-lg text-xs font-medium transition-all duration-150 border ${
                priority === p.value
                  ? 'bg-white/10 border-white/20 ' + p.color
                  : 'bg-transparent border-transparent text-slate-500 hover:text-slate-400'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Recurring toggle */}
        <button
          onClick={() => setRecurring(r => !r)}
          title={recurring ? 'Ежедневная задача' : 'Разовая задача'}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border transition-all duration-150 ${
            recurring
              ? 'bg-sky-500/15 border-sky-500/30 text-sky-300'
              : 'bg-transparent border-transparent text-slate-500 hover:text-slate-400 hover:border-white/10'
          }`}
        >
          {recurring ? <RefreshCw size={11} className="shrink-0" /> : <Minus size={11} className="shrink-0" />}
          {recurring ? 'Ежедн.' : 'Разовая'}
        </button>
      </div>
    </div>
  );
}
