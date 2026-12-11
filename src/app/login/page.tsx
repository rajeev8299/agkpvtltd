"use client";

import * as React from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { AlertCircle, Loader2, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/admin";
  const urlError = searchParams.get("error");

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(
    urlError === "admin_required"
      ? "Administrator privileges are required to access the Admin Dashboard."
      : null
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (res?.error) {
      setError("Invalid email or password. Please verify your credentials.");
      return;
    }

    router.push(callbackUrl);
    router.refresh();
  };

  return (
    <div className="mx-auto max-w-md rounded-lg border border-line bg-white p-5 sm:p-8 shadow-sm">
      <div className="mb-6 text-center">
        <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-cream-200 text-black">
          <LockKeyhole className="h-5 w-5" />
        </div>
        <h1 className="font-serif text-3xl font-bold text-black">Portal Sign In</h1>
        <p className="mt-1.5 text-sm text-ink-500">
          Access the AGK Client Portal or Admin Management Suite.
        </p>
      </div>

      {error && (
        <div className="mb-5 flex items-start gap-2 rounded-lg border border-black bg-cream-200 p-3 text-xs text-black">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-700">
            Email Address
          </label>
          <Input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@agk-prestige.com"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-700">
            Password
          </label>
          <Input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••••••"
          />
        </div>

        <Button type="submit" variant="navy" size="lg" disabled={loading} className="w-full">
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Signing In...
            </>
          ) : (
            "Sign In"
          )}
        </Button>
      </form>

      <div className="mt-6 border-t border-line pt-5 text-center text-xs text-ink-500">
        New client or investor?{" "}
        <Link href="/register" className="font-semibold text-gold-600 hover:underline">
          Create a Client Account
        </Link>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <section className="bg-cream-100 py-16 sm:py-24">
      <div className="agk-container">
        <Suspense
          fallback={
            <div className="mx-auto max-w-md rounded-lg border border-line bg-white p-8 shadow-sm text-center">
              <h1 className="font-serif text-3xl font-bold text-black">Portal Sign In</h1>
              <p className="mt-2 text-sm text-ink-500">Loading authentication form...</p>
            </div>
          }
        >
          <LoginForm />
        </Suspense>
      </div>
    </section>
  );
}
