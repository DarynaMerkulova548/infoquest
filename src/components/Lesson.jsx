import React, { useState } from 'react';
import { ArrowLeft, BookOpen, PlayCircle, Award } from 'lucide-react';
import { percentToMark12 } from '../utils/storage.js';
import Helper from './Helper.jsx';
import Task from './Task.jsx';

export default function Lesson({ topic, student, onBack, onComplete }) {
  const [tab, setTab] = useState('theory');
  const [idx, setIdx] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [feedback, setFeedback] = useState(null); // { ok, text }
  const [sonicMsg, setSonicMsg] = useState('Переглянь коротку теорію, а потім тисни «Практика»!');
  const [finished, setFinished] = useState(false);

  const task = topic.tasks[idx];

  const handleAnswer = (isCorrect) => {
    if (feedback) return;
    if (isCorrect) setCorrect((c) => c + 1);
    setFeedback({ ok: isCorrect, text: task.explanation });
    setSonicMsg(isCorrect ? 'Чудово! Рухаємось далі!' : 'Нічого страшного, помилки — це частина навчання.');
  };

  const nextStep = () => {
    setFeedback(null);
    if (idx + 1 < topic.tasks.length) {
      setIdx((i) => i + 1);
      setSonicMsg('Потрібна підказка? Натискай кнопку поруч!');
    } else {
      const total = topic.tasks.length;
      const percent = Math.round((correct / total) * 100);
      const mark12 = percentToMark12(percent);
      const xpEarned = correct * 25 + 15;
      const coinsEarned = correct * 5 + 5;

      onComplete(
        {
          id: Date.now(),
          date: new Date().toLocaleString('uk-UA'),
          studentName: student.name,
          grade: student.grade,
          topicId: topic.id,
          topicTitle: topic.title,
          correct,
          total,
          percent,
          mark12,
        },
        xpEarned,
        coinsEarned
      );
      setFinished(true);
      setSonicMsg(`Урок пройдено! Твоя оцінка: ${mark12} балів із 12.`);
    }
  };

  const total = topic.tasks.length;
  const finalPercent = Math.round((correct / total) * 100);
  const finalMark = percentToMark12(finalPercent);

  return (
    <div className="max-w-3xl mx-auto p-4 sm:p-6 space-y-5">
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-indigo-600 transition"
      >
        <ArrowLeft className="w-4 h-4" /> До списку тем
      </button>

      <div>
        <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">{topic.grade} клас</span>
        <h1 className="text-2xl font-bold">{topic.title}</h1>
      </div>

      <Helper
        message={sonicMsg}
        showHintBtn={tab === 'practice' && !finished && !feedback}
        onHint={() => setSonicMsg(`Підказка: ${task.hint}`)}
      />

      {!finished && (
        <div className="flex gap-2 p-1 rounded-xl bg-slate-200/60 dark:bg-slate-800 w-fit">
          <button
            onClick={() => setTab('theory')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition ${
              tab === 'theory' ? 'bg-white dark:bg-slate-700 shadow-sm' : 'text-slate-500'
            }`}
          >
            <BookOpen className="w-4 h-4" /> Теорія
          </button>
          <button
            onClick={() => { setTab('practice'); setSonicMsg('Прочитай умову уважно. Я поруч!'); }}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition ${
              tab === 'practice' ? 'bg-white dark:bg-slate-700 shadow-sm' : 'text-slate-500'
            }`}
          >
            <PlayCircle className="w-4 h-4" /> Практика ({idx + 1}/{total})
          </button>
        </div>
      )}

      {tab === 'theory' && !finished && (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-3 gap-3">
            {topic.theory.map((card) => (
              <div
                key={card.title}
                className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
              >
                <h3 className="font-bold text-sm mb-1 text-indigo-600 dark:text-indigo-400">{card.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{card.text}</p>
              </div>
            ))}
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">Схема-інфографіка</p>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
              {topic.infographicSteps.map((step, i) => (
                <React.Fragment key={step}>
                  <div className="w-full sm:flex-1 text-center py-3 px-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-xs font-semibold">
                    {step}
                  </div>
                  {i < topic.infographicSteps.length - 1 && (
                    <span className="text-indigo-400 font-bold text-lg rotate-90 sm:rotate-0">→</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          <button
            onClick={() => { setTab('practice'); setSonicMsg('Чудовий старт! Починаємо завдання.'); }}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition"
          >
            Перейти до практики →
          </button>
        </div>
      )}

      {tab === 'practice' && !finished && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Завдання {idx + 1} з {total}</span>
            <span className="uppercase font-semibold">{task.type}</span>
          </div>

          <Task task={task} onAnswer={handleAnswer} />

          {feedback && (
            <div
              className={`p-4 rounded-2xl text-sm border ${
                feedback.ok
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                  : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200'
              }`}
            >
              <p className="font-bold mb-1">{feedback.ok ? 'Правильно! +25 XP' : 'Не зовсім так'}</p>
              <p>{feedback.text}</p>
              <button
                onClick={nextStep}
                className="mt-3 px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold"
              >
                {idx + 1 < total ? 'Наступне завдання →' : 'Завершити урок'}
              </button>
            </div>
          )}
        </div>
      )}

      {finished && (
        <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-4 shadow-sm">
          <Award className="w-12 h-12 mx-auto text-amber-500" />
          <h2 className="text-2xl font-bold">Результат збережено!</h2>
          <p className="text-4xl font-extrabold text-indigo-600 dark:text-indigo-400">{finalMark} / 12</p>
          <p className="text-sm text-slate-500">
            Правильних відповідей: {correct} з {total} ({finalPercent}%)
          </p>
          <button
            onClick={onBack}
            className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition"
          >
            Повернутися до тем
          </button>
        </div>
      )}
    </div>
  );
}