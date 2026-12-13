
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

  if (session.isPending || loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  if (!session.data || session.data.user.role !== "tutor") {
    return null;
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-semibold text-blue-600">
              TUTOR DASHBOARD
            </p>

            <h1 className="text-3xl font-bold text-slate-900">
              My Tuitions
            </h1>

            <p className="mt-2 text-slate-500">
              Manage and track all your posted tuition listings.
            </p>
          </div>
          <Link
            href="/dashboard/tutor/post-tuition"
            className="btn border-0 bg-blue-600 text-white hover:bg-blue-700"
          >
            <Plus size={18} />
            Post New Tuition
          </Link>
        </div>
        {/* Back to Dashboard */}
          <button
          onClick={() => router.back()}
          className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-700"
        >
          <ArrowLeft size={18} />
          Back
        </button>
        {/* Summary */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <BookOpen className="text-blue-600" size={24} />
              <div>
                <p className="text-sm text-slate-500">Total Tuitions</p>
                <h2 className="text-2xl font-bold text-slate-900">
                  {tuitions.length}
                </h2>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <Clock className="text-yellow-500" size={24} />
              <div>
                <p className="text-sm text-slate-500">Pending</p>
                <h2 className="text-2xl font-bold text-slate-900">
                  {tuitions.filter(
                    (t) => t.approvalStatus === "pending"
                  ).length}
                </h2>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <CheckCircle className="text-green-600" size={24} />
              <div>
                <p className="text-sm text-slate-500">Approved</p>
                <h2 className="text-2xl font-bold text-slate-900">
                  {tuitions.filter(
                    (t) => t.approvalStatus === "approved"
                  ).length}
                </h2>
              </div>
            </div>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="alert alert-error mb-6">
            <span>{error}</span>
          </div>
        )}

        {/* Tuition List */}
        {tuitions.length === 0 && !error ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
            <BookOpen
              size={45}
              className="mx-auto mb-4 text-slate-300"
            />

            <h2 className="text-xl font-bold text-slate-800">
              No Tuitions Found
            </h2>

            <p className="mt-2 text-slate-500">
              You have not posted any tuition yet.
            </p>

            <Link
              href="/dashboard/tutor/post-tuition"
              className="btn mt-6 border-0 bg-blue-600 text-white hover:bg-blue-700"
            >
              <Plus size={18} />
              Post Your First Tuition
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            {tuitions.map((tuition) => {
              const status = getStatus(tuition.approvalStatus);

              return (
                <div
                  key={tuition._id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row">
                    <div className="flex-1">
                      <div className="mb-3 flex flex-wrap items-center gap-3">
                        <h2 className="text-xl font-bold text-slate-900">
                          {tuition.title}
                        </h2>

                        <span
                          className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${status.className}`}
                        >
                          {status.icon}
                          {status.label}
                        </span>
                      </div>

                      <p className="mb-4 text-sm text-slate-500">
                        {tuition.subject} • {tuition.classLevel}
                      </p>

                      <div className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
                        <div>
                          <p className="text-slate-400">Mode</p>
                          <p className="mt-1 font-semibold text-slate-700">
                            {tuition.mode}
                          </p>
                        </div>

                        <div>
                          <p className="text-slate-400">Monthly Fee</p>
                          <p className="mt-1 font-semibold text-slate-700">
                            ৳{tuition.monthlyFee}
                          </p>
                        </div>

                        <div>
                          <p className="text-slate-400">Days / Week</p>
                          <p className="mt-1 font-semibold text-slate-700">
                            {tuition.daysPerWeek} days
                          </p>
                        </div>

                        <div>
                          <p className="text-slate-400">Location</p>
                          <p className="mt-1 font-semibold text-slate-700">
                            {tuition.location || "Not specified"}
                          </p>
                        </div>
                      </div>

                      <p className="mt-4 text-xs text-slate-400">
                        Posted:{" "}
                        {new Date(tuition.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  {tuition.approvalStatus === "pending" && (
                    <div className="mt-5 rounded-lg bg-yellow-50 p-3 text-sm text-yellow-800">
                      Your tuition is waiting for admin approval.
                    </div>
                  )}

                  {tuition.approvalStatus === "approved" && (
                    <div className="mt-5 rounded-lg bg-green-50 p-3 text-sm text-green-800">
                      Your tuition has been approved and can be visible to students.
                    </div>
                  )}

                  {tuition.approvalStatus === "rejected" && (
                    <div className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-800">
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
