import React, { useState } from 'react';
import { Flame, Coins, Zap, LogOut, CheckCircle2, ArrowRight, BookOpen, Gamepad2, ShoppingBag, Sparkles } from 'lucide-react';
import { CURRICULUM_DB } from '../data/curriculum.js';
import Avatar from './Avatar.jsx';
import Helper from './Helper.jsx';
import SnakeGame from './SnakeGame.jsx';
import Shop from './Shop.jsx';

const FUN_FACTS = [
  'Перший у світі комп’ютерний «баг» був справжнім метеликом, якого знайшли всередині реле комп’ютера Harvard Mark II у 1947 році.',
  'Перша комп’ютерна миша була зроблена з дерева і мала лише одну кнопку.',
  'Перший вебсайт у світі (info.cern.ch), створений Тімом Бернерсом-Лі у 1991 році, працює і сьогодні!',
  'Кожні 24 години користувачі інтернету створюють стільки даних, що для їх запису на DVD знадобилася б вежа до Місяця.',
  'Пароль, що складається лише з 8 малих літер, сучасний комп’ютер може підібрати менш ніж за секунду.',
];

export default function Student({ student, results, onSelectTopic, onUpdateStudent, onLogout }) {
  const [section, setSection] = useState('topics'); // 'topics' | 'game' | 'shop'
  const [gradeFilter, setGradeFilter] = useState(student.grade);
  const [factIndex, setFactIndex] = useState(0);

  const topics = CURRICULUM_DB.filter((t) => t.grade === gradeFilter);

  const handleEarnCoins = (amount) => {
    onUpdateStudent({
      ...student,
      coins: (student.coins || 0) + amount,
    });
  };

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-4">
          <Avatar config={student.avatar} size={64} />
          <div>
            <h2 className="text-lg font-bold">{student.name}</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {student.grade} клас • Рівень {student.level}
            </p>
            <div className="flex items-center gap-3 mt-2 text-xs font-semibold">
              <span className="flex items-center gap-1 text-indigo-600 dark:text-indigo-400">
                <Zap className="w-3.5 h-3.5" /> {student.xp} XP
              </span>
              <span className="flex items-center gap-1 text-amber-600 dark:text-amber-400">
                <Coins className="w-3.5 h-3.5" /> {student.coins}
              </span>
              <span className="flex items-center gap-1 text-rose-500">
                <Flame className="w-3.5 h-3.5" /> {student.streak}
              </span>
            </div>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          <LogOut className="w-4 h-4" /> Змінити профіль
        </button>
      </header>

      {/* Картка цікавого факту */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-50 to-sky-50 dark:from-indigo-950/50 dark:to-sky-950/40 border border-indigo-200/70 dark:border-indigo-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-2.5 flex-1 min-w-[220px]">
          <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Цікавий факт дня
            </p>
            <p className="text-sm text-slate-700 dark:text-slate-200">{FUN_FACTS[factIndex]}</p>
          </div>
        </div>
        <button
          onClick={() => setFactIndex((i) => (i + 1) % FUN_FACTS.length)}
          className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-indigo-200 dark:border-slate-700 text-xs font-semibold hover:bg-indigo-50 transition"
        >
          Наступний факт
        </button>
      </div>

      {/* Навігація головного меню */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setSection('topics')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition ${
            section === 'topics'
              ? 'bg-indigo-600 text-white'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
          }`}
        >
          <BookOpen className="w-4 h-4" /> Уроки
        </button>
        <button
          onClick={() => setSection('game')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition ${
            section === 'game'
              ? 'bg-indigo-600 text-white'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
          }`}
        >
          <Gamepad2 className="w-4 h-4" /> Міні-гра «Змійка»
        </button>
        <button
          onClick={() => setSection('shop')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition ${
            section === 'shop'
              ? 'bg-indigo-600 text-white'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
          }`}
        >
          <ShoppingBag className="w-4 h-4" /> Магазин скінів
        </button>
      </div>

      {section === 'topics' && (
        <div className="space-y-4">
          <Helper message={`Привіт, ${student.name.split(' ')[0]}! Обирай тему, заробляй монети й відкривай круті аксесуари в магазині.`} />

          <div className="flex items-center gap-2">
            {[9, 10, 11].map((g) => (
              <button
                key={g}
                onClick={() => setGradeFilter(g)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                  gradeFilter === g
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
                }`}
              >
                {g} клас
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {topics.map((topic) => {
              const isDone = student.completedTopics?.includes(topic.id);
              const best = results
                .filter((r) => r.topicId === topic.id)
                .reduce((max, r) => Math.max(max, r.mark12), 0);

              return (
                <button
                  key={topic.id}
                  onClick={() => onSelectTopic(topic)}
                  className="text-left p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 transition flex flex-col justify-between gap-4 shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                        {topic.grade} клас
                      </span>
                      {isDone && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                    </div>
                    <h3 className="font-bold text-base leading-snug">{topic.title}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">{topic.description}</p>
                  </div>
                  <div className="flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    <span>{best > 0 ? `Краща оцінка: ${best}/12` : `${topic.tasks.length} завдань`}</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {section === 'game' && <SnakeGame onEarnCoins={handleEarnCoins} />}
      {section === 'shop' && <Shop student={student} onUpdateStudent={onUpdateStudent} />}
    </div>
  );
}