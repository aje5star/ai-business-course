/*
 * AI Business Course — Lesson Page
 * freeCodeCamp-style: left sidebar (lesson tree) + center content + quiz panel
 * Terminal Noir design: dark bg, amber accent, monospace headings
 */

import { Link, useParams, useLocation } from "wouter";
import { useState, useEffect, useRef, useCallback } from "react";
import {
  getLessonBySlug,
  getModuleBySlug,
  getLessonsByModule,
  getModulesByDifficulty,
  getNextLesson,
  getPrevLesson,
  modules,
  lessons,
  type Lesson,
  type Module,
} from "@/data/courseData";
import { useProgress } from "@/contexts/ProgressContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Cpu,
  GraduationCap,
  Menu,
  Rocket,
  RotateCcw,
  Trophy,
  X,
  XCircle,
} from "lucide-react";

// ─── Markdown renderer ───────────────────────────────────────────────────────

function renderMarkdown(content: string): string {
  let html = content;

  // Code blocks (must come before inline code)
  html = html.replace(/```[\w]*\n?([\s\S]*?)```/g, (_m, code) => {
    return `<pre><code>${code.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</code></pre>`;
  });

  // Headings
  html = html.replace(/^#### (.+)$/gm, "<h4>$1</h4>");
  html = html.replace(/^### (.+)$/gm, "<h3>$1</h3>");
  html = html.replace(/^## (.+)$/gm, "<h2>$1</h2>");
  html = html.replace(/^# (.+)$/gm, "<h1>$1</h1>");

  // Blockquotes
  html = html.replace(/^> (.+)$/gm, "<blockquote>$1</blockquote>");

  // Bold and italic
  html = html.replace(/\*\*\*(.+?)\*\*\*/g, "<strong><em>$1</em></strong>");
  html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\*(.+?)\*/g, "<em>$1</em>");

  // Inline code
  html = html.replace(/`([^`]+)`/g, "<code>$1</code>");

  // Tables
  html = html.replace(/\|(.+)\|\n\|[-| :]+\|\n((?:\|.+\|\n?)+)/g, (_m, header, rows) => {
    const ths = header
      .split("|")
      .filter((c: string) => c.trim())
      .map((c: string) => `<th>${c.trim()}</th>`)
      .join("");
    const trs = rows
      .trim()
      .split("\n")
      .map((row: string) => {
        const tds = row
          .split("|")
          .filter((c: string) => c.trim())
          .map((c: string) => `<td>${c.trim()}</td>`)
          .join("");
        return `<tr>${tds}</tr>`;
      })
      .join("");
    return `<table><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>`;
  });

  // Unordered lists
  html = html.replace(/((?:^[-*] .+\n?)+)/gm, (block) => {
    const items = block
      .trim()
      .split("\n")
      .map((line) => `<li>${line.replace(/^[-*] /, "")}</li>`)
      .join("");
    return `<ul>${items}</ul>`;
  });

  // Ordered lists
  html = html.replace(/((?:^\d+\. .+\n?)+)/gm, (block) => {
    const items = block
      .trim()
      .split("\n")
      .map((line) => `<li>${line.replace(/^\d+\. /, "")}</li>`)
      .join("");
    return `<ol>${items}</ol>`;
  });

  // Paragraphs (lines not already wrapped in block elements)
  html = html
    .split("\n\n")
    .map((block) => {
      const trimmed = block.trim();
      if (!trimmed) return "";
      if (/^<(h[1-6]|ul|ol|blockquote|pre|table)/.test(trimmed)) return trimmed;
      return `<p>${trimmed.replace(/\n/g, " ")}</p>`;
    })
    .join("\n");

  return html;
}

// ─── Quiz Component ──────────────────────────────────────────────────────────

interface QuizProps {
  lesson: Lesson;
  onComplete: (score: number, total: number, answers: number[]) => void;
}

function QuizPanel({ lesson, onComplete }: QuizProps) {
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>(
    new Array(lesson.quiz.length).fill(null)
  );
  const [revealed, setRevealed] = useState<boolean[]>(new Array(lesson.quiz.length).fill(false));
  const [quizDone, setQuizDone] = useState(false);

  const question = lesson.quiz[currentQ];
  const selected = selectedAnswers[currentQ];
  const isRevealed = revealed[currentQ];

  const handleSelect = (optionIndex: number) => {
    if (isRevealed) return;
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQ] = optionIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleCheck = () => {
    if (selected === null) return;
    const newRevealed = [...revealed];
    newRevealed[currentQ] = true;
    setRevealed(newRevealed);
  };

  const handleNext = () => {
    if (currentQ < lesson.quiz.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      // Calculate score
      const score = selectedAnswers.reduce<number>((acc, ans, i) => {
        return acc + (ans === lesson.quiz[i].correctIndex ? 1 : 0);
      }, 0);
      const finalAnswers = selectedAnswers.map((a) => (a === null ? -1 : a));
      setQuizDone(true);
      onComplete(score, lesson.quiz.length, finalAnswers);
    }
  };

  const handleReset = () => {
    setCurrentQ(0);
    setSelectedAnswers(new Array(lesson.quiz.length).fill(null));
    setRevealed(new Array(lesson.quiz.length).fill(false));
    setQuizDone(false);
  };

  if (quizDone) {
    const score = selectedAnswers.reduce<number>((acc, ans, i) => {
      return acc + (ans === lesson.quiz[i].correctIndex ? 1 : 0);
    }, 0);
    const pct = Math.round((score / lesson.quiz.length) * 100);
    const passed = pct >= 67;

    return (
      <div className="rounded-xl border border-border bg-card p-6 animate-fade-up">
        <div className="text-center mb-6">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${passed ? "bg-emerald-500/10 border border-emerald-500/20" : "bg-rose-500/10 border border-rose-500/20"}`}>
            {passed ? (
              <Trophy className="w-8 h-8 text-emerald-400" />
            ) : (
              <RotateCcw className="w-8 h-8 text-rose-400" />
            )}
          </div>
          <h3 className="font-mono font-bold text-xl text-foreground mb-1">
            {passed ? "Quiz Passed!" : "Keep Practicing"}
          </h3>
          <p className="text-muted-foreground text-sm">
            You scored <span className={`font-mono font-bold ${passed ? "text-emerald-400" : "text-rose-400"}`}>{score}/{lesson.quiz.length}</span> ({pct}%)
          </p>
        </div>

        {/* Answer review */}
        <div className="space-y-3 mb-6">
          {lesson.quiz.map((q, i) => {
            const userAns = selectedAnswers[i];
            const correct = userAns === q.correctIndex;
            return (
              <div key={q.id} className={`rounded-lg border p-3 ${correct ? "border-emerald-500/30 bg-emerald-500/5" : "border-rose-500/30 bg-rose-500/5"}`}>
                <div className="flex items-start gap-2 mb-2">
                  {correct ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                  )}
                  <p className="text-sm text-foreground font-medium">{q.question}</p>
                </div>
                {!correct && (
                  <p className="text-xs text-muted-foreground ml-6">
                    Correct: <span className="text-emerald-400 font-medium">{q.options[q.correctIndex]}</span>
                  </p>
                )}
                <p className="text-xs text-muted-foreground ml-6 mt-1 italic">{q.explanation}</p>
              </div>
            );
          })}
        </div>

        <Button
          onClick={handleReset}
          variant="outline"
          className="w-full font-mono text-xs gap-2 border-border"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Retake Quiz
        </Button>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      {/* Quiz header */}
      <div className="p-4 border-b border-border/40 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-primary" />
          <span className="font-mono text-sm font-semibold text-foreground">Knowledge Check</span>
        </div>
        <span className="font-mono text-xs text-muted-foreground">
          {currentQ + 1} / {lesson.quiz.length}
        </span>
      </div>

      {/* Progress dots */}
      <div className="px-4 pt-3 flex gap-1.5">
        {lesson.quiz.map((_, i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-all duration-300 ${
              i < currentQ
                ? "bg-emerald-400"
                : i === currentQ
                ? "bg-primary"
                : "bg-border"
            }`}
          />
        ))}
      </div>

      {/* Question */}
      <div className="p-4">
        <p className="text-sm font-medium text-foreground mb-4 leading-relaxed">
          {question.question}
        </p>

        {/* Options */}
        <div className="space-y-2 mb-4">
          {question.options.map((option, i) => {
            let optionClass =
              "flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-all duration-150 text-sm ";

            if (!isRevealed) {
              optionClass +=
                selected === i
                  ? "border-primary/60 bg-primary/10 text-foreground"
                  : "border-border/60 text-muted-foreground hover:border-border hover:text-foreground hover:bg-secondary/30";
            } else {
              if (i === question.correctIndex) {
                optionClass += "border-emerald-500/60 bg-emerald-500/10 text-emerald-300";
              } else if (selected === i && i !== question.correctIndex) {
                optionClass += "border-rose-500/60 bg-rose-500/10 text-rose-300";
              } else {
                optionClass += "border-border/30 text-muted-foreground/50";
              }
            }

            return (
              <div key={i} className={optionClass} onClick={() => handleSelect(i)}>
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${
                    !isRevealed && selected === i
                      ? "border-primary bg-primary"
                      : isRevealed && i === question.correctIndex
                      ? "border-emerald-400 bg-emerald-400"
                      : isRevealed && selected === i
                      ? "border-rose-400 bg-rose-400"
                      : "border-current"
                  }`}
                >
                  {((!isRevealed && selected === i) ||
                    (isRevealed && i === question.correctIndex) ||
                    (isRevealed && selected === i)) && (
                    <div className="w-2 h-2 rounded-full bg-background" />
                  )}
                </div>
                <span className="leading-relaxed">{option}</span>
              </div>
            );
          })}
        </div>

        {/* Explanation */}
        {isRevealed && (
          <div className="rounded-lg border border-border/40 bg-secondary/30 p-3 mb-4 animate-fade-up">
            <p className="text-xs font-mono text-primary mb-1">Explanation</p>
            <p className="text-sm text-muted-foreground">{question.explanation}</p>
          </div>
        )}

        {/* Action button */}
        {!isRevealed ? (
          <Button
            onClick={handleCheck}
            disabled={selected === null}
            className="w-full font-mono text-xs bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-40"
          >
            Check Answer
          </Button>
        ) : (
          <Button
            onClick={handleNext}
            className="w-full font-mono text-xs bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
          >
            {currentQ < lesson.quiz.length - 1 ? "Next Question" : "See Results"}
            <ChevronRight className="w-3.5 h-3.5" />
          </Button>
        )}
      </div>
    </div>
  );
}

