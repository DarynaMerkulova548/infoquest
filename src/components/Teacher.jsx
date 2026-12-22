import React, { useState } from 'react';
import { Download, LogOut, Trash2 } from 'lucide-react';
import { exportResultsToCSV } from '../utils/storage.js';

export default function Teacher({ results, onClearResults, onLogout }) {
  const [gradeFilter, setGradeFilter] = useState('all');

  const filtered = gradeFilter === 'all' ? results : results.filter((r) => String(r.grade) === gradeFilter);

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div>
          <h1 className="text-xl font-bold">Кабінет вчителя</h1>
          <p className="text-xs text-slate-500">Електронний журнал (збережено локально у браузері)</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => exportResultsToCSV(filtered)}
            disabled={filtered.length === 0}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-xs font-semibold transition"
          >
            <Download className="w-4 h-4" /> Експорт у CSV
          </button>
          <button
            onClick={onClearResults}
            disabled={results.length === 0}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-rose-200 dark:border-rose-800 text-rose-600 text-xs font-semibold hover:bg-rose-50 dark:hover:bg-rose-950/40 disabled:opacity-40 transition"
          >
            <Trash2 className="w-4 h-4" /> Очистити
          </button>
          <button
            onClick={onLogout}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium"
          >
            <LogOut className="w-4 h-4" /> Вийти
          </button>
        </div>
      </header>

      <div className="flex gap-2">
        {[['all', 'Усі класи'], ['9', '9 клас'], ['10', '10 клас'], ['11', '11 клас']].map(([val, label]) => (
          <button
            key={val}
            onClick={() => setGradeFilter(val)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition ${
              gradeFilter === val
                ? 'bg-indigo-600 text-white'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 dark:border-slate-800 text-xs uppercase text-slate-500">
            <tr>
              <th className="p-4">Дата і час</th>
              <th className="p-4">Учень</th>
              <th className="p-4">Клас</th>
              <th className="p-4">Тема</th>
              <th className="p-4">Результат</th>
              <th className="p-4">Оцінка</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-8 text-center text-slate-400 text-sm">
                  Поки немає жодного пройденого уроку.
                </td>
              </tr>
            ) : (
              filtered.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="p-4 text-xs text-slate-500 whitespace-nowrap">{r.date}</td>
                  <td className="p-4 font-medium">{r.studentName}</td>
                  <td className="p-4">{r.grade}</td>
                  <td className="p-4">{r.topicTitle}</td>
                  <td className="p-4 text-xs">
                    {r.correct}/{r.total} ({r.percent}%)
                  </td>
                  <td className="p-4 font-bold text-indigo-600 dark:text-indigo-400">{r.mark12} / 12</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}