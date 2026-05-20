'use client';

import { Task } from '@/lib/types';
import { getWeekDates, getDayLabel, getTodayString } from '@/lib/storage';

interface Props {
  tasks: Task[];
}

export default function WeeklyChart({ tasks }: Props) {
  const weekDates = getWeekDates();
  const today = getTodayString();

  const days = weekDates.map(date => {
    const dayTasks = tasks.filter(t => t.date === date);
    const total = dayTasks.length;
    const done = dayTasks.filter(t => t.completed).length;
    const pct = total === 0 ? 0 : Math.round((done / total) * 100);
    return { date, total, done, pct, label: getDayLabel(date) };
  });

  const weekTotal = days.reduce((a, d) => a + d.total, 0);
  const weekDone = days.reduce((a, d) => a + d.done, 0);
  const weekPct = weekTotal === 0 ? 0 : Math.round((weekDone / weekTotal) * 100);

  const maxTotal = Math.max(...days.map(d => d.total), 1);

  return (
    <div className="glass rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-sm font-semibold text-slate-200">Динамика недели</h2>
          <p className="text-xs text-slate-500 mt-0.5">Пн — Вс</p>
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold text-violet-400">{weekPct}%</span>
          <p className="text-xs text-slate-500">{weekDone}/{weekTotal} задач</p>
        </div>
      </div>

      {/* Bar chart */}
      <div className="flex items-end gap-2 h-28">
        {days.map(d => {
          const isToday = d.date === today;
          const isFuture = d.date > today;
          const barHeight = d.total === 0 ? 4 : Math.max(8, (d.total / maxTotal) * 96);
          const doneHeight = d.total === 0 ? 0 : (d.done / d.total) * barHeight;

          return (
            <div key={d.date} className="flex-1 flex flex-col items-center gap-1.5">
              {/* Percentage label */}
              <span className={`text-xs font-medium ${isToday ? 'text-violet-300' : 'text-slate-500'}`}>
                {d.total > 0 ? `${d.pct}%` : ''}
              </span>

              {/* Bar */}
              <div
                className="w-full rounded-t-lg relative overflow-hidden"
                style={{ height: `${Math.max(barHeight, 4)}px`, background: 'rgba(255,255,255,0.05)' }}
                title={`${d.done}/${d.total} задач`}
              >
                {/* Completed portion */}
                <div
                  className="absolute bottom-0 w-full rounded-t-lg transition-all duration-700 ease-out"
                  style={{
                    height: `${doneHeight}px`,
                    background: isFuture
                      ? 'rgba(255,255,255,0.05)'
                      : isToday
                      ? 'linear-gradient(180deg, #a78bfa, #7c3aed)'
                      : d.pct === 100
                      ? 'linear-gradient(180deg, #34d399, #10b981)'
                      : 'linear-gradient(180deg, #8b5cf6, #6d28d9)',
                  }}
                />
                {/* Today glow ring */}
                {isToday && (
                  <div className="absolute inset-0 border border-violet-400/40 rounded-t-lg" />
                )}
              </div>

              {/* Day label */}
              <span
                className={`text-xs font-medium ${
                  isToday ? 'text-violet-300' : isFuture ? 'text-slate-600' : 'text-slate-500'
                }`}
              >
                {d.label}
              </span>

              {/* Today dot */}
              {isToday && (
                <span className="w-1 h-1 rounded-full bg-violet-400" />
              )}
            </div>
          );
        })}
      </div>

      {/* Weekly summary strip */}
      {weekTotal > 0 && (
        <div className="mt-4 pt-4 border-t border-white/5">
          <div className="flex justify-between text-xs text-slate-500 mb-1.5">
            <span>Прогресс недели</span>
            <span>{weekDone} выполнено</span>
          </div>
          <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${weekPct}%`,
                background: weekPct === 100
                  ? 'linear-gradient(90deg, #10b981, #34d399)'
                  : 'linear-gradient(90deg, #7c3aed, #a78bfa)',
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
