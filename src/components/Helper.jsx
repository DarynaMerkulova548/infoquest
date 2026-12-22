import React from 'react';
import { Sparkles } from 'lucide-react';

export default function Helper({ message, onHint, showHintBtn = false }) {
  return (
    <div className="flex items-start gap-3 p-4 rounded-2xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800">
      {/* Стилізований SVG-маскот Сонік */}
      <svg width="52" height="52" viewBox="0 0 64 64" className="shrink-0">
        <path d="M12 34 L2 28 L14 22 L4 14 L22 14 C36 6, 52 14, 52 30 C52 46, 38 54, 24 50 Z" fill="#2563eb" />
        <ellipse cx="36" cy="36" rx="13" ry="11" fill="#fde68a" />
        <circle cx="32" cy="30" r="3.5" fill="#ffffff" />
        <circle cx="40" cy="30" r="3.5" fill="#ffffff" />
        <circle cx="33" cy="30" r="1.8" fill="#0f172a" />
        <circle cx="41" cy="30" r="1.8" fill="#0f172a" />
        <circle cx="36" cy="36" r="2" fill="#0f172a" />
      </svg>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Сонік
          </span>
          {showHintBtn && (
            <button
              onClick={onHint}
              className="text-xs font-semibold px-2.5 py-1 rounded-full bg-sky-600 text-white hover:bg-sky-700 transition"
            >
              Підказка
            </button>
          )}
        </div>
        <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">{message}</p>
      </div>
    </div>
  );
}