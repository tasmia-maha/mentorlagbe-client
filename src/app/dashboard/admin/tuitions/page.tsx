
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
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

  const fetchTuitions = async () => {
    try {
      setError("");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/tuitions/admin/pending`,
        {
          method: "GET",
          credentials: "include",
        }
      );

      const data: TuitionResponse = await response.json();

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
  };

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

    const loadTuitions = async () => {
      await fetchTuitions();
    };

    loadTuitions();
  }, [session, isPending, router]);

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
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8">
          <Link
            href="/dashboard/admin"
            className="mb-5 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600"
          >
            <ArrowLeft size={16} />
            Back 
          </Link>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">
                Manage Tuitions
              </h1>
              <p className="mt-2 text-slate-500">
                Review and manage tutor tuition requests.
              </p>
            </div>

            <button
              onClick={fetchTuitions}
              disabled={loading}
              className="btn btn-primary gap-2"
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>
        </div>

        {/* Pending Count */}
        <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <div className="flex items-center gap-3">
            <BookOpen className="text-amber-600" size={25} />
            <div>
              <p className="text-sm text-amber-700">
                Pending Approval Requests
              </p>
              <h2 className="text-3xl font-bold text-amber-900">
                {tuitions.length}
              </h2>
            </div>
          </div>
        </div>

        {/* Feedback */}
        {error && (
          <div className="alert alert-error mb-5">
            <XCircle size={20} />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="alert alert-success mb-5">
            <CheckCircle size={20} />
            <span>{success}</span>
          </div>
        )}

        {/* Tuition List */}
        {loading ? (
          <div className="flex justify-center py-20">
            <span className="loading loading-spinner loading-lg text-primary" />
          </div>
        ) : tuitions.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-5 py-16 text-center">
            <CheckCircle
              className="mx-auto mb-4 text-green-500"
              size={45}
            />
            <h2 className="text-xl font-bold text-slate-800">
              All caught up!
            </h2>
            <p className="mt-2 text-slate-500">
              There are no pending tuition requests right now.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            {tuitions.map((tuition) => (
              <article
                key={tuition._id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                {tuition.bannerImage && (
                  <Image
                    src={tuition.bannerImage}
                    alt={tuition.title}
                    className="h-48 w-full object-cover"
                  />
                )}

                <div className="p-5">

                  <div className="mb-3 flex items-start justify-between gap-3">
                    <div>
                      <h2 className="text-xl font-bold text-slate-900">
                        {tuition.title}
                      </h2>
                      <p className="mt-1 text-sm text-slate-500">
                        {tuition.subject} · {tuition.classLevel}
                      </p>
                    </div>

                    <span className="badge badge-warning">
                      Pending
                    </span>
                  </div>

                  <div className="mb-4 grid grid-cols-2 gap-3 text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                      <GraduationCap size={17} />
                      {tuition.mode}
                    </div>

                    <div className="flex items-center gap-2">
                      <IndianRupee size={17} />
                      ৳{tuition.monthlyFee}/month
                    </div>

                    <div className="flex items-center gap-2">
                      <CalendarDays size={17} />
                      {tuition.daysPerWeek} days/week
                    </div>

                    <div className="flex items-center gap-2">
                      <MapPin size={17} />
                      {tuition.location || "Not specified"}
                    </div>
                  </div>

                  <div className="mb-4 rounded-xl bg-slate-50 p-4">
                    <p className="text-sm font-semibold text-slate-800">
                      Tutor Information
                    </p>
                    <p className="mt-2 text-sm text-slate-600">
                      {tuition.tutorName}
                    </p>
                    <p className="text-sm text-slate-500">
                      {tuition.tutorEmail}
                    </p>
                  </div>

                  <div className="mb-5">
                    <p className="mb-1 text-sm font-semibold text-slate-800">
                      Description
                    </p>
                    <p className="whitespace-pre-line text-sm leading-6 text-slate-600">
                      {tuition.description}
                    </p>
                  </div>

                  <p className="mb-5 text-xs text-slate-400">
                    Posted:{" "}
                    {tuition.createdAt
                      ? new Date(tuition.createdAt).toLocaleDateString()
                      : "N/A"}
                  </p>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <button
                      onClick={() =>
                        handleApproval(tuition._id, "approved")
                      }
                      disabled={updatingId !== null}
                      className="btn btn-success flex-1 text-white"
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
                      className="btn btn-error flex-1 text-white"
                    >
                      <XCircle size={17} />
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
