import React, { useState } from 'react';
import { GraduationCap, ShieldCheck } from 'lucide-react';
import { TEACHER_PIN } from '../config.js';
import Avatar from './Avatar.jsx';

const HAIR_COLORS = ['#3b2f2f', '#1e293b', '#92400e', '#d97706', '#dc2626'];
const OUTFIT_COLORS = ['#4f46e5', '#0284c7', '#059669', '#e11d48', '#7c3aed'];

export default function Login({ onStudentLogin, onTeacherLogin }) {
  const [tab, setTab] = useState('student');
  const [name, setName] = useState('');
  const [grade, setGrade] = useState(9);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [avatar, setAvatar] = useState({
    gender: 'girl',
    hairColor: HAIR_COLORS[0],
    outfitColor: OUTFIT_COLORS[0],
    accessory: 'none',
  });

  const submitStudent = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Введіть прізвище та ім’я.');
      return;
    }
    onStudentLogin({
      name: name.trim(),
      grade: Number(grade),
      avatar,
      xp: 0,
      coins: 0,
      level: 1,
      streak: 0,
      completedTopics: [],
    });
  };

  const submitTeacher = (e) => {
    e.preventDefault();
    if (pin !== TEACHER_PIN) {
      setError('Невірний PIN-код (підказка: 1234).');
      return;
    }
    onTeacherLogin();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold tracking-tight">InfoQuest</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Інтерактивна інформатика для 9–11 класів</p>
        </div>

        <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 mb-6">
          <button
            onClick={() => { setTab('student'); setError(''); }}
            className={`flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition ${
              tab === 'student' ? 'bg-white dark:bg-slate-700 shadow-sm text-indigo-600 dark:text-indigo-300' : 'text-slate-500'
            }`}
          >
            <GraduationCap className="w-4 h-4" /> Учень
          </button>
          <button
            onClick={() => { setTab('teacher'); setError(''); }}
            className={`flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition ${
              tab === 'teacher' ? 'bg-white dark:bg-slate-700 shadow-sm text-indigo-600 dark:text-indigo-300' : 'text-slate-500'
            }`}
          >
            <ShieldCheck className="w-4 h-4" /> Вчитель
          </button>
        </div>

        {tab === 'student' ? (
          <form onSubmit={submitStudent} className="space-y-4">
            <div className="flex flex-col items-center gap-3">
              <Avatar config={avatar} size={88} />
              <div className="flex gap-2">
                {[['girl', 'Дівчинка'], ['boy', 'Хлопчик']].map(([g, label]) => (
                  <button
                    type="button"
                    key={g}
                    onClick={() => setAvatar({ ...avatar, gender: g })}
                    className={`px-3 py-1 text-xs rounded-full border transition ${
                      avatar.gender === g
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <p className="mb-1 text-slate-500">Волосся</p>
                <div className="flex gap-1.5">
                  {HAIR_COLORS.map((c) => (
                    <button
                      type="button"
                      key={c}
                      onClick={() => setAvatar({ ...avatar, hairColor: c })}
                      className={`w-6 h-6 rounded-full border-2 ${avatar.hairColor === c ? 'border-indigo-500 scale-110' : 'border-transparent'}`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-1 text-slate-500">Одяг</p>
                <div className="flex gap-1.5">
                  {OUTFIT_COLORS.map((c) => (
                    <button
                      type="button"
                      key={c}
                      onClick={() => setAvatar({ ...avatar, outfitColor: c })}
                      className={`w-6 h-6 rounded-full border-2 ${avatar.outfitColor === c ? 'border-slate-900 dark:border-white scale-110' : 'border-transparent'}`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div>
              <p className="text-xs text-slate-500 mb-1">Аксесуар</p>
              <div className="grid grid-cols-3 gap-2">
                {[['none', 'Без'], ['glasses', 'Окуляри'], ['headphones', 'Навушники']].map(([acc, label]) => (
                  <button
                    type="button"
                    key={acc}
                    onClick={() => setAvatar({ ...avatar, accessory: acc })}
                    className={`py-1.5 text-xs rounded-lg border transition ${
                      avatar.accessory === acc
                        ? 'bg-indigo-50 dark:bg-indigo-950 border-indigo-500 text-indigo-700 dark:text-indigo-300 font-medium'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">Прізвище та Ім’я</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Наприклад: Коваленко Олена"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">Клас</label>
              <div className="grid grid-cols-3 gap-2">
                {[9, 10, 11].map((g) => (
                  <button
                    type="button"
                    key={g}
                    onClick={() => setGrade(g)}
                    className={`py-2 rounded-xl text-sm font-medium border transition ${
                      grade === g
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    {g} клас
                  </button>
                ))}
              </div>
            </div>

            {error && <p className="text-xs text-rose-500">{error}</p>}

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition"
            >
              Почати навчання
            </button>
          </form>
        ) : (
          <form onSubmit={submitTeacher} className="space-y-4">
            <div>
              <label className="block text-xs font-medium mb-1">PIN-код учителя</label>
              <input
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Введіть 1234"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            {error && <p className="text-xs text-rose-500">{error}</p>}
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition"
            >
              Увійти в журнал
            </button>
          </form>
        )}
      </div>
    </div>
  );
}