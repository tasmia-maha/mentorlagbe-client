
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle,
  XCircle,
  RefreshCw,
  MapPin,
  CalendarDays,
  GraduationCap,
  IndianRupee,
} from "lucide-react";
import { authClient } from "@/lib/auth";

type Tuition = {
  _id: string;
  title: string;
  subject: string;
  classLevel: string;
  mode: "Online" | "Offline";
  location: string;
  monthlyFee: number;
  daysPerWeek: number;
  bannerImage?: string;
  description: string;
  tutorName: string;
  tutorEmail: string;
  approvalStatus: "pending" | "approved" | "rejected";
  isActive: boolean;
  createdAt: string;
};

type TuitionResponse = {
  success: boolean;
  message?: string;
  totalTuitions: number;
  tuitions: Tuition[];
};

export default function AdminTuitionsPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [tuitions, setTuitions] = useState<Tuition[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchTuitions = useCallback(async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/tuitions/admin/pending`,
        {
          method: "GET",
          credentials: "include",
        }
      );

      const data: TuitionResponse = await response.json();
  setError("");
  setSuccess("");

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to load tuitions.");
      }

      setTuitions(data.tuitions || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isPending) return;

    if (!session) {
      router.replace("/sign-in");
      return;
    }

    if (session.user.role !== "admin") {
      router.replace("/dashboard/student");
      return;
    }

    const timeoutId = window.setTimeout(() => {
      void fetchTuitions();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [session, isPending, router, fetchTuitions]);

  const handleApproval = async (
    tuitionId: string,
    approvalStatus: "approved" | "rejected"
  ) => {
    const action = approvalStatus === "approved" ? "approve" : "reject";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} this tuition?`
    );

    if (!confirmed) return;

    try {
      setUpdatingId(tuitionId);
      setError("");
      setSuccess("");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/tuitions/${tuitionId}/approval`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ approvalStatus }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to update tuition.");
      }

      setTuitions((previous) =>
        previous.filter((tuition) => tuition._id !== tuitionId)
      );

      setSuccess(data.message || `Tuition ${action}d successfully.`);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  if (isPending || !session || session.user.role !== "admin") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-10">
      <div className="mx-auto w-full max-w-7xl">

        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <Link
            href="/dashboard/admin"
            className="mb-4 inline-flex items-center gap-2 text-sm text-slate-500 transition hover:text-blue-600 sm:mb-5"
          >
            <ArrowLeft size={16} />
            Back
          </Link>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                Manage Tuitions
              </h1>
              <p className="mt-2 text-sm leading-6 text-slate-500 sm:text-base">
                Review and manage tutor tuition requests.
              </p>
            </div>

            <button
              onClick={() => {
                setLoading(true);
                void fetchTuitions();
              }}
              disabled={loading}
              className="btn btn-primary flex w-full shrink-0 items-center justify-center gap-2 sm:w-auto"
            >
              <RefreshCw
                size={16}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>
        </div>

        {/* Pending Count */}
        <div className="mb-5 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:mb-6 sm:p-5">
          <div className="flex items-center gap-3">
            <div className="shrink-0 rounded-xl bg-amber-100 p-2">
              <BookOpen className="text-amber-600" size={24} />
            </div>

            <div className="min-w-0">
              <p className="text-sm text-amber-700">
                Pending Approval Requests
              </p>
              <h2 className="mt-1 text-2xl font-bold text-amber-900 sm:text-3xl">
                {tuitions.length}
              </h2>
            </div>
          </div>
        </div>

        {/* Feedback */}
        {error && (
          <div className="alert alert-error mb-5 items-start text-sm">
            <XCircle size={20} className="mt-0.5 shrink-0" />
            <span className="min-w-0 wrap-break-word">{error}</span>
          </div>
        )}

        {success && (
          <div className="alert alert-success mb-5 items-start text-sm">
            <CheckCircle size={20} className="mt-0.5 shrink-0" />
            <span className="min-w-0 wrap-break-word">{success}</span>
          </div>
        )}

        {/* Tuition List */}
        {loading ? (
          <div className="flex justify-center py-20">
            <span className="loading loading-spinner loading-lg text-primary" />
          </div>
        ) : tuitions.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-14 text-center sm:px-5 sm:py-16">
            <CheckCircle
              className="mx-auto mb-4 text-green-500"
              size={45}
            />
            <h2 className="text-lg font-bold text-slate-800 sm:text-xl">
              All caught up!
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500 sm:text-base">
              There are no pending tuition requests right now.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
            {tuitions.map((tuition) => (
              <article
                key={tuition._id}
                className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                {/* Tuition Image */}
                {tuition.bannerImage && (
                  <div className="h-44 w-full overflow-hidden bg-slate-100 sm:h-52">
                    <img
                      src={tuition.bannerImage}
                      alt={tuition.title}
                      className="h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}

                <div className="p-4 sm:p-5">

                  {/* Title and Status */}
                  <div className="mb-4 flex min-w-0 flex-col gap-2 min-[400px]:flex-row min-[400px]:items-start min-[400px]:justify-between">
                    <div className="min-w-0">
                      <h2 className="wrap-break-word text-lg font-bold text-slate-900 sm:text-xl">
                        {tuition.title}
                      </h2>
                      <p className="mt-1 wrap-break-word text-sm text-slate-500">
                        {tuition.subject} · {tuition.classLevel}
                      </p>
                    </div>

                    <span className="badge badge-warning shrink-0">
                      Pending
                    </span>
                  </div>

                  {/* Tuition Details */}
                  <div className="mb-4 grid grid-cols-1 gap-3 text-sm text-slate-600 min-[400px]:grid-cols-2">
                    <div className="flex min-w-0 items-start gap-2">
                      <GraduationCap
                        size={17}
                        className="mt-0.5 shrink-0"
                      />
                      <span className="wrap-break-word">{tuition.mode}</span>
                    </div>

                    <div className="flex min-w-0 items-start gap-2">
                      <IndianRupee
                        size={17}
                        className="mt-0.5 shrink-0"
                      />
                      <span className="wrap-break-word">
                        ৳{tuition.monthlyFee}/month
                      </span>
                    </div>

                    <div className="flex min-w-0 items-start gap-2">
                      <CalendarDays
                        size={17}
                        className="mt-0.5 shrink-0"
                      />
                      <span className="wrap-break-word">
                        {tuition.daysPerWeek} days/week
                      </span>
                    </div>

                    <div className="flex min-w-0 items-start gap-2">
                      <MapPin
                        size={17}
                        className="mt-0.5 shrink-0"
                      />
                      <span className="wrap-break-word">
                        {tuition.location || "Not specified"}
                      </span>
                    </div>
                  </div>

                  {/* Tutor Information */}
                  <div className="mb-4 rounded-xl bg-slate-50 p-3 sm:p-4">
                    <p className="text-sm font-semibold text-slate-800">
                      Tutor Information
                    </p>

                    <p className="mt-2 wrap-break-word text-sm text-slate-600">
                      {tuition.tutorName}
                    </p>

                    <p className="break-all wrap-break-word text-sm text-slate-500">
                      {tuition.tutorEmail}
                    </p>
                  </div>

                  {/* Description */}
                  <div className="mb-5">
                    <p className="mb-1 text-sm font-semibold text-slate-800">
                      Description
                    </p>

                    <p className="whitespace-pre-line wrap-break-word text-sm leading-6 text-slate-600">
                      {tuition.description}
                    </p>
                  </div>

                  {/* Posted Date */}
                  <p className="mb-5 text-xs text-slate-400">
                    Posted:{" "}
                    {tuition.createdAt
                      ? new Date(tuition.createdAt).toLocaleDateString()
                      : "N/A"}
                  </p>

                  {/* Action Buttons */}
                  <div className="flex flex-col gap-3 min-[400px]:flex-row">
                    <button
                      onClick={() =>
                        handleApproval(tuition._id, "approved")
                      }
                      disabled={updatingId !== null}
                      className="btn btn-success min-w-0 flex-1 text-white"
                    >
                      {updatingId === tuition._id ? (
                        <span className="loading loading-spinner loading-sm" />
                      ) : (
                        <CheckCircle size={17} />
                      )}
                      Approve
                    </button>

                    <button
                      onClick={() =>
                        handleApproval(tuition._id, "rejected")
                      }
                      disabled={updatingId !== null}
                      className="btn btn-error min-w-0 flex-1 text-white"
                    >
                      {updatingId === tuition._id ? (
                        <span className="loading loading-spinner loading-sm" />
                      ) : (
                        <XCircle size={17} />
                      )}
                      Reject
                    </button>
                  </div>

                </div>
              </article>
            ))}
          </div>
        )}

      </div>
    </main>
  );
}
