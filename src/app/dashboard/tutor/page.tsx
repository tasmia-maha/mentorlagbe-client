
"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth";
import {
  GraduationCap,
  BookOpen,
  Users,
  PlusCircle,
  UserRound,
  LogOut,
  Crown,
} from "lucide-react";

export default function TutorDashboard() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (!isPending && !session) {
      router.replace("/sign-in");
    } else if (!isPending && session?.user.role !== "tutor") {
      router.replace("/dashboard/student");
    }
  }, [isPending, session, router]);

  const handleLogout = async () => {
    await authClient.signOut();
    router.push("/sign-in");
  };

  if (isPending || !session || session.user.role !== "tutor") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <span className="loading loading-spinner loading-lg text-blue-900" />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="border-b border-slate-200 bg-white px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-xl font-extrabold text-blue-950"
          >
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

      {/* Dashboard Content */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="rounded-2xl bg-blue-950 p-8 text-white">
          <p className="text-sm text-blue-200">Tutor Dashboard</p>

          <h1 className="mt-3 text-3xl font-extrabold">
            Welcome, {session.user.name}!
          </h1>

          <p className="mt-3 text-blue-100">
            Manage your tuition posts and connect with students.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm">
            <Crown size={17} className="text-yellow-300" />
            {session.user.plan || "free"} Plan
          </div>
        </div>

        {/* Dashboard Cards */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            href="/dashboard/tutor/post-tuition"
            className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <PlusCircle size={30} className="text-blue-900" />

            <h2 className="mt-4 text-xl font-bold text-slate-900">
              Post New Tuition
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Create a new tuition post and find students.
            </p>
          </Link>

          <Link
            href="/dashboard/tutor/my-tuitions"
            className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <BookOpen size={30} className="text-blue-900" />

            <h2 className="mt-4 text-xl font-bold text-slate-900">
              My Tuitions
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              View and manage your tuition posts.
            </p>
          </Link>

          <Link
            href="/dashboard/tutor/applicants"
            className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <Users size={30} className="text-blue-900" />

            <h2 className="mt-4 text-xl font-bold text-slate-900">
              Applicants
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Review student applications.
            </p>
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
              Explore Pro membership and post unlimited tuition opportunities.
            </p>
          </Link>
        </div>
      </section>
    </main>
  );
}
