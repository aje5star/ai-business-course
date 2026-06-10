/*
 * AI Business Course — Progress Context
 * Tracks completed lessons, quiz scores, and current path
 * Persists to localStorage
 */

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import { lessons as allLessons } from "@/data/courseData";
import type { Difficulty } from "@/data/courseData";

interface QuizAttempt {
  lessonId: string;
  score: number;
  total: number;
  answers: number[];
  completedAt: string;
}

interface ProgressState {
  completedLessons: Set<string>;
  quizAttempts: Record<string, QuizAttempt>;
  currentPath: Difficulty;
  lastVisitedLesson: string | null;
}

interface ProgressContextValue {
  completedLessons: Set<string>;
  quizAttempts: Record<string, QuizAttempt>;
  currentPath: Difficulty;
  lastVisitedLesson: string | null;
  markLessonComplete: (lessonId: string) => void;
  saveQuizAttempt: (attempt: QuizAttempt) => void;
  setCurrentPath: (path: Difficulty) => void;
  setLastVisitedLesson: (lessonId: string) => void;
  isLessonComplete: (lessonId: string) => boolean;
  getModuleProgress: (lessonIds: string[]) => number;
  getOverallProgress: (difficulty: Difficulty) => number;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

const STORAGE_KEY = "ai-course-progress-v1";

function loadFromStorage(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return {
      completedLessons: new Set(parsed.completedLessons || []),
      quizAttempts: parsed.quizAttempts || {},
      currentPath: parsed.currentPath || "beginner",
      lastVisitedLesson: parsed.lastVisitedLesson || null,
    };
  } catch {
    return defaultState();
  }
}

function defaultState(): ProgressState {
  return {
    completedLessons: new Set(),
    quizAttempts: {},
    currentPath: "beginner",
    lastVisitedLesson: null,
  };
}

function saveToStorage(state: ProgressState) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        completedLessons: Array.from(state.completedLessons),
        quizAttempts: state.quizAttempts,
        currentPath: state.currentPath,
        lastVisitedLesson: state.lastVisitedLesson,
      })
    );
  } catch {
    // Ignore storage errors
  }
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(loadFromStorage);

  useEffect(() => {
    saveToStorage(state);
  }, [state]);

  const markLessonComplete = useCallback((lessonId: string) => {
    setState((prev) => ({
      ...prev,
      completedLessons: new Set(Array.from(prev.completedLessons).concat(lessonId)),
    }));
  }, []);

  const saveQuizAttempt = useCallback((attempt: QuizAttempt) => {
    setState((prev) => ({
      ...prev,
      quizAttempts: { ...prev.quizAttempts, [attempt.lessonId]: attempt },
    }));
  }, []);

  const setCurrentPath = useCallback((path: Difficulty) => {
    setState((prev) => ({ ...prev, currentPath: path }));
  }, []);

  const setLastVisitedLesson = useCallback((lessonId: string) => {
    setState((prev) => ({ ...prev, lastVisitedLesson: lessonId }));
  }, []);

  const isLessonComplete = useCallback(
    (lessonId: string) => state.completedLessons.has(lessonId),
    [state.completedLessons]
  );

  const getModuleProgress = useCallback(
    (lessonIds: string[]) => {
      if (lessonIds.length === 0) return 0;
      const completed = lessonIds.filter((id) => state.completedLessons.has(id)).length;
      return Math.round((completed / lessonIds.length) * 100);
    },
    [state.completedLessons]
  );

  const getOverallProgress = useCallback(
    (difficulty: Difficulty) => {
      const trackLessons = allLessons.filter((l) => l.difficulty === difficulty);
      if (trackLessons.length === 0) return 0;
      const completed = trackLessons.filter((l) => state.completedLessons.has(l.id)).length;
      return Math.round((completed / trackLessons.length) * 100);
    },
    [state.completedLessons]
  );

  const resetProgress = useCallback(() => {
    setState(defaultState());
  }, []);

  return (
    <ProgressContext.Provider
      value={{
        completedLessons: state.completedLessons,
        quizAttempts: state.quizAttempts,
        currentPath: state.currentPath,
        lastVisitedLesson: state.lastVisitedLesson,
        markLessonComplete,
        saveQuizAttempt,
        setCurrentPath,
        setLastVisitedLesson,
        isLessonComplete,
        getModuleProgress,
        getOverallProgress,
        resetProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used within ProgressProvider");
  return ctx;
}
