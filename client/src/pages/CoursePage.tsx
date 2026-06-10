/*
 * AI Business Course — Course Track Page
 * Shows all modules for beginner or pro track with progress indicators
 * Terminal Noir design
 */

import { Link, useParams } from "wouter";
import { getModulesByDifficulty, getLessonsByModule, type Difficulty } from "@/data/courseData";
import { useProgress } from "@/contexts/ProgressContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  Cpu,
  GraduationCap,
  Lock,
  Rocket,
} from "lucide-react";
import { useEffect, useState } from "react";

const COLOR_MAP: Record<string, string> = {
  emerald: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
  blue: "text-blue-400 border-blue-500/30 bg-blue-500/10",
  violet: "text-violet-400 border-violet-500/30 bg-violet-500/10",
  amber: "text-amber-400 border-amber-500/30 bg-amber-500/10",
  rose: "text-rose-400 border-rose-500/30 bg-rose-500/10",
  cyan: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
  orange: "text-orange-400 border-orange-500/30 bg-orange-500/10",
  indigo: "text-indigo-400 border-indigo-500/30 bg-indigo-500/10",
};

export default function CoursePage() {
  const { track } = useParams<{ track: string }>();
  const difficulty = (track === "pro" ? "pro" : "beginner") as Difficulty;
  const { getModuleProgress, isLessonComplete } = useProgress();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const trackModules = getModulesByDifficulty(difficulty);
  const isBeginnerTrack = difficulty === "beginner";

  const totalLessons = trackModules.reduce((acc, m) => acc + m.lessonIds.length, 0);
  const completedLessons = mounted
    ? trackModules.reduce((acc, m) => {
        return acc + m.lessonIds.filter((id) => isLessonComplete(id)).length;
      }, 0)
    : 0;
  const overallProgress = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="border-b border-border/60 sticky top-0 z-50 bg-background/95 backdrop-blur-sm">
        <div className="container flex items-center justify-between h-14">
          <Link href="/">
            <span className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded bg-primary flex items-center justify-center">
                <Cpu className="w-4 h-4 text-primary-foreground" />
              </span>
              <span className="font-mono font-bold text-foreground text-sm tracking-tight">
                AI Business Course
              </span>
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href={`/course/${difficulty === "beginner" ? "pro" : "beginner"}`}>
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground text-xs font-mono gap-1.5">
                {difficulty === "beginner" ? <Rocket className="w-3.5 h-3.5" /> : <GraduationCap className="w-3.5 h-3.5" />}
                Switch to {difficulty === "beginner" ? "Pro" : "Beginner"}
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="container py-8">
        {/* Back */}
        <Link href="/">
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground font-mono text-xs gap-1.5 mb-6 -ml-2">
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </Button>
        </Link>

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 pb-8 border-b border-border/40">
          <div>
            <div className="flex items-center gap-2 mb-3">
              {isBeginnerTrack ? (
                <GraduationCap className="w-5 h-5 text-emerald-400" />
              ) : (
                <Rocket className="w-5 h-5 text-primary" />
              )}
              <Badge
                className={`font-mono text-xs ${
                  isBeginnerTrack
                    ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                    : "bg-primary/10 text-primary border-primary/20"
                }`}
              >
                {isBeginnerTrack ? "Beginner Track" : "Pro Track"}
              </Badge>
            </div>
            <h1 className="font-mono font-bold text-3xl lg:text-4xl text-foreground mb-2">
              {isBeginnerTrack ? "Foundation Track" : "Advanced Track"}
            </h1>
            <p className="text-muted-foreground max-w-xl">
              {isBeginnerTrack
                ? "Build your first digital income stream. Learn AI tools, digital products, and selling fundamentals."
                : "Scale to $10K/month and beyond. Master SaaS, SEO, memberships, and automation systems."}
            </p>
          </div>

          {/* Overall progress */}
          <div className="lg:min-w-[220px]">
            <div className="rounded-xl border border-border bg-card p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs text-muted-foreground">Overall Progress</span>
                <span className={`font-mono text-sm font-bold ${isBeginnerTrack ? "text-emerald-400" : "text-primary"}`}>
                  {overallProgress}%
                </span>
              </div>
              <Progress
                value={overallProgress}
                className="h-1.5 bg-secondary"
              />
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-muted-foreground font-mono">
                  {completedLessons}/{totalLessons} lessons
                </span>
                <span className="text-xs text-muted-foreground font-mono">
                  {trackModules.length} modules
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Modules */}
        <div className="space-y-4">
          {trackModules.map((mod, modIndex) => {
            const lessons = getLessonsByModule(mod.id);
            const progress = mounted ? getModuleProgress(mod.lessonIds) : 0;
            const colorClass = COLOR_MAP[mod.color] || COLOR_MAP.emerald;
            const firstLesson = lessons[0];

            return (
              <div
                key={mod.id}
                className="rounded-xl border border-border bg-card overflow-hidden hover:border-border/80 transition-colors"
              >
                {/* Module header */}
                <div className="p-5 border-b border-border/40">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-lg border flex items-center justify-center text-2xl flex-shrink-0 ${colorClass}`}>
                      {mod.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-xs text-muted-foreground">
                          Module {String(modIndex + 1).padStart(2, "0")}
                        </span>
                        {progress === 100 && (
                          <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 font-mono text-xs">
                            <CheckCircle2 className="w-3 h-3 mr-1" />
                            Complete
                          </Badge>
                        )}
                      </div>
                      <h2 className="font-mono font-bold text-lg text-foreground mb-1">{mod.title}</h2>
                      <p className="text-muted-foreground text-sm">{mod.description}</p>
                    </div>
                    <div className="hidden lg:flex flex-col items-end gap-2 flex-shrink-0">
                      <div className="text-right">
                        <div className="font-mono text-xs text-muted-foreground mb-1">
                          {mounted ? Math.round(progress) : 0}% complete
                        </div>
                        <div className="w-24 h-1.5 bg-secondary rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-primary to-emerald-400 rounded-full transition-all duration-700"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                      {firstLesson && (
                        <Link href={`/lesson/${mod.slug}/${firstLesson.slug}`}>
                          <Button
                            size="sm"
                            className="font-mono text-xs gap-1.5 bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20"
                          >
                            {progress > 0 ? "Continue" : "Start Module"}
                            <ChevronRight className="w-3.5 h-3.5" />
                          </Button>
                        </Link>
                      )}
                    </div>
                  </div>
                </div>

                {/* Lessons list */}
                <div className="divide-y divide-border/30">
                  {lessons.map((lesson, lessonIndex) => {
                    const isComplete = mounted && isLessonComplete(lesson.id);
                    return (
                      <Link
                        key={lesson.id}
                        href={`/lesson/${mod.slug}/${lesson.slug}`}
                      >
                        <div className="flex items-center gap-4 px-5 py-3.5 hover:bg-secondary/30 transition-colors group cursor-pointer">
                          {/* Status icon */}
                          <div className="flex-shrink-0">
                            {isComplete ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                            ) : (
                              <div className="w-4 h-4 rounded-full border-2 border-border/60 group-hover:border-primary/50 transition-colors" />
                            )}
                          </div>

                          {/* Lesson number */}
                          <span className="font-mono text-xs text-muted-foreground w-6 flex-shrink-0">
                            {String(lessonIndex + 1).padStart(2, "0")}
                          </span>

                          {/* Title */}
                          <span
                            className={`flex-1 text-sm font-medium transition-colors ${
                              isComplete
                                ? "text-muted-foreground line-through"
                                : "text-foreground group-hover:text-primary"
                            }`}
                          >
                            {lesson.title}
                          </span>

                          {/* Duration */}
                          <div className="flex items-center gap-1 text-xs text-muted-foreground flex-shrink-0">
                            <Clock className="w-3 h-3" />
                            <span className="font-mono">{lesson.duration}</span>
                          </div>

                          {/* Quiz indicator */}
                          <div className="flex items-center gap-1 text-xs text-muted-foreground flex-shrink-0">
                            <BookOpen className="w-3 h-3" />
                            <span className="font-mono">{lesson.quiz.length}Q</span>
                          </div>

                          <ChevronRight className="w-4 h-4 text-muted-foreground/40 group-hover:text-primary group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                        </div>
                      </Link>
                    );
                  })}
                </div>

                {/* Mobile CTA */}
                {firstLesson && (
                  <div className="p-4 lg:hidden border-t border-border/40">
                    <Link href={`/lesson/${mod.slug}/${firstLesson.slug}`}>
                      <Button className="w-full font-mono text-xs gap-1.5 bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20">
                        {progress > 0 ? "Continue Module" : "Start Module"}
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
