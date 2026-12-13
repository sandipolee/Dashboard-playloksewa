"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Database,
  GraduationCap,
  Lock,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{
    text: string;
    type: "success" | "error";
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const supabase = createClient();

      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: email.split("@")[0],
            },
          },
        });

        setLoading(false);
        if (error) {
          setMessage({ text: error.message, type: "error" });
        } else if (data.session) {
          setMessage({
            text: "Account created successfully! Redirecting...",
            type: "success",
          });
          setTimeout(() => {
            router.push("/");
            router.refresh();
          }, 1000);
        } else {
          setMessage({
            text: "Registration submitted! Check your email to confirm your account.",
            type: "success",
          });
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        setLoading(false);
        if (error) {
          let msg = error.message;
          if (msg.toLowerCase().includes("invalid login credentials")) {
            msg = "Incorrect email or password. Please try again.";
          } else if (msg.toLowerCase().includes("email not confirmed")) {
            msg = "Please confirm your email before signing in.";
          } else if (msg.toLowerCase().includes("too many requests")) {
            msg = "Too many attempts. Please wait a few minutes and try again.";
          }
          setMessage({ text: msg, type: "error" });
        } else {
          setMessage({
            text: "Sign in successful! Redirecting...",
            type: "success",
          });
          setTimeout(() => {
            router.push("/");
            router.refresh();
          }, 800);
        }
      }
    } catch (err: unknown) {
      setLoading(false);
      const errMessage =
        err instanceof Error
          ? err.message
          : "An unexpected error occurred. Please try again.";
      setMessage({ text: errMessage, type: "error" });
    }
  };

  return (
    <main className="min-h-screen flex flex-col justify-between relative overflow-hidden px-4 sm:px-6 py-6 bg-canvas text-fg-primary">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgb(var(--brand)/0.08),transparent_55%)] pointer-events-none" />

      {/* Top Utility Row */}
      <div className="relative z-10 max-w-6xl w-full mx-auto flex items-center justify-between">
        <Link
          href="/landing"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-surface hover:bg-subtle text-xs font-semibold text-fg-secondary hover:text-fg-primary shadow-card transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </Link>
        <ThemeToggle className="h-9 w-9 p-0" />
      </div>

      {/* Centered Card */}
      <div className="w-full max-w-md mx-auto relative z-10 my-8">
        <div className="bg-surface border border-border rounded-2xl p-7 sm:p-9 shadow-card">
          <div className="flex flex-col items-center mb-7 text-center">
            <div className="h-12 w-12 rounded-2xl bg-brand text-white flex items-center justify-center mb-4 shadow-sm">
              <GraduationCap className="h-6 w-6" />
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-fg-primary font-headline mb-1">
              Play Loksewa
            </h1>
            <p className="text-xs text-fg-muted font-medium">
              Administrator &amp; Editorial Console
            </p>
          </div>

          {message && (
            <div
              className={`mb-5 p-3 rounded-xl text-xs font-semibold flex items-center gap-2.5 border ${
                message.type === "success"
                  ? "bg-success-soft border-success/30 text-success-fg"
                  : "bg-danger-soft border-danger/30 text-danger-fg"
              }`}
            >
              {message.type === "success" ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0" />
              )}
              <span>{message.text}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label
                className="text-xs font-semibold text-fg-secondary block"
                htmlFor="email"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-fg-muted" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="admin@playloksewa.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-surface border border-border-strong text-fg-primary placeholder:text-fg-muted transition-all py-2.5 pl-10 pr-4 text-sm rounded-xl"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                className="text-xs font-semibold text-fg-secondary block"
                htmlFor="password"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-fg-muted" />
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-surface border border-border-strong text-fg-primary placeholder:text-fg-muted transition-all py-2.5 pl-10 pr-4 text-sm rounded-xl"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                disabled={loading}
                type="submit"
                className="w-full bg-brand hover:bg-brand-hover text-white font-semibold py-3 rounded-xl shadow-sm active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer text-sm"
              >
                {loading ? (
                  <span>Authenticating...</span>
                ) : (
                  <>
                    <span>
                      {isSignUp
                        ? "Create Admin Account"
                        : "Sign In to Dashboard"}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>

            <div className="text-center pt-1">
              <button
                type="button"
                onClick={() => {
                  setIsSignUp(!isSignUp);
                  setMessage(null);
                }}
                className="text-xs font-medium text-brand-fg hover:underline"
              >
                {isSignUp
                  ? "Already have credentials? Sign In"
                  : "Need an account? Register here"}
              </button>
            </div>
          </form>

          <div className="mt-7 pt-5 border-t border-border flex items-center justify-center gap-4 text-xs text-fg-muted font-medium">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-success-fg" />
              Supabase Auth
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Database className="h-4 w-4 text-brand-fg" />
              PostgreSQL
            </span>
          </div>
        </div>
      </div>

      <p className="relative z-10 text-center text-xs text-fg-muted">
        © {new Date().getFullYear()} Play Loksewa. All rights reserved.
      </p>
    </main>
  );
}
