'use client';

import { useState, useEffect, useCallback } from 'react';
import { Task, Priority } from '@/lib/types';
import { loadTasks, saveTasks, getTodayString } from '@/lib/storage';
import AddTaskBar from '@/components/AddTaskBar';
import TaskList from '@/components/TaskList';
import DailyProgress from '@/components/DailyProgress';
import WeeklyChart from '@/components/WeeklyChart';
import { CalendarDays, ListTodo, LayoutDashboard } from 'lucide-react';

type Tab = 'today' | 'week' | 'all';

function generateId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [tab, setTab] = useState<Tab>('today');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTasks(loadTasks());
    setMounted(true);
  }, []);

  const persist = useCallback((next: Task[]) => {
    setTasks(next);
    saveTasks(next);
  }, []);

  const addTask = (text: string, priority: Priority, recurring: boolean) => {
    const task: Task = {
      id: generateId(),
      text,
      completed: false,
      priority,
      recurring,
      createdAt: new Date().toISOString(),
      date: getTodayString(),
    };
    persist([task, ...tasks]);
  };

  const toggleTask = (id: string) => {
    persist(tasks.map(t =>
      t.id === id
        ? { ...t, completed: !t.completed, completedAt: !t.completed ? new Date().toISOString() : undefined }
        : t
    ));
  };

  const deleteTask = (id: string) => {
    persist(tasks.filter(t => t.id !== id));
  };

  const today = getTodayString();
  const todayCount = tasks.filter(t => t.date === today).length;

  const TABS: { key: Tab; label: string; icon: React.ReactNode }[] = [
    { key: 'today', label: 'Сегодня', icon: <ListTodo size={15} /> },
    { key: 'week', label: 'Неделя', icon: <CalendarDays size={15} /> },
    { key: 'all', label: 'Все', icon: <LayoutDashboard size={15} /> },
  ];

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-6 h-6 rounded-full border-2 border-violet-500 border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div
      className="min-h-screen"
      style={{
        background: 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(120,60,250,0.15), transparent), #0f0f1a',
      }}
    >
      <div className="max-w-md mx-auto px-4 py-8 flex flex-col gap-5">
        {/* Header */}
        <div className="flex items-end justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-100 tracking-tight">TaskFlow</h1>
            <p className="text-xs text-slate-500 mt-0.5">
              {new Date().toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' })}
            </p>
          </div>
          {todayCount > 0 && (
            <span className="text-xs text-violet-300 bg-violet-500/15 border border-violet-500/20 px-2.5 py-1 rounded-full">
              {todayCount} задач сегодня
            </span>
          )}
        </div>

        {/* Daily progress */}
        <DailyProgress tasks={tasks} />

        {/* Tabs */}
        <div className="flex gap-1 glass rounded-xl p-1">
          {TABS.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium transition-all duration-200 ${
                tab === t.key
                  ? 'bg-violet-600 text-white shadow-lg shadow-violet-900/40'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>

        {/* Weekly view */}
        {tab === 'week' && <WeeklyChart tasks={tasks} />}

        {/* Add task (only on today/all tabs) */}
        {tab !== 'week' && (
          <AddTaskBar onAdd={addTask} />
        )}

        {/* Task list */}
        {tab !== 'week' && (
          <TaskList
            tasks={tasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            filter={tab === 'today' ? 'today' : 'all'}
          />
        )}

        {/* Week view also shows add task */}
        {tab === 'week' && (
          <AddTaskBar onAdd={addTask} />
        )}
      </div>
    </div>
  );
}
