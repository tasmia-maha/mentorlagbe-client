
"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth";
import Link from "next/link";
import {
  ArrowLeft,
  GraduationCap,
  UserRound,
  Mail,
  LockKeyhole,
  Phone,
  BookOpen,
  ShieldCheck,
  Eye,
  EyeOff,
} from "lucide-react";

export default function SignUpPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<"student" | "tutor">("student");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const { error: authError } = await authClient.signUp.email({
        name,
        email,
        password,
        role,
        phone,
      });

      if (authError) {
        setError(authError.message || "Registration failed.");
        return;
      }

      setSuccess("Account created successfully! You can now sign in.");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 lg:flex-row">
      {/* Left Information Panel */}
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
            Every great journey begins with a single step.
          </h1>

          <p className="mt-6 text-lg leading-8 text-blue-100">
            Join MentorLagbe and connect with the right people to make
            learning and teaching easier.
          </p>

          <div className="mt-10 space-y-4">
            {[
              "Discover learning opportunities",
              "Connect with qualified tutors",
              "Build your academic future",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <ShieldCheck size={20} className="text-sky-300" />
                <span className="text-sm text-blue-100">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="relative text-sm text-blue-200">
          © 2026 MentorLagbe. All rights reserved.
        </p>
      </section>

      {/* Sign Up Form */}
      <section className="flex min-h-screen w-full items-center justify-center px-4 py-8 sm:px-6 sm:py-12 lg:w-1/2 lg:px-8">
        <div className="w-full max-w-md">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-900"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>

          <div className="mb-8">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-900 lg:hidden">
              <GraduationCap size={27} />
            </div>

            <h2 className="text-2xl font-extrabold text-blue-950 sm:text-3xl">
              Create an Account
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Join MentorLagbe and get started with your learning journey.
            </p>
          </div>

          <form className="space-y-4 sm:space-y-5" onSubmit={handleSignUp}>
            {/* Full Name */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Full Name
              </label>

              <div className="relative">
                <UserRound
                  className="absolute top-1/2 left-4 -translate-y-1/2 text-slate-400"
                  size={19}
                />

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full min-w-0 rounded-xl border border-slate-200 bg-white py-3.5 pr-4 pl-12 text-sm text-slate-600 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  className="absolute top-1/2 left-4 -translate-y-1/2 text-slate-400"
                  size={19}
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

            {/* Phone Number */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Phone Number
              </label>

              <div className="relative">
                <Phone
                  className="absolute top-1/2 left-4 -translate-y-1/2 text-slate-400"
                  size={19}
                />

                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter your phone number"
                  className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pr-4 pl-12 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  required
                />
              </div>
            </div>

            {/* Role */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                I want to join as
              </label>

              <select
                value={role}
                onChange={(e) =>
                  setRole(e.target.value as "student" | "tutor")
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-600 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                required
              >
                <option value="student">Student</option>
                <option value="tutor">Tutor</option>
              </select>
            </div>

            {/* Password with Show/Hide */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Password
              </label>

              <div className="relative">
                <LockKeyhole
                  className="absolute top-1/2 left-4 -translate-y-1/2 text-slate-400"
                  size={19}
                />

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  minLength={8}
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

              <p className="mt-2 text-xs text-slate-400">
                Use at least 8 characters.
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            {/* Success Message */}
            {success && (
              <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                {success}
              </p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-blue-900 py-3.5 font-semibold text-white shadow-lg transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          {/* Sign In Link */}
          <p className="mt-7 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <Link
              href="/sign-in"
              className="font-bold text-blue-900 hover:text-sky-600"
            >
              Sign In
            </Link>
          </p>

          <p className="mt-8 text-center text-xs leading-5 text-slate-400">
            By creating an account, you agree to our Terms of Service
            and Privacy Policy.
          </p>
        </div>
      </section>
    </div>
  );
}
