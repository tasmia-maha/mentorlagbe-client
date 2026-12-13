
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  BookOpen,
  Clock,
  CheckCircle,
  XCircle,
  Plus,
  ArrowLeft,
} from "lucide-react";

import { authClient } from "@/lib/auth";

type Tuition = {
  _id: string;
  title: string;
  subject: string;
  classLevel: string;
  mode: "Online" | "Offline";
  location?: string;
  monthlyFee: number;
  daysPerWeek: number;
  approvalStatus: "pending" | "approved" | "rejected";
  isActive: boolean;
  createdAt: string;
};

export default function MyTuitionsPage() {
  const router = useRouter();
  const session = authClient.useSession();

  const [tuitions, setTuitions] = useState<Tuition[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (session.isPending) return;

    if (!session.data) {
      router.replace("/sign-in");
      return;
    }

    if (session.data.user.role !== "tutor") {
      router.replace("/dashboard/student");
      return;
    }

    const fetchTuitions = async () => {
      try {
        setError("");

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/tuitions/my`,
          {
            method: "GET",
            credentials: "include",
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Failed to load your tuitions."
          );
        }

        setTuitions(data.tuitions || []);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTuitions();
  }, [session.isPending, session.data, router]);

  const getStatus = (status: Tuition["approvalStatus"]) => {
    switch (status) {
      case "approved":
        return {
          label: "Approved",
          className: "bg-green-100 text-green-700",
          icon: <CheckCircle size={15} />,
        };

      case "rejected":
        return {
          label: "Rejected",
          className: "bg-red-100 text-red-700",
          icon: <XCircle size={15} />,
        };

      default:
        return {
          label: "Pending Approval",
          className: "bg-yellow-100 text-yellow-700",
          icon: <Clock size={15} />,
        };
    }
  };

  const pendingCount = tuitions.filter(
    (t) => t.approvalStatus === "pending"
  ).length;

  const approvedCount = tuitions.filter(
    (t) => t.approvalStatus === "approved"
  ).length;

  const statistics = [
    {
      label: "Total Tuitions",
      count: tuitions.length,
      icon: BookOpen,
      color: "text-blue-600",
    },
    {
      label: "Pending",
      count: pendingCount,
      icon: Clock,
      color: "text-yellow-500",
    },
    {
      label: "Approved",
      count: approvedCount,
      icon: CheckCircle,
      color: "text-green-600",
    },
  ];

  if (session.isPending || loading) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  if (!session.data || session.data.user.role !== "tutor") {
    return null;
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      <div className="mx-auto w-full max-w-6xl">

        {/* Header */}
        <div className="mb-6 flex min-w-0 flex-col justify-between gap-4 sm:mb-8 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <p className="mb-2 text-xs font-semibold tracking-wide text-blue-600 sm:text-sm">
              TUTOR DASHBOARD
            </p>

            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              My Tuitions
            </h1>

            <p className="mt-2 text-sm leading-6 text-slate-500 sm:text-base">
              Manage and track all your posted tuition listings.
            </p>
          </div>

          <Link
            href="/dashboard/tutor/post-tuition"
            className="btn min-h-11 w-full shrink-0 border-0 bg-blue-600 text-white hover:bg-blue-700 sm:w-auto"
          >
            <Plus size={18} />
            Post New Tuition
          </Link>
        </div>

        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="mb-6 flex min-h-10 items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-blue-700"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        {/* Summary Statistics */}
        <div className="mb-6 grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:mb-8 sm:gap-4 lg:grid-cols-3">
          {statistics.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
              >
                <div className="flex items-center gap-3">
                  <Icon className={item.color} size={24} />

                  <div className="min-w-0">
                    <p className="text-sm text-slate-500">
                      {item.label}
                    </p>

                    <h2 className="text-2xl font-bold text-slate-900">
                      {item.count}
                    </h2>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Error */}
        {error && (
          <div className="alert alert-error mb-6 min-w-0 text-sm">
            <span className="wrap-break-word">{error}</span>
          </div>
        )}

        {/* Tuition List */}
        {tuitions.length === 0 && !error ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-5 py-12 text-center shadow-sm sm:px-6 sm:py-16">
            <BookOpen
              size={42}
              className="mx-auto mb-4 text-slate-300 sm:h-12 sm:w-12"
            />

            <h2 className="text-lg font-bold text-slate-800 sm:text-xl">
              No Tuitions Found
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              You have not posted any tuition yet.
            </p>

            <Link
              href="/dashboard/tutor/post-tuition"
              className="btn mt-6 min-h-11 border-0 bg-blue-600 text-white hover:bg-blue-700"
            >
              <Plus size={18} />
              Post Your First Tuition
            </Link>
          </div>
        ) : (
          <div className="space-y-4 sm:space-y-5">
            {tuitions.map((tuition) => {
              const status = getStatus(tuition.approvalStatus);

              return (
                <div
                  key={tuition._id}
                  className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md sm:p-6"
                >
                  {/* Title and Status */}
                  <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <h2 className="wrap-break-word text-lg font-bold text-slate-900 sm:text-xl">
                        {tuition.title}
                      </h2>

                      <p className="mt-2 text-sm text-slate-500">
                        {tuition.subject} • {tuition.classLevel}
                      </p>
                    </div>

                    <span
                      className={`flex w-fit shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold ${status.className}`}
                    >
                      {status.icon}
                      {status.label}
                    </span>
                  </div>

                  {/* Tuition Details */}
                  <div className="mt-5 grid grid-cols-2 gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400 sm:text-sm">
                        Mode
                      </p>
                      <p className="mt-1 wrap-break-word font-semibold text-slate-700">
                        {tuition.mode}
                      </p>
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs text-slate-400 sm:text-sm">
                        Monthly Fee
                      </p>
                      <p className="mt-1 font-semibold text-slate-700">
                        ৳{tuition.monthlyFee}
                      </p>
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs text-slate-400 sm:text-sm">
                        Days / Week
                      </p>
                      <p className="mt-1 font-semibold text-slate-700">
                        {tuition.daysPerWeek} days
                      </p>
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs text-slate-400 sm:text-sm">
                        Location
                      </p>
                      <p className="mt-1 wrap-break-word font-semibold text-slate-700">
                        {tuition.location || "Not specified"}
                      </p>
                    </div>
                  </div>

                  {/* Posted Date */}
                  <p className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-400">
                    Posted:{" "}
                    {new Date(tuition.createdAt).toLocaleDateString()}
                  </p>

                  {/* Approval Messages */}
                  {tuition.approvalStatus === "pending" && (
                    <div className="mt-4 rounded-lg bg-yellow-50 p-3 text-sm leading-6 text-yellow-800">
                      Your tuition is waiting for admin approval.
                    </div>
                  )}

                  {tuition.approvalStatus === "approved" && (
                    <div className="mt-4 rounded-lg bg-green-50 p-3 text-sm leading-6 text-green-800">
                      Your tuition has been approved and can be visible to students.
                    </div>
                  )}

                  {tuition.approvalStatus === "rejected" && (
                    <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm leading-6 text-red-800">
                      Your tuition was rejected by the admin.
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