// ─── Sidebar ─────────────────────────────────────────────────────────────────

interface SidebarProps {
  currentLesson: Lesson;
  currentModule: Module;
  onClose?: () => void;
}

function CourseSidebar({ currentLesson, currentModule, onClose }: SidebarProps) {
  const { isLessonComplete, getModuleProgress } = useProgress();
  const [mounted, setMounted] = useState(false);
  const [expandedModules, setExpandedModules] = useState<Set<string>>(
    new Set([currentModule.id])
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  const trackModules = getModulesByDifficulty(currentLesson.difficulty);

  const toggleModule = (moduleId: string) => {
    setExpandedModules((prev) => {
      const next = new Set(prev);
      if (next.has(moduleId)) {
        next.delete(moduleId);
      } else {
        next.add(moduleId);
      }
      return next;
    });
  };

  return (
    <div className="flex flex-col h-full">
      {/* Sidebar header */}
      <div className="p-4 border-b border-border/40 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2">
          {currentLesson.difficulty === "beginner" ? (
            <GraduationCap className="w-4 h-4 text-emerald-400" />
          ) : (
            <Rocket className="w-4 h-4 text-primary" />
          )}
          <span className="font-mono text-xs font-semibold text-foreground capitalize">
            {currentLesson.difficulty} Track
          </span>
        </div>
        {onClose && (
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Module list */}
      <ScrollArea className="flex-1">
        <div className="p-2">
          {trackModules.map((mod) => {
            const modLessons = getLessonsByModule(mod.id);
            const isExpanded = expandedModules.has(mod.id);
            const progress = mounted ? getModuleProgress(mod.lessonIds) : 0;
            const isCurrentModule = mod.id === currentModule.id;

            return (
              <div key={mod.id} className="mb-1">
                {/* Module header */}
                <button
                  onClick={() => toggleModule(mod.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left transition-colors ${
                    isCurrentModule
                      ? "bg-primary/10 text-foreground"
                      : "hover:bg-secondary/40 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className="text-base flex-shrink-0">{mod.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="font-mono text-xs font-medium truncate">{mod.title}</div>
                    {mounted && progress > 0 && (
                      <div className="flex items-center gap-1.5 mt-1">
                        <div className="flex-1 h-0.5 bg-border rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full transition-all"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                        <span className="font-mono text-[10px] text-muted-foreground">{progress}%</span>
                      </div>
                    )}
                  </div>
                  <ChevronDown
                    className={`w-3.5 h-3.5 flex-shrink-0 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                  />
                </button>

                {/* Lessons */}
                {isExpanded && (
                  <div className="ml-2 mt-0.5 space-y-0.5">
                    {modLessons.map((lesson, li) => {
                      const isActive = lesson.id === currentLesson.id;
                      const isDone = mounted && isLessonComplete(lesson.id);

                      return (
                        <Link
                          key={lesson.id}
                          href={`/lesson/${mod.slug}/${lesson.slug}`}
                        >
                          <div
                            className={`flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-colors text-xs ${
                              isActive
                                ? "bg-primary/15 text-primary border-l-2 border-primary"
                                : isDone
                                ? "text-muted-foreground hover:bg-secondary/30 hover:text-foreground"
                                : "text-muted-foreground hover:bg-secondary/30 hover:text-foreground"
                            }`}
                          >
                            {isDone ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                            ) : isActive ? (
                              <div className="w-3.5 h-3.5 rounded-full border-2 border-primary flex-shrink-0 animate-pulse-amber" />
                            ) : (
                              <div className="w-3.5 h-3.5 rounded-full border border-border/60 flex-shrink-0" />
                            )}
                            <span className={`font-mono text-[10px] text-muted-foreground/60 w-4 flex-shrink-0`}>
                              {String(li + 1).padStart(2, "0")}
                            </span>
                            <span className={`flex-1 truncate ${isActive ? "font-medium" : ""}`}>
                              {lesson.title}
                            </span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
}

// ─── Main LessonPage ──────────────────────────────────────────────────────────

export default function LessonPage() {
  const { moduleSlug, lessonSlug } = useParams<{ moduleSlug: string; lessonSlug: string }>();
  const [, navigate] = useLocation();
  const {
    markLessonComplete,
    saveQuizAttempt,
    isLessonComplete,
    setLastVisitedLesson,
    getModuleProgress,
  } = useProgress();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [mounted, setMounted] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const lesson = getLessonBySlug(lessonSlug);
  const module = getModuleBySlug(moduleSlug);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (lesson) {
      setLastVisitedLesson(lesson.id);
      setQuizCompleted(false);
      // Scroll content to top on lesson change
      if (contentRef.current) {
        contentRef.current.scrollTop = 0;
      }
    }
  }, [lesson?.id]);

  if (!lesson || !module) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-mono font-bold text-2xl text-foreground mb-2">Lesson Not Found</h1>
          <p className="text-muted-foreground mb-4">This lesson doesn't exist.</p>
          <Link href="/">
            <Button className="font-mono">Go Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const nextLesson = getNextLesson(lesson.id);
  const prevLesson = getPrevLesson(lesson.id);
  const isComplete = mounted && isLessonComplete(lesson.id);
  const moduleProgress = mounted ? getModuleProgress(module.lessonIds) : 0;

  const handleMarkComplete = () => {
    markLessonComplete(lesson.id);
  };

  const handleQuizComplete = (score: number, total: number, answers: number[]) => {
    saveQuizAttempt({
      lessonId: lesson.id,
      score,
      total,
      answers,
      completedAt: new Date().toISOString(),
    });
    setQuizCompleted(true);
    // Auto-mark lesson complete when quiz is done
    markLessonComplete(lesson.id);
  };

  const handleNext = () => {
    if (nextLesson) {
      const nextModule = modules.find((m) => m.id === nextLesson.moduleId);
      if (nextModule) {
        navigate(`/lesson/${nextModule.slug}/${nextLesson.slug}`);
      }
    }
  };

  const handlePrev = () => {
    if (prevLesson) {
      const prevModule = modules.find((m) => m.id === prevLesson.moduleId);
      if (prevModule) {
        navigate(`/lesson/${prevModule.slug}/${prevLesson.slug}`);
      }
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Nav */}
      <nav className="border-b border-border/60 sticky top-0 z-50 bg-background/95 backdrop-blur-sm flex-shrink-0">
        <div className="flex items-center h-14 px-4 gap-3">
          {/* Mobile sidebar toggle */}
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden text-muted-foreground hover:text-foreground transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Logo */}
          <Link href="/">
            <span className="flex items-center gap-2">
              <span className="w-7 h-7 rounded bg-primary flex items-center justify-center flex-shrink-0">
                <Cpu className="w-4 h-4 text-primary-foreground" />
              </span>
              <span className="font-mono font-bold text-foreground text-sm hidden sm:block">
                AI Business Course
              </span>
            </span>
          </Link>

          {/* Breadcrumb */}
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground flex-1 min-w-0 ml-2">
            <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />
            <Link href={`/course/${lesson.difficulty}`}>
              <span className="hover:text-foreground transition-colors truncate capitalize font-mono">
                {lesson.difficulty}
              </span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="truncate font-mono text-foreground/70">{module.title}</span>
          </div>

          {/* Module progress */}
          <div className="hidden md:flex items-center gap-2 flex-shrink-0">
            <span className="font-mono text-xs text-muted-foreground">{moduleProgress}%</span>
            <div className="w-24 h-1.5 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary to-emerald-400 rounded-full transition-all duration-700"
                style={{ width: `${moduleProgress}%` }}
              />
            </div>
          </div>
        </div>
      </nav>

      <div className="flex flex-1 overflow-hidden">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex flex-col w-72 xl:w-80 border-r border-border/40 bg-sidebar flex-shrink-0 h-[calc(100vh-3.5rem)] sticky top-14 overflow-hidden">
          <CourseSidebar currentLesson={lesson} currentModule={module} />
        </aside>

        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setSidebarOpen(false)}
            />
            <aside className="absolute left-0 top-0 bottom-0 w-80 bg-sidebar border-r border-border/40 flex flex-col">
              <CourseSidebar
                currentLesson={lesson}
                currentModule={module}
                onClose={() => setSidebarOpen(false)}
              />
            </aside>
          </div>
        )}

        {/* Main Content */}
        <main
          ref={contentRef}
          className="flex-1 overflow-y-auto"
        >
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Lesson header */}
            <div className="mb-8 animate-fade-up">
              <div className="flex items-center gap-2 mb-3">
                <Badge
                  variant="outline"
                  className={`font-mono text-xs ${
                    lesson.difficulty === "beginner"
                      ? "border-emerald-500/30 text-emerald-400"
                      : "border-primary/30 text-primary"
                  }`}
                >
                  {module.icon} {module.title}
                </Badge>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  <span className="font-mono">{lesson.duration}</span>
                </div>
                {isComplete && (
                  <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 font-mono text-xs">
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    Completed
                  </Badge>
                )}
              </div>
              <h1 className="font-mono font-bold text-2xl lg:text-3xl text-foreground mb-2">
                {lesson.title}
              </h1>
              <div className="h-px bg-border/40 mt-4" />
            </div>

            {/* Lesson content */}
            <div
              className="lesson-content animate-fade-up"
              style={{ animationDelay: "0.1s" }}
              dangerouslySetInnerHTML={{ __html: renderMarkdown(lesson.content) }}
            />

            {/* Mark complete button */}
            {!isComplete && (
              <div className="mt-8 p-4 rounded-xl border border-border/40 bg-card/50 flex items-center justify-between gap-4 animate-fade-up" style={{ animationDelay: "0.15s" }}>
                <div>
                  <p className="font-mono text-sm font-medium text-foreground">Ready to continue?</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Complete the quiz below to mark this lesson as done.
                  </p>
                </div>
                <Button
                  onClick={handleMarkComplete}
                  className="font-mono text-xs gap-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 flex-shrink-0"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Mark Complete
                </Button>
              </div>
            )}

            {/* Quiz Section */}
            <div className="mt-10 animate-fade-up" style={{ animationDelay: "0.2s" }}>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-px flex-1 bg-border/40" />
                <span className="font-mono text-xs text-muted-foreground px-3">Knowledge Check</span>
                <div className="h-px flex-1 bg-border/40" />
              </div>
              <QuizPanel lesson={lesson} onComplete={handleQuizComplete} />
            </div>

            {/* Navigation */}
            <div className="mt-8 flex items-center justify-between gap-4 pt-6 border-t border-border/40 animate-fade-up" style={{ animationDelay: "0.25s" }}>
              <Button
                onClick={handlePrev}
                disabled={!prevLesson}
                variant="outline"
                className="font-mono text-xs gap-2 border-border disabled:opacity-30"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:block">
                  {prevLesson ? prevLesson.title : "Previous"}
                </span>
                <span className="sm:hidden">Previous</span>
              </Button>

              <div className="text-center hidden sm:block">
                <p className="font-mono text-xs text-muted-foreground">
                  {module.lessonIds.indexOf(lesson.id) + 1} / {module.lessonIds.length} in module
                </p>
              </div>

              <Button
                onClick={handleNext}
                disabled={!nextLesson}
                className="font-mono text-xs gap-2 bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-30"
              >
                <span className="hidden sm:block">
                  {nextLesson ? nextLesson.title : "Next"}
                </span>
                <span className="sm:hidden">Next</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
