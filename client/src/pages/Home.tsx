/*
 * AI Business Course — Home Page
 * Terminal Noir: dark bg, amber accent, asymmetric hero, module grid
 */

import { Link } from "wouter";
import { useState, useEffect } from "react";
import { modules, lessons, getModulesByDifficulty } from "@/data/courseData";
import { useProgress } from "@/contexts/ProgressContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Code2,
  Cpu,
  GraduationCap,
  LayoutDashboard,
  Rocket,
  Star,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

const STATS = [
  { label: "Total Lessons", value: "32", icon: BookOpen },
  { label: "Beginner Modules", value: "4", icon: GraduationCap },
  { label: "Pro Modules", value: "4", icon: Rocket },
  { label: "Quiz Questions", value: "96", icon: CheckCircle2 },
];

const FEATURES = [
  {
    icon: Cpu,
    title: "AI-Powered Curriculum",
    desc: "Every lesson is built around real AI tools and strategies that work in 2026.",
  },
  {
    icon: LayoutDashboard,
    title: "Progress Tracking",
    desc: "Track your completion across modules with a persistent progress dashboard.",
  },
  {
    icon: Code2,
    title: "Hands-On Quizzes",
    desc: "Test your knowledge after every lesson with targeted multiple-choice questions.",
  },
  {
    icon: TrendingUp,
    title: "Two Learning Tracks",
    desc: "Beginner track for newcomers, Pro track for scaling to $10K+/month.",
  },
  {
    icon: Zap,
    title: "Actionable Frameworks",
    desc: "Every lesson ends with a specific action step you can take immediately.",
  },
  {
    icon: Users,
    title: "Real Business Models",
    desc: "Learn from proven digital product categories with documented revenue potential.",
  },
];

