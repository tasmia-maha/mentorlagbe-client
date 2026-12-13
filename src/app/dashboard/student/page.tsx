
"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth";
import {useRouter} from "next/navigation";
import {
  GraduationCap,
  BookOpen,
  Search,
  LogOut,
  UserRound,
  Crown,
} from "lucide-react";

export default function StudentDashboard() {
const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const handleLogout = async () => {
    await authClient.signOut();
    router.push("/sign-in");
  };

  if (isPending) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <span className="loading loading-spinner loading-lg text-blue-900" />
      </div>
    );
  }

  if (!session) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Please sign in to access your dashboard.</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <nav className="border-b border-slate-200 bg-white px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-xl font-extrabold text-blue-950">
            <GraduationCap size={28} />
            Mentor<span className="text-sky-500">Lagbe</span>
          </Link>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </nav>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="rounded-2xl bg-blue-950 p-8 text-white">
          <p className="text-sm text-blue-200">Student Dashboard</p>

          <h1 className="mt-3 text-3xl font-extrabold">
            Welcome, {session.user.name}!
          </h1>

          <p className="mt-3 text-blue-100">
            Find the right tutor and continue your learning journey.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <Link
            href="/tuitions"
            className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <Search className="text-blue-900" size={30} />
            <h2 className="mt-4 text-xl font-bold text-slate-900">
              Find Tutors
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Explore available tuition opportunities.
            </p>
          </Link>

          <Link href="/dashboard/student/my-applications">
            <div className="cursor-pointer rounded-2xl border border-slate-200 bg-white p-6 hover:-translate-y-1 hover:shadow-lg">
              <BookOpen className="text-blue-900" size={30} />
              <h2 className="mt-4 text-xl font-bold text-slate-900">
                My Applications
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Track your tuition application status.
              </p>
            </div>
          </Link>

          <Link
            href="/dashboard/profile"
            className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <UserRound size={30} className="text-blue-900" />

            <h2 className="mt-4 text-xl font-bold text-slate-900">
              My Profile
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              View and manage your account.
            </p>
          </Link>

          <Link
            href="/pricing"
            className="block rounded-2xl border border-slate-200 bg-white p-8 transition hover:-translate-y-1 hover:shadow-lg">
            <Crown className="mb-6 h-8 w-8 text-blue-800" />

            <h2 className="mb-3 text-2xl font-bold text-slate-900">
              Pricing & Upgrade
            </h2>

            <p className="text-slate-500">
              Explore Pro membership and unlock more benefits.
            </p>
          </Link>

        </div>
      </section>
    </main>
  );
}
