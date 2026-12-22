import { STORAGE_KEYS } from '../config.js';

export function getStudent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.STUDENT);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveStudent(profile) {
  localStorage.setItem(STORAGE_KEYS.STUDENT, JSON.stringify(profile));
}

export function clearStudent() {
  localStorage.removeItem(STORAGE_KEYS.STUDENT);
}

export function getResults() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.RESULTS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveResult(entry) {
  const list = getResults();
  const updated = [entry, ...list];
  localStorage.setItem(STORAGE_KEYS.RESULTS, JSON.stringify(updated));
  return updated;
}

export function percentToMark12(percent) {
  if (percent >= 95) return 12;
  if (percent >= 88) return 11;
  if (percent >= 80) return 10;
  if (percent >= 72) return 9;
  if (percent >= 64) return 8;
  if (percent >= 56) return 7;
  if (percent >= 48) return 6;
  if (percent >= 40) return 5;
  if (percent >= 32) return 4;
  if (percent >= 20) return 3;
  if (percent >= 10) return 2;
  return 1;
}

export function exportResultsToCSV(results) {
  const header = ['Дата і час', 'Учень', 'Клас', 'Тема', 'Правильно', 'Всього', 'Відсоток', 'Оцінка (1-12)'];
  const rows = results.map((r) => [
    `"${r.date}"`,
    `"${r.studentName}"`,
    r.grade,
    `"${r.topicTitle}"`,
    r.correct,
    r.total,
    `${r.percent}%`,
    r.mark12,
  ]);
  const csvContent = '\uFEFF' + [header.join(';'), ...rows.map((r) => r.join(';'))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `infoquest_results_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}