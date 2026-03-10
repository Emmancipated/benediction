"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import Card, { CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useAuth } from "@/contexts/auth-context";

export default function ForgotPasswordPage() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await resetPassword(email);
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 pt-20">
      <div className="w-full max-w-md">
        <Link
          href="/auth/login"
          className="inline-flex items-center gap-2 text-foreground-muted hover:text-foreground transition mb-8"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to login
        </Link>

        <Card padding="lg">
          <CardHeader>
            <CardTitle className="text-2xl">Reset Password</CardTitle>
            <CardDescription>
              {submitted
                ? "Check your email for reset instructions"
                : "Enter your email to receive password reset instructions"}
            </CardDescription>
          </CardHeader>

          {submitted ? (
            <div className="space-y-4 mt-6">
              <div className="flex justify-center">
                <div className="h-16 w-16 rounded-full bg-accent-100 flex items-center justify-center">
                  <CheckCircle2 className="h-8 w-8 text-accent-500" />
                </div>
              </div>
              <p className="text-center text-foreground">
                We&apos;ve sent password reset instructions to <strong>{email}</strong>
              </p>
              <p className="text-sm text-foreground-muted text-center">
                Check your email for a link to reset your password. If you don&apos;t see it, check your spam folder.
              </p>
              <Link href="/auth/login">
                <Button variant="secondary" className="w-full" size="lg">
                  Back to Login
                </Button>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 mt-6">
              <Input
                label="Email Address"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
              />
              <Button type="submit" className="w-full" size="lg" loading={loading} disabled={loading}>
                Send Reset Link
              </Button>
              <p className="text-sm text-foreground-muted text-center">
                Remember your password?{" "}
                <Link href="/auth/login" className="font-medium text-primary-500 hover:underline">
                  Sign in
                </Link>
              </p>
            </form>
          )}
        </Card>
      </div>
    </div>
  );
}
