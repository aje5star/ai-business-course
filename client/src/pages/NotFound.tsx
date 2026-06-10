/*
 * AI Business Course — 404 Not Found Page
 * Terminal Noir design: dark bg, amber accent, monospace typography
 */

import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Cpu, Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Nav */}
      <nav className="border-b border-border/60 sticky top-0 z-50 bg-background/95 backdrop-blur-sm">
        <div className="container flex items-center h-14">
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
        </div>
      </nav>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          {/* 404 display */}
          <div className="mb-6">
            <div className="font-mono font-bold text-8xl text-primary/20 leading-none select-none">
              404
            </div>
            <div className="font-mono text-xs text-muted-foreground mt-2 tracking-widest uppercase">
              Page Not Found
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-6 mb-6 text-left">
            <div className="flex items-center gap-2 mb-3">
              <Search className="w-4 h-4 text-primary" />
              <span className="font-mono text-xs text-primary">Error 404</span>
            </div>
            <h1 className="font-mono font-bold text-xl text-foreground mb-2">
              This lesson doesn't exist
            </h1>
            <p className="text-muted-foreground text-sm leading-relaxed">
              The page you're looking for may have been moved, renamed, or doesn't exist.
              Head back to the course homepage to find what you need.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-mono gap-2 w-full sm:w-auto">
                <Home className="w-4 h-4" />
                Back to Home
              </Button>
            </Link>
            <Link href="/curriculum">
              <Button
                variant="outline"
                className="border-border text-foreground hover:border-primary/50 font-mono gap-2 w-full sm:w-auto"
              >
                View Curriculum
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
