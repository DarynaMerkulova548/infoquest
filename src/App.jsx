import React, { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { STORAGE_KEYS } from './config.js';
import { getStudent, saveStudent, clearStudent, getResults, saveResult } from './utils/storage.js';
import Login from './components/Login.jsx';
import Student from './components/Student.jsx';
import Teacher from './components/Teacher.jsx';
import Lesson from './components/Lesson.jsx';

export default function App() {
  const [dark, setDark] = useState(() => localStorage.getItem(STORAGE_KEYS.THEME) === 'dark');
  const [role, setRole] = useState(null); // 'student' | 'teacher' | null
  const [student, setStudent] = useState(() => getStudent());
  const [activeTopic, setActiveTopic] = useState(null);
  const [results, setResults] = useState(() => getResults());

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem(STORAGE_KEYS.THEME, dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => {
    if (student && !role) setRole('student');
  }, [student, role]);

  const handleStudentLogin = (profile) => {
    saveStudent(profile);
    setStudent(profile);
    setRole('student');
  };

  const handleUpdateStudent = (updated) => {
    saveStudent(updated);
    setStudent(updated);
  };

  const handleLessonComplete = (resultEntry, xpEarned, coinsEarned) => {
    const updatedResults = saveResult(resultEntry);
    setResults(updatedResults);

    const newXp = student.xp + xpEarned;
    const newCoins = student.coins + coinsEarned;
    const newLevel = Math.floor(newXp / 100) + 1;
    const newStreak = resultEntry.mark12 >= 7 ? student.streak + 1 : 0;

    handleUpdateStudent({
      ...student,
      xp: newXp,
      coins: newCoins,
      level: newLevel,
      streak: newStreak,
      completedTopics: Array.from(new Set([...(student.completedTopics || []), resultEntry.topicId])),
    });
  };

  const handleLogout = () => {
    if (role === 'student') {
      clearStudent();
      setStudent(null);
    }
    setActiveTopic(null);
    setRole(null);
  };

  return (
    <div className="min-h-screen transition-colors duration-200 bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <button
        onClick={() => setDark((d) => !d)}
        title="Перемкнути тему"
        className="fixed top-4 right-4 z-50 p-2.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:scale-105 transition"
      >
        {dark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
      </button>

      {!role && (
        <Login
          onStudentLogin={handleStudentLogin}
          onTeacherLogin={() => setRole('teacher')}
        />
      )}

      {role === 'teacher' && (
        <Teacher
          results={results}
          onClearResults={() => {
            localStorage.removeItem(STORAGE_KEYS.RESULTS);
            setResults([]);
          }}
          onLogout={handleLogout}
        />
      )}

      {role === 'student' && student && !activeTopic && (
        <Student
          student={student}
          results={results.filter((r) => r.studentName === student.name)}
          onSelectTopic={(topic) => setActiveTopic(topic)}
          onUpdateStudent={handleUpdateStudent}
          onLogout={handleLogout}
        />
      )}

      {role === 'student' && student && activeTopic && (
        <Lesson
          topic={activeTopic}
          student={student}
          onBack={() => setActiveTopic(null)}
          onComplete={handleLessonComplete}
        />
      )}
    </div>
  );
}