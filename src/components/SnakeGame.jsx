import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, RotateCcw, Play } from 'lucide-react';

const GRID = 14;

export default function SnakeGame({ onEarnCoins }) {
  const [snake, setSnake] = useState([{ x: 7, y: 7 }]);
  const [food, setFood] = useState({ x: 3, y: 3 });
  const [dir, setDir] = useState({ x: 1, y: 0 });
  const [running, setRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const dirRef = useRef(dir);

  useEffect(() => {
    dirRef.current = dir;
  }, [dir]);

  const spawnFood = (currentSnake) => {
    let next;
    do {
      next = { x: Math.floor(Math.random() * GRID), y: Math.floor(Math.random() * GRID) };
    } while (currentSnake.some((s) => s.x === next.x && s.y === next.y));
    return next;
  };

  useEffect(() => {
    if (!running || gameOver) return;
    const timer = setInterval(() => {
      setSnake((prev) => {
        const head = {
          x: (prev[0].x + dirRef.current.x + GRID) % GRID,
          y: (prev[0].y + dirRef.current.y + GRID) % GRID,
        };
        if (prev.some((s) => s.x === head.x && s.y === head.y)) {
          setGameOver(true);
          setRunning(false);
          if (score > 0 && onEarnCoins) onEarnCoins(score);
          return prev;
        }
        const nextSnake = [head, ...prev];
        if (head.x === food.x && head.y === food.y) {
          setScore((s) => s + 1);
          setFood(spawnFood(nextSnake));
        } else {
          nextSnake.pop();
        }
        return nextSnake;
      });
    }, 170);
    return () => clearInterval(timer);
  }, [running, gameOver, food, score, onEarnCoins]);

  useEffect(() => {
    const onKey = (e) => {
      if (!running) return;
      if (e.key === 'ArrowUp' && dirRef.current.y !== 1) setDir({ x: 0, y: -1 });
      if (e.key === 'ArrowDown' && dirRef.current.y !== -1) setDir({ x: 0, y: 1 });
      if (e.key === 'ArrowLeft' && dirRef.current.x !== 1) setDir({ x: -1, y: 0 });
      if (e.key === 'ArrowRight' && dirRef.current.x !== -1) setDir({ x: 1, y: 0 });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [running]);

  const restart = () => {
    setSnake([{ x: 7, y: 7 }]);
    setFood({ x: 3, y: 3 });
    setDir({ x: 1, y: 0 });
    setScore(0);
    setGameOver(false);
    setRunning(true);
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm flex flex-col items-center gap-4">
      <div className="w-full flex items-center justify-between">
        <div>
          <h3 className="font-bold text-base">Кібер-Змійка</h3>
          <p className="text-xs text-slate-500">1 яблуко = 1 монета після гри</p>
        </div>
        <span className="px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-sm font-bold">
          Рахунок: {score}
        </span>
      </div>

      <div
        className="grid gap-0.5 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700"
        style={{ gridTemplateColumns: `repeat(${GRID}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: GRID * GRID }).map((_, idx) => {
          const x = idx % GRID;
          const y = Math.floor(idx / GRID);
          const isHead = snake[0]?.x === x && snake[0]?.y === y;
          const isBody = snake.slice(1).some((s) => s.x === x && s.y === y);
          const isFood = food.x === x && food.y === y;
          return (
            <div
              key={idx}
              className={`w-4 h-4 sm:w-5 sm:h-5 rounded-sm transition-colors ${
                isHead
                  ? 'bg-indigo-600'
                  : isBody
                  ? 'bg-indigo-400'
                  : isFood
                  ? 'bg-emerald-500 rounded-full'
                  : 'bg-white/70 dark:bg-slate-900/60'
              }`}
            />
          );
        })}
      </div>

      <div className="flex items-center gap-3">
        {!running && (
          <button
            onClick={restart}
            className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition"
          >
            {gameOver ? <RotateCcw className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {gameOver ? 'Ще раз' : 'Грати'}
          </button>
        )}
      </div>

      {/* Кнопки для телефону */}
      <div className="grid grid-cols-3 gap-1.5 sm:hidden">
        <div />
        <button onClick={() => dirRef.current.y !== 1 && setDir({ x: 0, y: -1 })} className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800">
          <ArrowUp className="w-4 h-4" />
        </button>
        <div />
        <button onClick={() => dirRef.current.x !== 1 && setDir({ x: -1, y: 0 })} className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <button onClick={() => dirRef.current.y !== -1 && setDir({ x: 0, y: 1 })} className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800">
          <ArrowDown className="w-4 h-4" />
        </button>
        <button onClick={() => dirRef.current.x !== -1 && setDir({ x: 1, y: 0 })} className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800">
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}