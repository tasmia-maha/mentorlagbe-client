
"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth";
import { useRouter } from "next/navigation";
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
      <div className="flex min-h-screen items-center justify-center px-4">
        <p className="text-center text-slate-600">
          Please sign in to access your dashboard.
        </p>
      </div>
    );
  }

  const dashboardCards = [
    {
      title: "Find Tutors",
      description: "Explore available tuition opportunities.",
      href: "/tuitions",
      icon: Search,
    },
    {
      title: "My Applications",
      description: "Track your tuition application status.",
      href: "/dashboard/student/my-applications",
      icon: BookOpen,
    },
    {
      title: "My Profile",
      description: "View and manage your account.",
      href: "/dashboard/profile",
      icon: UserRound,
    },
    {
      title: "Pricing & Upgrade",
      description: "Explore Pro membership and unlock more benefits.",
      href: "/pricing",
      icon: Crown,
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

      {/* Dashboard Content */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
        {/* Welcome Banner */}
        <div className="rounded-2xl bg-blue-950 p-5 text-white sm:p-8">
          <p className="text-sm font-medium text-blue-200">
            Student Dashboard
          </p>

          <h1 className="mt-3 wrap-break-word text-2xl font-extrabold sm:text-3xl">
            Welcome, {session.user.name}!
          </h1>

          <p className="mt-3 text-sm leading-6 text-blue-100 sm:text-base">
            Find the right tutor and continue your learning journey.
          </p>
        </div>

        {/* Dashboard Cards */}
        <div className="mt-6 grid grid-cols-1 gap-4 min-[500px]:grid-cols-2 sm:mt-8 sm:gap-6 lg:grid-cols-3">
          {dashboardCards.map((card) => {
            const Icon = card.icon;

            return (
              <Link
                key={card.title}
                href={card.href}
                className="group flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg sm:p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 transition group-hover:bg-blue-100">
                  <Icon className="text-blue-900" size={27} />
                </div>

                <h2 className="mt-4 wrap-break-word text-lg font-bold text-slate-900 sm:text-xl">
                  {card.title}
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {card.description}
                </p>

                <span className="mt-4 text-sm font-semibold text-blue-700">
                  Explore →
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
