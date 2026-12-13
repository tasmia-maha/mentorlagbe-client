
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth";
import {
  GraduationCap,
  Users,
  UserRound,
  BookOpen,
  ClipboardList,
  CreditCard,
  LogOut,
  ShieldCheck,
  Clock,
} from "lucide-react";

type DashboardStats = {
  totalUsers: number;
  totalStudents: number;
  totalTutors: number;
  totalTuitions: number;
  pendingTuitions: number;
  approvedTuitions: number;
  totalApplications: number;
  totalPayments: number;
};

export default function AdminDashboard() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loadingStats, setLoadingStats] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isPending) return;

    if (!session) {
      router.replace("/sign-in");
      return;
    }

    if (session.user.role !== "admin") {
      if (session.user.role === "tutor") {
        router.replace("/dashboard/tutor");
      } else {
        router.replace("/dashboard/student");
      }
      return;
    }

    const fetchStats = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/users/admin/stats`,
          {
            method: "GET",
            credentials: "include",
          }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Failed to load dashboard statistics."
          );
        }

        setStats(result.stats);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );
      } finally {
        setLoadingStats(false);
      }
    };

    fetchStats();
  }, [isPending, session, router]);

  const handleLogout = async () => {
    await authClient.signOut();
    router.push("/sign-in");
  };

  if (isPending || !session || session.user.role !== "admin") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <span className="loading loading-spinner loading-lg text-blue-900" />
      </div>
    );
  }

  const dashboardCards = [
    {
      title: "Total Users",
      value: stats?.totalUsers,
      icon: Users,
      color: "bg-blue-100 text-blue-900",
    },
    {
      title: "Students",
      value: stats?.totalStudents,
      icon: UserRound,
      color: "bg-green-100 text-green-700",
    },
    {
      title: "Tutors",
      value: stats?.totalTutors,
      icon: GraduationCap,
      color: "bg-purple-100 text-purple-700",
    },
    {
      title: "Total Tuitions",
      value: stats?.totalTuitions,
      icon: BookOpen,
      color: "bg-orange-100 text-orange-700",
    },
    {
      title: "Pending Tuitions",
      value: stats?.pendingTuitions,
      icon: Clock,
      color: "bg-yellow-100 text-yellow-700",
    },
    {
      title: "Approved Tuitions",
      value: stats?.approvedTuitions,
      icon: ShieldCheck,
      color: "bg-teal-100 text-teal-700",
    },
    {
      title: "Applications",
      value: stats?.totalApplications,
      icon: ClipboardList,
      color: "bg-pink-100 text-pink-700",
    },
    {
      title: "Payments",
      value: stats?.totalPayments,
      icon: CreditCard,
      color: "bg-indigo-100 text-indigo-700",
    },
  ];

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

      <section className="mx-auto max-w-7xl px-6 py-12">
        {/* Welcome */}
        <div className="rounded-2xl bg-blue-950 p-8 text-white">
          <p className="text-sm text-blue-200">Admin Dashboard</p>

          <h1 className="mt-3 text-3xl font-extrabold">
            Welcome, {session.user.name}!
          </h1>

          <p className="mt-3 text-blue-100">
            Manage users, monitor tuition activities, and oversee
            the MentorLagbe platform.
          </p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm">
            <ShieldCheck size={17} className="text-sky-300" />
            Administrator
          </div>
        </div>

        {/* Statistics */}
        <div className="mt-10">
          <h2 className="mb-5 text-2xl font-bold text-blue-950">
            Platform Overview
          </h2>

          {loadingStats ? (
            <div className="flex justify-center rounded-2xl bg-white p-12">
              <span className="loading loading-spinner loading-lg text-blue-900" />
            </div>
          ) : error ? (
            <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
              {error}
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {dashboardCards.map((card) => {
                const Icon = card.icon;

                return (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl ${card.color}`}
                      >
                        <Icon size={25} />
                      </div>
                    </div>

                    <p className="mt-5 text-sm font-medium text-slate-500">
                      {card.title}
                    </p>

                    <h3 className="mt-1 text-3xl font-extrabold text-blue-950">
                      {card.value ?? 0}
                    </h3>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Management Links */}
        <div className="mt-12">
          <h2 className="mb-5 text-2xl font-bold text-blue-950">
            Management
          </h2>

          <div className="grid gap-5 md:grid-cols-3">
            <Link
              href="/dashboard/admin/users"
              className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <Users size={30} className="text-blue-900" />
              <h3 className="mt-4 text-lg font-bold text-slate-900">
                Manage Users
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                View and manage registered users.
              </p>
            </Link>

            <Link
              href="/dashboard/admin/tuitions"
              className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <BookOpen size={30} className="text-blue-900" />
              <h3 className="mt-4 text-lg font-bold text-slate-900">
                Manage Tuitions
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Review and approve tuition posts.
              </p>
            </Link>

            <Link
              href="/dashboard/admin/transactions"
              className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <CreditCard size={30} className="text-blue-900" />
              <h3 className="mt-4 text-lg font-bold text-slate-900">
                Transactions
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Monitor payment transactions.
              </p>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
