import Link from "next/link";
import {
  Award,
  BarChart3,
  GraduationCap,
  HelpCircle,
  Languages,
  LayoutGrid,
  Play,
  Shapes,
  Timer,
} from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Badge } from "@/components/ui/Badge";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-canvas text-fg-primary overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 inset-x-0 z-50 border-b border-border bg-surface/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
          <Link href="/landing" className="flex items-center gap-2 min-w-0">
            <div className="h-8 w-8 sm:h-9 sm:w-9 rounded-xl bg-brand text-white flex items-center justify-center shadow-sm shrink-0">
              <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
            <span className="font-bold text-sm sm:text-base font-headline tracking-tight text-fg-primary whitespace-nowrap">
              Play Loksewa
            </span>
          </Link>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <ThemeToggle className="h-8 w-8 sm:h-9 sm:w-9 p-0" />
            <Link
              href="/practice"
              className="text-xs font-semibold px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-lg bg-surface hover:bg-subtle border border-border text-fg-primary shadow-card transition-colors whitespace-nowrap"
            >
              <span className="sm:hidden">Practice</span>
              <span className="hidden sm:inline">Practice Arena</span>
            </Link>
            <Link
              href="/login"
              className="text-xs font-semibold px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-brand hover:bg-brand-hover transition-colors text-white shadow-sm whitespace-nowrap"
            >
              <span className="sm:hidden">Login</span>
              <span className="hidden sm:inline">Admin Login</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center min-h-[88vh] px-4 sm:px-6 text-center pt-28 pb-16">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgb(var(--brand)/0.10),transparent_60%)] pointer-events-none" />

        <div className="relative max-w-4xl mx-auto flex flex-col items-center">
          <Badge variant="success" dot className="mb-6 px-3.5 py-1">
            Nepal&apos;s #1 Loksewa PSC Exam Platform
          </Badge>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.08] max-w-3xl mb-6 font-headline text-fg-primary">
            Master Your{" "}
            <span className="text-brand-fg">Loksewa</span>{" "}
            Examinations
          </h1>

          <p className="max-w-xl text-fg-secondary text-base sm:text-lg leading-relaxed mb-10 font-nepali">
            खरिदार (तह ४) र नायब सुब्बा (तह ५) का नमुना सेटहरू, विषयगत अभ्यास तथा समयसीमा सहितको पूर्ण परीक्षा सिमुलेटर।
          </p>

          <div className="flex flex-col sm:flex-row gap-3.5 items-center">
            <Link
              href="/practice"
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-brand hover:bg-brand-hover text-white font-semibold text-sm shadow-sm transition-all active:scale-[0.98]"
            >
              Start Practice &amp; Mock Tests
              <Play className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <Link
              href="/quiz?mode=practice&category=General%20Knowledge"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-border-strong bg-surface hover:bg-subtle text-fg-primary text-sm font-semibold shadow-card transition-colors"
            >
              <HelpCircle className="h-4 w-4 text-brand-fg" />
              Quick 10-Q Quiz
            </Link>
          </div>

          {/* Stats Row */}
          <div className="mt-14 w-full max-w-2xl bg-surface border border-border rounded-2xl p-6 shadow-card grid grid-cols-3 gap-6">
            {[
              { value: "10,000+", label: "Verified Questions" },
              { value: "500+", label: "Model Sets" },
              { value: "50,000+", label: "Aspirants" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl sm:text-3xl font-extrabold text-fg-primary mb-1 font-headline tabular-nums">
                  {s.value}
                </div>
                <div className="text-xs text-fg-muted font-medium">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 sm:px-6 border-t border-border bg-subtle/40">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs text-brand-fg font-bold uppercase tracking-widest mb-2">
              Why Play Loksewa?
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-fg-primary font-headline">
              Everything you need to top the ranking
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: Timer,
                title: "Live Countdown Timer",
                desc: "Real exam simulation with official 45-minute countdown and negative mark deductions.",
              },
              {
                icon: LayoutGrid,
                title: "Question Grid & Palette",
                desc: "Jump freely between questions, flag doubts for review, and submit early at any time.",
              },
              {
                icon: Languages,
                title: "Bilingual Loksewa Format",
                desc: "Every question crafted in pure Nepali (Mukta) with English translations.",
              },
              {
                icon: BarChart3,
                title: "Instant Scoring & Reviews",
                desc: "Automatic score calculation (+2.0 / -0.4) with detailed question-by-question explanations.",
              },
              {
                icon: Award,
                title: "Level 4 & Level 5 Sets",
                desc: "Dedicated bundles tailored specifically for Kharidar and Nayab Subba syllabi.",
              },
              {
                icon: Shapes,
                title: "Subject-wise Drills",
                desc: "Practice GK, IQ, Constitution, Geography, Economics, History, and IT independently.",
              },
            ].map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="p-6 rounded-2xl border border-border bg-surface shadow-card hover:shadow-card-hover hover:border-brand/30 transition-all"
                >
                  <div className="h-11 w-11 rounded-xl flex items-center justify-center mb-4 bg-brand-soft text-brand-fg border border-brand/15">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-bold text-base mb-2 text-fg-primary font-headline">
                    {f.title}
                  </h3>
                  <p className="text-sm text-fg-secondary leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4 sm:px-6 bg-surface">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-fg-primary">
            <GraduationCap className="h-5 w-5 text-brand-fg" />
            <span className="text-sm font-bold font-headline">
              Play Loksewa
            </span>
          </div>
          <p className="text-xs text-fg-muted font-medium">
            © {new Date().getFullYear()} Play Loksewa. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
