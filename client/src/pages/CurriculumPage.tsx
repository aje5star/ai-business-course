/*
 * AI Business Course — Curriculum Overview Page
 * Shows all 8 modules with lesson previews
 */

import { Link } from "wouter";
import { modules, getLessonsByModule } from "@/data/courseData";
import { useProgress } from "@/contexts/ProgressContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, BookOpen, CheckCircle2, ChevronRight, Clock, Cpu, GraduationCap, Rocket } from "lucide-react";
import { useEffect, useState } from "react";

const COLOR_BORDER: Record<string, string> = {
  emerald: "border-l-emerald-500",
  blue: "border-l-blue-500",
  violet: "border-l-violet-500",
  amber: "border-l-amber-500",
  rose: "border-l-rose-500",
  cyan: "border-l-cyan-500",
  orange: "border-l-orange-500",
  indigo: "border-l-indigo-500",
};

export default function CurriculumPage() {
  const { isLessonComplete } = useProgress();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const beginnerModules = modules.filter((m) => m.difficulty === "beginner");
  const proModules = modules.filter((m) => m.difficulty === "pro");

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
              <span className="font-mono font-bold text-foreground text-sm">AI Business Course</span>
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/course/beginner">
              <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-mono">
                Start Learning
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="container py-8 max-w-5xl">
        <Link href="/">
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground font-mono text-xs gap-1.5 mb-6 -ml-2">
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </Button>
        </Link>

        <div className="mb-10">
          <p className="font-mono text-primary text-xs uppercase tracking-widest mb-2">Full Curriculum</p>
          <h1 className="font-mono font-bold text-3xl text-foreground mb-3">
            All 8 Modules — 32 Lessons
          </h1>
          <p className="text-muted-foreground max-w-2xl">
            A complete AI business education from zero to scaling. Every lesson includes a knowledge quiz to test your understanding.
          </p>
        </div>

        {/* Beginner Track */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/40">
            <GraduationCap className="w-5 h-5 text-emerald-400" />
            <h2 className="font-mono font-bold text-xl text-foreground">Beginner Track</h2>
            <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 font-mono text-xs">
              4 Modules · 16 Lessons
            </Badge>
            <Link href="/course/beginner" className="ml-auto">
              <Button size="sm" className="font-mono text-xs gap-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20">
                Start Track <ChevronRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>

          <div className="space-y-4">
            {beginnerModules.map((mod, i) => {
              const lessons = getLessonsByModule(mod.id);
              const borderColor = COLOR_BORDER[mod.color] || "border-l-emerald-500";
              return (
                <div key={mod.id} className={`rounded-xl border border-border bg-card border-l-4 ${borderColor} overflow-hidden`}>
                  <div className="p-5">
                    <div className="flex items-start gap-3 mb-4">
                      <span className="text-2xl">{mod.icon}</span>
                      <div>
                        <div className="font-mono text-xs text-muted-foreground mb-0.5">Module {String(i + 1).padStart(2, "0")}</div>
                        <h3 className="font-mono font-bold text-base text-foreground">{mod.title}</h3>
                        <p className="text-muted-foreground text-sm mt-1">{mod.description}</p>
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {lessons.map((lesson, li) => {
                        const done = mounted && isLessonComplete(lesson.id);
                        return (
                          <Link key={lesson.id} href={`/lesson/${mod.slug}/${lesson.slug}`}>
                            <div className="flex items-center gap-2.5 p-2.5 rounded-lg hover:bg-secondary/40 transition-colors group cursor-pointer">
                              {done ? (
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                              ) : (
                                <div className="w-3.5 h-3.5 rounded-full border border-border/60 group-hover:border-primary/50 flex-shrink-0 transition-colors" />
                              )}
                              <span className="font-mono text-xs text-muted-foreground w-5">{String(li + 1).padStart(2, "0")}</span>
                              <span className={`text-sm flex-1 truncate transition-colors ${done ? "text-muted-foreground line-through" : "text-foreground group-hover:text-primary"}`}>
                                {lesson.title}
                              </span>
                              <div className="flex items-center gap-1 text-xs text-muted-foreground flex-shrink-0">
                                <Clock className="w-3 h-3" />
                                <span className="font-mono">{lesson.duration}</span>
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Pro Track */}
        <section>
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/40">
            <Rocket className="w-5 h-5 text-primary" />
            <h2 className="font-mono font-bold text-xl text-foreground">Pro Track</h2>
            <Badge className="bg-primary/10 text-primary border-primary/20 font-mono text-xs">
              4 Modules · 16 Lessons
            </Badge>
            <Link href="/course/pro" className="ml-auto">
              <Button size="sm" className="font-mono text-xs gap-1.5 bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20">
                Start Track <ChevronRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>

          <div className="space-y-4">
            {proModules.map((mod, i) => {
              const lessons = getLessonsByModule(mod.id);
              const borderColor = COLOR_BORDER[mod.color] || "border-l-amber-500";
              return (
                <div key={mod.id} className={`rounded-xl border border-border bg-card border-l-4 ${borderColor} overflow-hidden`}>
                  <div className="p-5">
                    <div className="flex items-start gap-3 mb-4">
                      <span className="text-2xl">{mod.icon}</span>
                      <div>
                        <div className="font-mono text-xs text-muted-foreground mb-0.5">Module {String(i + 5).padStart(2, "0")}</div>
                        <h3 className="font-mono font-bold text-base text-foreground">{mod.title}</h3>
                        <p className="text-muted-foreground text-sm mt-1">{mod.description}</p>
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {lessons.map((lesson, li) => {
                        const done = mounted && isLessonComplete(lesson.id);
                        return (
                          <Link key={lesson.id} href={`/lesson/${mod.slug}/${lesson.slug}`}>
                            <div className="flex items-center gap-2.5 p-2.5 rounded-lg hover:bg-secondary/40 transition-colors group cursor-pointer">
                              {done ? (
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                              ) : (
                                <div className="w-3.5 h-3.5 rounded-full border border-border/60 group-hover:border-primary/50 flex-shrink-0 transition-colors" />
                              )}
                              <span className="font-mono text-xs text-muted-foreground w-5">{String(li + 1).padStart(2, "0")}</span>
                              <span className={`text-sm flex-1 truncate transition-colors ${done ? "text-muted-foreground line-through" : "text-foreground group-hover:text-primary"}`}>
                                {lesson.title}
                              </span>
                              <div className="flex items-center gap-1 text-xs text-muted-foreground flex-shrink-0">
                                <Clock className="w-3 h-3" />
                                <span className="font-mono">{lesson.duration}</span>
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
