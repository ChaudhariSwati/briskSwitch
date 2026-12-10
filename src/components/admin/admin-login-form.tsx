"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowRight, KeyRound, Loader2, Lock, Mail } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  adminSignIn,
  isAuthorizedAdminEmail,
  isFirebaseConfigured,
  sendAdminPasswordReset,
  subscribeAuthState,
} from "@/lib/firebase";

function mapAuthError(err: unknown): string {
  const code = (err as { code?: string })?.code ?? "";
  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Invalid email or password. Double-check your Firebase Auth credentials.";
    case "auth/too-many-requests":
      return "Too many login attempts. Please wait a few minutes or reset your password.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/user-disabled":
      return "This account has been disabled in Firebase Auth.";
    default:
      return err instanceof Error ? err.message : "Sign-in failed. Please try again.";
  }
}

export function AdminLoginForm() {
  const router = useRouter();
  const configured = isFirebaseConfigured();

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [resetSent, setResetSent] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!configured) return;
    const unsub = subscribeAuthState((user) => {
      if (user && isAuthorizedAdminEmail(user.email)) {
        router.replace("/admin");
      }
    });
    return unsub;
  }, [configured, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResetSent(null);

    if (!email.trim() || !password) {
      setError("Please enter both email and password.");
      return;
    }

    setLoading(true);
    try {
      await adminSignIn(email, password);
      router.replace("/admin");
    } catch (err) {
      setError(mapAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordReset = async () => {
    setError(null);
    setResetSent(null);
    if (!email.trim()) {
      setError("Enter your admin email above first to send a password reset link.");
      return;
    }
    setLoading(true);
    try {
      await sendAdminPasswordReset(email);
      setResetSent(`Password reset email sent to ${email.trim()}. Check your inbox.`);
    } catch (err) {
      setError(mapAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md space-y-6">
      <div className="border-border-strong bg-surface rounded-[var(--radius-xl)] border p-6 shadow-[var(--shadow-md)] sm:p-8">
        <div className="space-y-2">
          <Badge variant="accent">
            <Lock aria-hidden="true" className="h-3 w-3" />
            Admin Portal
          </Badge>
          <h1 className="text-2xl font-bold sm:text-3xl">Setu Solution Sign In</h1>
          <p className="text-text-secondary text-sm">
            Sign in with your authorized Setu Solution admin account to manage leads and enquiries.
          </p>
        </div>

        {!configured ? (
          <div
            role="alert"
            className="border-warning/35 bg-warning-subtle text-text mt-6 space-y-2 rounded-[var(--radius-lg)] border p-4 text-xs leading-relaxed"
          >
            <p className="font-semibold">Firebase Web SDK keys missing</p>
            <p className="text-text-secondary">
              Add <code>NEXT_PUBLIC_FIREBASE_API_KEY</code>,{" "}
              <code>NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID</code>, and{" "}
              <code>NEXT_PUBLIC_FIREBASE_APP_ID</code> in <code>.env</code> (and Vercel Environment
              Variables), then rebuild.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            {error && (
              <div
                role="alert"
                aria-live="polite"
                className="border-danger/30 bg-danger-subtle text-danger flex items-start gap-2 rounded-[var(--radius-md)] border px-3.5 py-2.5 text-xs"
              >
                <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {resetSent && (
              <div
                role="status"
                aria-live="polite"
                className="border-success/30 bg-success-subtle text-success rounded-[var(--radius-md)] border px-3.5 py-2.5 text-xs"
              >
                {resetSent}
              </div>
            )}

            <div className="space-y-1.5">
              <label htmlFor="admin-email" className="text-text block text-sm font-medium">
                Admin Email
              </label>
              <div className="relative">
                <Mail
                  aria-hidden="true"
                  className="text-text-muted pointer-events-none absolute top-3 left-3.5 h-4 w-4"
                />
                <Input
                  id="admin-email"
                  type="email"
                  autoComplete="email"
                  placeholder="official@setusolution.in"
                  className="pl-10"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="admin-password" className="text-text block text-sm font-medium">
                  Password
                </label>
                <button
                  type="button"
                  onClick={handlePasswordReset}
                  disabled={loading}
                  className="text-accent-strong cursor-pointer text-xs font-medium hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <KeyRound
                  aria-hidden="true"
                  className="text-text-muted pointer-events-none absolute top-3 left-3.5 h-4 w-4"
                />
                <Input
                  id="admin-password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="pl-10"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                />
              </div>
            </div>

            <Button type="submit" size="lg" className="w-full" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign in to Admin <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </>
              )}
            </Button>
          </form>
        )}
      </div>

      <p className="text-text-muted text-center text-xs">
        <Link href="/" className="hover:text-text underline underline-offset-4">
          ← Back to Setu Solution website
        </Link>
      </p>
    </div>
  );
}
