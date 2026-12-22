import React from 'react';

export default function Avatar({ config, size = 80 }) {
  const { gender = 'girl', hairColor = '#3b2f2f', outfitColor = '#4f46e5', accessory = 'none' } = config || {};

  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="rounded-full bg-indigo-50 dark:bg-slate-800 border-2 border-indigo-200 dark:border-slate-600 shrink-0">
      <path d="M20 98 C20 68, 80 68, 80 98 Z" fill={outfitColor} />
      <rect x="42" y="58" width="16" height="12" rx="4" fill="#fcd5b5" />
      {gender === 'girl' && (
        <path d="M26 42 C24 68, 30 74, 34 74 L66 74 C70 74, 76 68, 74 42 Z" fill={hairColor} />
      )}
      <circle cx="50" cy="44" r="21" fill="#fcd5b5" />
      <path
        d={
          gender === 'girl'
            ? 'M29 42 C29 20, 71 20, 71 42 C63 32, 37 32, 29 42 Z'
            : 'M29 40 C28 19, 72 19, 71 40 C66 28, 34 28, 29 40 Z'
        }
        fill={hairColor}
      />
      <circle cx="43" cy="44" r="2.5" fill="#1e293b" />
      <circle cx="57" cy="44" r="2.5" fill="#1e293b" />
      <path d="M44 53 Q50 58 56 53" stroke="#b45309" strokeWidth="2.2" fill="none" strokeLinecap="round" />

      {accessory === 'glasses' && (
        <g stroke="#0f172a" strokeWidth="2" fill="none">
          <circle cx="43" cy="44" r="6" />
          <circle cx="57" cy="44" r="6" />
          <line x1="49" y1="44" x2="51" y2="44" />
        </g>
      )}
      {accessory === 'headphones' && (
        <g>
          <path d="M28 42 C28 18, 72 18, 72 42" stroke="#0f172a" strokeWidth="4" fill="none" />
          <rect x="23" y="38" width="8" height="16" rx="3" fill="#0ea5e9" />
          <rect x="69" y="38" width="8" height="16" rx="3" fill="#0ea5e9" />
        </g>
      )}
      {accessory === 'cap' && (
        <g>
          <path d="M27 32 C27 16, 73 16, 73 32 Z" fill="#ef4444" />
          <path d="M25 32 L78 32 C78 35, 72 36, 25 35 Z" fill="#b91c1c" />
        </g>
      )}
      {accessory === 'crown' && (
        <path d="M32 28 L35 14 L44 22 L50 10 L56 22 L65 14 L68 28 Z" fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" />
      )}
    </svg>
  );
}