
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
          err instanceof Error ? err.message : "Something went wrong."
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

  const managementLinks = [
    {
      title: "Manage Users",
      description: "View and manage registered users.",
      href: "/dashboard/admin/users",
      icon: Users,
    },
    {
      title: "Manage Tuitions",
      description: "Review and approve tuition posts.",
      href: "/dashboard/admin/tuitions",
      icon: BookOpen,
    },
    {
      title: "Transactions",
      description: "Monitor payment transactions.",
      href: "/dashboard/admin/transactions",
      icon: CreditCard,
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="border-b border-slate-200 bg-white px-4 py-3 sm:px-6 sm:py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2 text-lg font-extrabold text-blue-950 sm:text-xl"
          >
            <GraduationCap className="shrink-0" size={26} />
            <span>
              Mentor<span className="text-sky-500">Lagbe</span>
            </span>
          </Link>

          <button
            onClick={handleLogout}
            className="flex shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 sm:px-4"
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </nav>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
        {/* Welcome Banner */}
        <div className="rounded-2xl bg-blue-950 p-5 text-white sm:p-8">
          <p className="text-sm font-medium text-blue-200">
            Admin Dashboard
          </p>

          <h1 className="mt-3 wrap-break-word text-2xl font-extrabold sm:text-3xl">
            Welcome, {session.user.name}!
          </h1>

          <p className="mt-3 text-sm leading-6 text-blue-100 sm:text-base">
            Manage users, monitor tuition activities, and oversee
            the MentorLagbe platform.
          </p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm">
            <ShieldCheck size={17} className="text-sky-300" />
            Administrator
          </div>
        </div>

        {/* Statistics */}
        <div className="mt-8 sm:mt-10">
          <h2 className="mb-5 text-xl font-bold text-blue-950 sm:text-2xl">
            Platform Overview
          </h2>

          {loadingStats ? (
            <div className="flex justify-center rounded-2xl bg-white p-10 sm:p-12">
              <span className="loading loading-spinner loading-lg text-blue-900" />
            </div>
          ) : error ? (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700 sm:p-5">
              {error}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 min-[500px]:grid-cols-2 sm:gap-5 lg:grid-cols-4">
              {dashboardCards.map((card) => {
                const Icon = card.icon;

                return (
                  <div
                    key={card.title}
                    className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
                  >
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl sm:h-12 sm:w-12 ${card.color}`}
                    >
                      <Icon size={24} />
                    </div>

                    <p className="mt-4 wrap-break-word text-sm font-medium text-slate-500 sm:mt-5">
                      {card.title}
                    </p>

                    <h3 className="mt-1 wrap-break-word text-2xl font-extrabold text-blue-950 sm:text-3xl">
                      {card.value ?? 0}
                    </h3>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Management Links */}
        <div className="mt-10 sm:mt-12">
          <h2 className="mb-5 text-xl font-bold text-blue-950 sm:text-2xl">
            Management
          </h2>

          <div className="grid grid-cols-1 gap-4 min-[500px]:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {managementLinks.map((link) => {
              const Icon = link.icon;

              return (
                <Link
                  key={link.title}
                  href={link.href}
                  className="group flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg sm:p-6"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 transition group-hover:bg-blue-100">
                    <Icon size={27} className="text-blue-900" />
                  </div>

                  <h3 className="mt-4 wrap-break-word text-lg font-bold text-slate-900">
                    {link.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {link.description}
                  </p>

                  <span className="mt-4 text-sm font-semibold text-blue-700">
                    Explore →
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