export default function Home() {
  const { getOverallProgress, currentPath, setCurrentPath } = useProgress();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const beginnerProgress = mounted ? getOverallProgress("beginner") : 0;
  const proProgress = mounted ? getOverallProgress("pro") : 0;
  const beginnerModules = getModulesByDifficulty("beginner");
  const proModules = getModulesByDifficulty("pro");

  return (
    <div className="min-h-screen bg-background">
      {/* Top Nav */}
      <nav className="border-b border-border/60 sticky top-0 z-50 bg-background/95 backdrop-blur-sm">
        <div className="container flex items-center justify-between h-14">
          <Link href="/">
            <span className="flex items-center gap-2.5 group">
              <span className="w-7 h-7 rounded bg-primary flex items-center justify-center">
                <Cpu className="w-4 h-4 text-primary-foreground" />
              </span>
              <span className="font-mono font-bold text-foreground text-sm tracking-tight">
                AI Business Course
              </span>
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/curriculum">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground text-xs">
                Curriculum
              </Button>
            </Link>
            <Link href="/course/beginner">
              <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-mono">
                Start Learning
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/40">
        {/* Grid background */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(oklch(0.75 0.18 75) 1px, transparent 1px), linear-gradient(90deg, oklch(0.75 0.18 75) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="container relative py-20 lg:py-28">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-6">
              <Badge
                variant="outline"
                className="border-primary/40 text-primary bg-primary/10 font-mono text-xs px-3 py-1"
              >
                <Star className="w-3 h-3 mr-1.5" />
                2026 Edition
              </Badge>
              <Badge
                variant="outline"
                className="border-border text-muted-foreground font-mono text-xs px-3 py-1"
              >
                {lessons.length} Lessons Free
              </Badge>
            </div>
            <h1 className="font-mono font-bold text-4xl lg:text-6xl text-foreground leading-tight mb-6">
              Build Your{" "}
              <span className="text-primary relative">
                AI Business
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary/50 rounded" />
              </span>
              <br />
              From Zero to $10K/mo
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-2xl">
              A complete, free curriculum covering AI prompt packs, digital products, SEO toolkits,
              SaaS tools, automation systems, and membership communities. Two tracks: Beginner and Pro.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/course/beginner">
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 font-mono gap-2 group"
                >
                  Start Beginner Track
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/course/pro">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-border text-foreground hover:border-primary/50 font-mono gap-2"
                >
                  <Rocket className="w-4 h-4" />
                  Pro Track
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-b border-border/40 bg-card/30">
        <div className="container py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                  <stat.icon className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <div className="font-mono font-bold text-xl text-foreground">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Paths */}
      <section className="container py-16">
        <div className="mb-10">
          <p className="font-mono text-primary text-xs uppercase tracking-widest mb-2">Choose Your Path</p>
          <h2 className="font-mono font-bold text-2xl lg:text-3xl text-foreground">
            Two Tracks. One Goal.
          </h2>
          <p className="text-muted-foreground mt-2 max-w-xl">
            Start with the Beginner track to build your foundation, or jump into Pro to scale your existing business.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Beginner Track */}
          <div className="group relative rounded-xl border border-border bg-card p-6 hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <GraduationCap className="w-5 h-5 text-emerald-400" />
                  <span className="font-mono text-xs text-emerald-400 uppercase tracking-widest">Beginner</span>
                </div>
                <h3 className="font-mono font-bold text-xl text-foreground">Foundation Track</h3>
                <p className="text-muted-foreground text-sm mt-1">
                  Build your first digital income stream from scratch
                </p>
              </div>
              <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 font-mono text-xs">
                4 Modules
              </Badge>
            </div>

            {/* Progress */}
            {mounted && beginnerProgress > 0 && (
              <div className="mb-4">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-muted-foreground font-mono">Progress</span>
                  <span className="text-emerald-400 font-mono">{beginnerProgress}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-bar-fill" style={{ width: `${beginnerProgress}%` }} />
                </div>
              </div>
            )}

            <ul className="space-y-2 mb-6">
              {beginnerModules.map((mod) => (
                <li key={mod.id} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="text-base">{mod.icon}</span>
                  <span>{mod.title}</span>
                </li>
              ))}
            </ul>

            <Link href="/course/beginner">
              <Button className="w-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 font-mono gap-2 group/btn">
                {beginnerProgress > 0 ? "Continue Learning" : "Start Beginner Track"}
                <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          {/* Pro Track */}
          <div className="group relative rounded-xl border border-border bg-card p-6 hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Rocket className="w-5 h-5 text-primary" />
                  <span className="font-mono text-xs text-primary uppercase tracking-widest">Pro</span>
                </div>
                <h3 className="font-mono font-bold text-xl text-foreground">Advanced Track</h3>
                <p className="text-muted-foreground text-sm mt-1">
                  Scale to $10K/month with SaaS, SEO, and automation
                </p>
              </div>
              <Badge className="bg-primary/10 text-primary border-primary/20 font-mono text-xs">
                4 Modules
              </Badge>
            </div>

            {/* Progress */}
            {mounted && proProgress > 0 && (
              <div className="mb-4">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-muted-foreground font-mono">Progress</span>
                  <span className="text-primary font-mono">{proProgress}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-bar-fill" style={{ width: `${proProgress}%` }} />
                </div>
              </div>
            )}

            <ul className="space-y-2 mb-6">
              {proModules.map((mod) => (
                <li key={mod.id} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="text-base">{mod.icon}</span>
                  <span>{mod.title}</span>
                </li>
              ))}
            </ul>

            <Link href="/course/pro">
              <Button className="w-full bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 font-mono gap-2 group/btn">
                {proProgress > 0 ? "Continue Pro Track" : "Start Pro Track"}
                <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-border/40 bg-card/20">
        <div className="container py-16">
          <div className="mb-10">
            <p className="font-mono text-primary text-xs uppercase tracking-widest mb-2">Why This Course</p>
            <h2 className="font-mono font-bold text-2xl lg:text-3xl text-foreground">
              Everything You Need to Succeed
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="rounded-lg border border-border/60 bg-card p-5 hover:border-primary/30 transition-colors"
              >
                <div className="w-9 h-9 rounded bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
                  <f.icon className="w-4 h-4 text-primary" />
                </div>
                <h3 className="font-mono font-semibold text-foreground text-sm mb-1.5">{f.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Modules Preview */}
      <section className="container py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="font-mono text-primary text-xs uppercase tracking-widest mb-2">Full Curriculum</p>
            <h2 className="font-mono font-bold text-2xl text-foreground">All 8 Modules</h2>
          </div>
          <Link href="/curriculum">
            <Button variant="outline" size="sm" className="font-mono text-xs gap-1.5 border-border">
              View All <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {modules.map((mod, i) => (
            <Link
              key={mod.id}
              href={`/course/${mod.difficulty}`}
            >
              <div className="rounded-lg border border-border/60 bg-card p-4 hover:border-primary/40 transition-all duration-200 hover:bg-card/80 cursor-pointer group h-full">
                <div className="flex items-start justify-between mb-3">
                  <span className="text-2xl">{mod.icon}</span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-mono font-semibold text-sm text-foreground mb-1 group-hover:text-primary transition-colors">
                  {mod.title}
                </h3>
                <p className="text-xs text-muted-foreground line-clamp-2 mb-3">{mod.description}</p>
                <div className="flex items-center justify-between">
                  <Badge
                    variant="outline"
                    className={`text-xs font-mono ${
                      mod.difficulty === "beginner"
                        ? "border-emerald-500/30 text-emerald-400"
                        : "border-primary/30 text-primary"
                    }`}
                  >
                    {mod.difficulty}
                  </Badge>
                  <span className="text-xs text-muted-foreground font-mono">
                    {mod.lessonIds.length} lessons
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border/40">
        <div className="container py-16 text-center">
          <h2 className="font-mono font-bold text-2xl lg:text-3xl text-foreground mb-4">
            Ready to Build Your AI Business?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Start with the free beginner track and work your way up. No signup required — just start learning.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/course/beginner">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-mono gap-2 group">
                Begin Free Course
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/curriculum">
              <Button size="lg" variant="outline" className="border-border font-mono">
                Browse Curriculum
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-card/20">
        <div className="container py-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded bg-primary/20 flex items-center justify-center">
              <Cpu className="w-3.5 h-3.5 text-primary" />
            </span>
            <span className="font-mono text-xs text-muted-foreground">AI Business Course © 2026</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/curriculum">
              <span className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors">
                Curriculum
              </span>
            </Link>
            <Link href="/course/beginner">
              <span className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors">
                Beginner
              </span>
            </Link>
            <Link href="/course/pro">
              <span className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors">
                Pro
              </span>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
