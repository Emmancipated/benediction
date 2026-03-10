"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Card, { CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { Select } from "@/components/ui/Input";
import { useAuth } from "@/contexts/auth-context";

export default function SignupPage() {
  const router = useRouter();
  const { signup } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    userType: "customer" as "customer" | "partner",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!formData.name || !formData.email || !formData.password) {
      setError("Please fill in all required fields");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    setLoading(true);
    try {
      await signup(formData.email, formData.password, formData.name, formData.userType);
      router.push("/dashboard");
    } catch {
      setError("Failed to create account");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 pt-20 pb-12">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-foreground-muted hover:text-foreground transition mb-8"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to home
        </Link>

        <Card padding="lg">
          <CardHeader>
            <CardTitle className="text-2xl">Create Account</CardTitle>
            <CardDescription>Join Benediction Logistics today</CardDescription>
          </CardHeader>

          <form onSubmit={handleSubmit} className="space-y-4 mt-6">
            {error && (
              <div className="rounded-lg border border-error bg-error-light/50 px-4 py-3 text-sm text-error">
                {error}
              </div>
            )}

            <Input
              label="Full Name"
              placeholder="John Doe"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              disabled={loading}
            />

            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              disabled={loading}
            />

            <Select
              label="Account Type"
              value={formData.userType}
              onChange={(e) => setFormData({ ...formData, userType: e.target.value as "customer" | "partner" })}
              options={[
                { value: "customer", label: "Customer" },
                { value: "partner", label: "Delivery Partner" },
              ]}
              disabled={loading}
            />

            <Input
              label="Password"
              type="password"
              placeholder="Minimum 6 characters"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              disabled={loading}
            />

            <Input
              label="Confirm Password"
              type="password"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              disabled={loading}
            />

            <Button type="submit" className="w-full" size="lg" loading={loading} disabled={loading}>
              Create Account
            </Button>

            <p className="text-center text-sm text-foreground-muted pt-2">
              Already have an account?{" "}
              <Link href="/auth/login" className="font-medium text-primary-500 hover:underline">
                Sign in
              </Link>
            </p>
          </form>
        </Card>

        <p className="text-xs text-foreground-muted text-center mt-6">
          By creating an account, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}
