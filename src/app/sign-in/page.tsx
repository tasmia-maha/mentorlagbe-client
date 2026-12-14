
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth";
import {
  ArrowLeft,
  GraduationCap,
  Mail,
  LockKeyhole,
  BookOpen,
  ShieldCheck,
  Eye,
  EyeOff,
} from "lucide-react";

export default function SignInPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const { data, error: authError } =
        await authClient.signIn.email({
          email,
          password,
        });

      if (authError) {
        setError(authError.message || "Invalid email or password.");
        return;
      }

      const role = data?.user?.role;

      if (role === "student") {
        router.push("/dashboard/student");
      } else if (role === "tutor") {
        router.push("/dashboard/tutor");
      } else if (role === "admin") {
        router.push("/dashboard/admin");
      } else {
        setError("User role could not be identified.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col bg-slate-50 lg:flex-row">
      {/* Left Panel */}
      <section className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-blue-950 p-12 text-white lg:flex">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-blue-400/20 blur-3xl" />

        <Link href="/" className="relative flex items-center gap-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-950">
            <GraduationCap size={27} />
          </div>
          <span className="text-2xl font-extrabold">
            Mentor<span className="text-sky-400">Lagbe</span>
          </span>
        </Link>

        <div className="relative max-w-lg">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10">
            <BookOpen size={34} className="text-sky-300" />
          </div>

          <h1 className="text-4xl leading-tight font-extrabold xl:text-5xl">
            Welcome back to your learning journey.
          </h1>

          <p className="mt-6 text-lg leading-8 text-blue-100">
            Sign in to access your dashboard, manage your activities,
            and continue making progress.
          </p>

          <div className="mt-10 flex items-center gap-3">
            <ShieldCheck size={21} className="text-sky-300" />
            <span className="text-sm text-blue-100">
              Your learning journey, all in one place.
            </span>
          </div>
        </div>

        <p className="relative text-sm text-blue-200">
          © 2026 MentorLagbe. All rights reserved.
        </p>
      </section>

      {/* Sign In Form */}
      <section className="flex min-h-screen w-full items-center justify-center px-4 py-8 sm:px-6 sm:py-12 lg:w-1/2 lg:px-8">
        <div className="w-full max-w-md">
          <Link
            href="/"
            className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-900"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>

          <div className="mb-9">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-900 lg:hidden">
              <GraduationCap size={27} />
            </div>

            <h2 className="text-2xl font-extrabold text-blue-950 sm:text-3xl">
              Welcome Back!
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Enter your account details to sign in to MentorLagbe.
            </p>
          </div>

          <form className="space-y-5 sm:space-y-6" onSubmit={handleSignIn}>
            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute top-1/2 left-4 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pr-4 pl-12 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-sm font-semibold text-slate-700">
                  Password
                </label>

                <span className="text-xs font-semibold text-slate-400">
                  Forgot Password?
                </span>
              </div>

              <div className="relative">
                <LockKeyhole
                  size={19}
                  className="absolute top-1/2 left-4 -translate-y-1/2 text-slate-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pr-12 pl-12 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute top-1/2 right-4 -translate-y-1/2 text-slate-400 transition hover:text-blue-900 focus:outline-none"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            {/* Sign In Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-blue-900 py-3.5 font-semibold text-white shadow-lg shadow-blue-900/15 transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          {/* Sign Up Link */}
          <div className="my-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs text-slate-400">
              NEW TO MENTORLAGBE?
            </span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          <Link
            href="/sign-up"
            className="block w-full rounded-xl border border-slate-200 bg-white py-3.5 text-center text-sm font-semibold text-blue-900 transition hover:border-blue-300 hover:bg-blue-50"
          >
            Create a New Account
          </Link>

          <p className="mt-10 text-center text-xs text-slate-400">
            © 2026 MentorLagbe. All rights reserved.
          </p>
        </div>
      </section>
    </main>
  );
}
