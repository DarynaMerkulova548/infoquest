import React, { useEffect, useState } from 'react';
import { ArrowUp, ArrowDown, CheckSquare, Square } from 'lucide-react';

export default function Task({ task, onAnswer }) {
  const [textVal, setTextVal] = useState('');
  const [ordered, setOrdered] = useState([]);
  const [selectedMulti, setSelectedMulti] = useState([]);
  const [matchLeft, setMatchLeft] = useState(null);
  const [matchedPairs, setMatchedPairs] = useState({}); // { leftIndex: rightIndex }
  const [shuffledRight, setShuffledRight] = useState([]);

  useEffect(() => {
    setTextVal('');
    setSelectedMulti([]);
    setMatchLeft(null);
    setMatchedPairs({});
    if (task.type === 'order') {
      setOrdered([...task.items]);
    }
    if (task.type === 'match') {
      const rightItems = task.pairs.map((p, idx) => ({ text: p.right, originalIdx: idx }));
      // Перемішуємо праву колонку
      setShuffledRight([...rightItems].sort(() => Math.random() - 0.5));
    }
  }, [task]);

  const move = (idx, dir) => {
    const copy = [...ordered];
    const target = idx + dir;
    if (target < 0 || target >= copy.length) return;
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    setOrdered(copy);
  };

  // 1. Тест (1 відповідь) та Пошук помилки
  if (task.type === 'single' || task.type === 'error') {
    return (
      <div className="space-y-3">
        <p className="font-semibold text-base leading-relaxed">{task.question}</p>
        {task.code && (
          <pre className="p-3.5 rounded-2xl bg-slate-900 text-slate-100 text-xs sm:text-sm overflow-x-auto border border-slate-700">
            <code>{task.code}</code>
          </pre>
        )}
        <div className="grid gap-2.5">
          {task.options.map((opt, idx) => (
            <button
              key={idx}
              onClick={() => onAnswer(idx === task.answer)}
              className="text-left p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-indigo-500 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/30 transition text-sm"
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // 2. Правда / Фейк
  if (task.type === 'boolean') {
    return (
      <div className="space-y-4">
        <p className="font-semibold text-base leading-relaxed">{task.question}</p>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => onAnswer(task.answer === true)}
            className="py-3.5 rounded-2xl border-2 border-emerald-200 dark:border-emerald-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 font-semibold text-emerald-700 dark:text-emerald-300 transition"
          >
            Правда
          </button>
          <button
            onClick={() => onAnswer(task.answer === false)}
            className="py-3.5 rounded-2xl border-2 border-rose-200 dark:border-rose-800 hover:bg-rose-50 dark:hover:bg-rose-950/40 font-semibold text-rose-700 dark:text-rose-300 transition"
          >
            Фейк
          </button>
        </div>
      </div>
    );
  }

  // 3. Множинний вибір (кілька правильних)
  if (task.type === 'multi') {
    const toggle = (idx) => {
      setSelectedMulti((prev) =>
        prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
      );
    };
    const checkMulti = () => {
      const sortedSel = [...selectedMulti].sort((a, b) => a - b);
      const sortedAns = [...task.answer].sort((a, b) => a - b);
      const ok =
        sortedSel.length === sortedAns.length &&
        sortedSel.every((v, i) => v === sortedAns[i]);
      onAnswer(ok);
    };
    return (
      <div className="space-y-3">
        <p className="font-semibold text-base leading-relaxed">{task.question}</p>
        <p className="text-xs text-slate-500">Оберіть усі правильні варіанти:</p>
        <div className="grid gap-2">
          {task.options.map((opt, idx) => {
            const active = selectedMulti.includes(idx);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => toggle(idx)}
                className={`flex items-center gap-3 text-left p-3.5 rounded-2xl border transition text-sm ${
                  active
                    ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/40 font-medium'
                    : 'border-slate-200 dark:border-slate-700 hover:border-indigo-300'
                }`}
              >
                {active ? (
                  <CheckSquare className="w-4 h-4 text-indigo-600 shrink-0" />
                ) : (
                  <Square className="w-4 h-4 text-slate-400 shrink-0" />
                )}
                <span>{opt}</span>
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={checkMulti}
          disabled={selectedMulti.length === 0}
          className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white text-sm font-semibold transition"
        >
          Перевірити вибір
        </button>
      </div>
    );
  }

  // 4. Встановлення відповідності (пари)
  if (task.type === 'match') {
    const handleRightClick = (rightOriginalIdx) => {
      if (matchLeft === null) return;
      setMatchedPairs((prev) => ({ ...prev, [matchLeft]: rightOriginalIdx }));
      setMatchLeft(null);
    };

    const allMatched = Object.keys(matchedPairs).length === task.pairs.length;

    const checkMatch = () => {
      const ok = task.pairs.every((_, idx) => matchedPairs[idx] === idx);
      onAnswer(ok);
    };

    return (
      <div className="space-y-4">
        <p className="font-semibold text-base leading-relaxed">{task.question}</p>
        <p className="text-xs text-slate-500">
          Клікни спочатку на термін зліва, а потім на відповідне пояснення справа:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-2">
            {task.pairs.map((p, idx) => {
              const isSelected = matchLeft === idx;
              const isPaired = matchedPairs[idx] !== undefined;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setMatchLeft(idx)}
                  className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm transition ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 font-semibold'
                      : isPaired
                      ? 'border-emerald-400 bg-emerald-50/40 dark:bg-emerald-950/30'
                      : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <span className="font-bold text-indigo-600 dark:text-indigo-400 mr-1.5">{idx + 1}.</span>
                  {p.left}
                </button>
              );
            })}
          </div>
          <div className="space-y-2">
            {shuffledRight.map((item) => {
              const linkedLeftIdx = Object.entries(matchedPairs).find(
                ([, rIdx]) => rIdx === item.originalIdx
              )?.[0];
              return (
                <button
                  key={item.originalIdx}
                  type="button"
                  onClick={() => handleRightClick(item.originalIdx)}
                  className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm transition ${
                    linkedLeftIdx !== undefined
                      ? 'border-emerald-400 bg-emerald-50/40 dark:bg-emerald-950/30'
                      : matchLeft !== null
                      ? 'border-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/30'
                      : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {linkedLeftIdx !== undefined && (
                    <span className="inline-block mr-1.5 px-1.5 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-bold">
                      → {Number(linkedLeftIdx) + 1}
                    </span>
                  )}
                  {item.text}
                </button>
              );
            })}
          </div>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={checkMatch}
            disabled={!allMatched}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white text-sm font-semibold transition"
          >
            Перевірити пари
          </button>
          {Object.keys(matchedPairs).length > 0 && (
            <button
              type="button"
              onClick={() => setMatchedPairs({})}
              className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-medium"
            >
              Скинути
            </button>
          )}
        </div>
      </div>
    );
  }

  // 5. Коротка текстова / числова відповідь
  if (task.type === 'text') {
    const check = (e) => {
      e.preventDefault();
      const norm = textVal.trim().toLowerCase();
      onAnswer(task.answer.some((a) => a.toLowerCase() === norm));
    };
    return (
      <form onSubmit={check} className="space-y-3">
        <p className="font-semibold text-base leading-relaxed">{task.question}</p>
        <input
          type="text"
          value={textVal}
          onChange={(e) => setTextVal(e.target.value)}
          placeholder="Введіть вашу відповідь..."
          className="w-full px-4 py-3 rounded-2xl border border-slate-300 dark:border-slate-700 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition"
        >
          Перевірити
        </button>
      </form>
    );
  }

  // 6. Упорядкування кроків
  if (task.type === 'order') {
    const checkOrder = () => {
      const ok = ordered.every((item, i) => item === task.correctOrder[i]);
      onAnswer(ok);
    };
    return (
      <div className="space-y-3">
        <p className="font-semibold text-base leading-relaxed">{task.question}</p>
        <div className="space-y-2">
          {ordered.map((item, idx) => (
            <div
              key={item}
              className="flex items-center justify-between gap-3 p-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-sm"
            >
              <span>
                <strong className="text-indigo-600 dark:text-indigo-400 mr-2">{idx + 1}.</strong>
                {item}
              </span>
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => move(idx, -1)}
                  className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => move(idx, 1)}
                  className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={checkOrder}
          className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition"
        >
          Перевірити порядок
        </button>
      </div>
    );
  }

  return null;
}