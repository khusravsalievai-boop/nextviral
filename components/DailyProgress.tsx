'use client';

import { Task } from '@/lib/types';
import { getTodayString } from '@/lib/storage';
import { CheckCircle2, Circle, Flame, Target } from 'lucide-react';

interface Props {
  tasks: Task[];
}

export default function DailyProgress({ tasks }: Props) {
  const today = getTodayString();
  const todayTasks = tasks.filter(t => t.date === today);
  const total = todayTasks.length;
  const done = todayTasks.filter(t => t.completed).length;
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);

  const high = todayTasks.filter(t => t.priority === 'high' && t.completed).length;
  const highTotal = todayTasks.filter(t => t.priority === 'high').length;

  const getMessage = () => {
    if (total === 0) return 'Добавьте первую задачу на сегодня';
    if (pct === 100) return '🎉 Все задачи выполнены! Отличный день!';
    if (pct >= 75) return 'Почти у цели, продолжай!';
    if (pct >= 50) return 'Половина пути позади!';
    if (pct >= 25) return 'Хорошее начало, не останавливайся!';
    return 'Начни с малого — сделай первый шаг!';
  };

  const circumference = 2 * Math.PI * 36;
  const strokeDash = (pct / 100) * circumference;

  return (
    <div className="glass rounded-2xl p-5">
      <div className="flex items-center gap-5">
        {/* Circle progress */}
        <div className="relative w-24 h-24 shrink-0">
          <svg className="w-24 h-24 -rotate-90" viewBox="0 0 80 80">
            <circle cx="40" cy="40" r="36" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
            <circle
              cx="40" cy="40" r="36"
              fill="none"
              stroke={pct === 100 ? '#10b981' : '#8b5cf6'}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={`${strokeDash} ${circumference}`}
              className="transition-all duration-700 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xl font-bold text-slate-100">{pct}%</span>
          </div>
        </div>

        {/* Stats */}
        <div className="flex-1 min-w-0">
          <p className="text-xs text-slate-400 mb-1">Сегодня</p>
          <p className="text-sm text-slate-200 font-medium mb-3 leading-snug">{getMessage()}</p>

          <div className="flex gap-3">
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <CheckCircle2 size={13} className="text-violet-400" />
              <span>{done}/{total} задач</span>
            </div>
            {highTotal > 0 && (
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <Flame size={13} className="text-rose-400" />
                <span>{high}/{highTotal} важных</span>
              </div>
            )}
            {total > 0 && (
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <Target size={13} className="text-amber-400" />
                <span>{total - done} осталось</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Linear bar */}
      {total > 0 && (
        <div className="mt-4">
          <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700 ease-out"
              style={{
                width: `${pct}%`,
                background: pct === 100
                  ? 'linear-gradient(90deg, #10b981, #34d399)'
                  : 'linear-gradient(90deg, #7c3aed, #8b5cf6, #a78bfa)',
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
