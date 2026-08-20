import React, { useState } from 'react';
import { CheckCircle, Circle, CalendarCheck, ClipboardList } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function TasksView() {
  const { patientProfile } = useApp();
  const initialTasks = [
    { id: 't1', title: `Measure fasting glucose for ${patientProfile.name}`, due: 'Today 07:30', done: false },
    { id: 't2', title: 'Take 500mg Metformin after breakfast', due: 'Today 08:00', done: false },
    { id: 't3', title: 'Log last meal (Injera + Misir Wat)', due: 'Today 12:30', done: false },
    { id: 't4', title: '30-minute walk', due: 'Today 18:00', done: false }
  ];

  const [tasks, setTasks] = useState(initialTasks);

  const toggle = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  return (
    <div className="backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-2xl p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <ClipboardList className="w-5 h-5 text-emerald-300" />
          <h2 className="text-lg font-extrabold text-white">Today's Tasks</h2>
        </div>
        <span className="text-xs text-slate-400">{tasks.filter(t => !t.done).length} remaining</span>
      </div>

      <ul className="space-y-2">
        {tasks.map(task => (
          <li key={task.id} className={`p-3 rounded-xl flex items-center justify-between border ${task.done ? 'bg-emerald-900/20 border-emerald-500/20' : 'bg-slate-950/40 border-white/5'}`}>
            <div className="flex items-start gap-3 min-w-0">
              <button onClick={() => toggle(task.id)} className="shrink-0">
                {task.done ? <CheckCircle className="w-5 h-5 text-emerald-400" /> : <Circle className="w-5 h-5 text-slate-400" />}
              </button>
              <div className="min-w-0">
                <div className={`text-sm font-bold ${task.done ? 'text-emerald-200 line-through' : 'text-slate-100'}`}>{task.title}</div>
                <div className="text-[11px] text-slate-400">Due: {task.due}</div>
              </div>
            </div>
            <div className="text-[11px] text-slate-400 flex items-center gap-2">
              <CalendarCheck className="w-4 h-4" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
