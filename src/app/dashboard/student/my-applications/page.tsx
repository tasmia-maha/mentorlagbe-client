
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  BookOpen,
  Clock,
  CheckCircle,
  XCircle,
  ArrowLeft,
} from "lucide-react";

import { authClient } from "@/lib/auth";

type Application = {
  _id: string;
  tuitionId: string;
  tuitionTitle: string;
  subject: string;
  monthlyFee: number;
  tutorEmail: string;
  studentName: string;
  studentEmail: string;
  studentPhone: string;
  preferredSchedule: string;
  studentNote: string;
  status: "pending" | "accepted" | "rejected";
  appliedAt: string;
};

export default function MyApplicationsPage() {
  const router = useRouter();
  const session = authClient.useSession();

  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (session.isPending) return;

    if (!session.data) {
      router.replace("/sign-in");
      return;
    }

    if (session.data.user.role !== "student") {
      router.replace("/dashboard/tutor");
      return;
    }

    const fetchApplications = async () => {
      try {
        setError("");

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/applications/my`,
          {
            method: "GET",
            credentials: "include",
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Failed to load your applications."
          );
        }

        setApplications(data.applications || []);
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

    fetchApplications();
  }, [session.isPending, session.data, router]);

  const pendingCount = applications.filter(
    (app) => app.status === "pending"
  ).length;

  const acceptedCount = applications.filter(
    (app) => app.status === "accepted"
  ).length;

  const rejectedCount = applications.filter(
    (app) => app.status === "rejected"
  ).length;

  const getStatusStyle = (status: Application["status"]) => {
    switch (status) {
      case "accepted":
        return "bg-green-100 text-green-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  const getStatusIcon = (status: Application["status"]) => {
    switch (status) {
      case "accepted":
        return <CheckCircle size={16} />;
      case "rejected":
        return <XCircle size={16} />;
      default:
        return <Clock size={16} />;
    }
  };

  if (session.isPending || loading) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  if (!session.data || session.data.user.role !== "student") {
    return null;
  }

  const statistics = [
    {
      label: "Total Applications",
      count: applications.length,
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
      label: "Accepted",
      count: acceptedCount,
      icon: CheckCircle,
      color: "text-green-600",
    },
    {
      label: "Rejected",
      count: rejectedCount,
      icon: XCircle,
      color: "text-red-500",
    },
  ];

  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      <div className="mx-auto w-full max-w-6xl">

        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <p className="mb-2 text-xs font-semibold tracking-wide text-blue-600 sm:text-sm">
            STUDENT DASHBOARD
          </p>

          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            My Applications
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-500 sm:text-base">
            Track the status of all your tuition applications.
          </p>
        </div>

        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="mb-6 flex min-h-10 items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-blue-700"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        {/* Statistics */}
        <div className="mb-6 grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:mb-8 sm:gap-4 lg:grid-cols-4">
          {statistics.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
              >
                <Icon
                  className={`mb-3 ${item.color}`}
                  size={24}
                />

                <p className="text-sm text-slate-500">
                  {item.label}
                </p>

                <h2 className="mt-1 text-2xl font-bold text-slate-900">
                  {item.count}
                </h2>
              </div>
            );
          })}
        </div>

        {/* Error */}
        {error && (
          <div className="alert alert-error mb-5 min-w-0 text-sm">
            <span className="wrap-break-word">{error}</span>
          </div>
        )}

        {/* Applications */}
        {applications.length === 0 && !error ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-5 py-12 text-center shadow-sm sm:px-6 sm:py-16">
            <BookOpen
              size={42}
              className="mx-auto mb-4 text-slate-300 sm:h-12 sm:w-12"
            />

            <h2 className="text-lg font-bold text-slate-800 sm:text-xl">
              No Applications Yet
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              You have not applied for any tuition yet.
            </p>

            <Link
              href="/tuitions"
              className="btn mt-6 min-h-11 border-0 bg-blue-600 text-white hover:bg-blue-700"
            >
              Find Tutors
            </Link>
          </div>
        ) : (
          <div className="space-y-4 sm:space-y-5">
            {applications.map((application) => (
              <div
                key={application._id}
                className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
              >
                {/* Title and Status */}
                <div className="flex min-w-0 flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div className="min-w-0">
                    <h2 className="wrap-break-word text-lg font-bold text-slate-900 sm:text-xl">
                      {application.tuitionTitle}
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      {application.subject}
                    </p>
                  </div>

                  <span
                    className={`flex w-fit shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${getStatusStyle(
                      application.status
                    )}`}
                  >
                    {getStatusIcon(application.status)}
                    {application.status}
                  </span>
                </div>

                {/* Details */}
                <div className="mt-5 grid grid-cols-1 gap-4 min-[450px]:grid-cols-2 lg:grid-cols-3">
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400 sm:text-sm">
                      Monthly Fee
                    </p>
                    <p className="mt-1 font-semibold text-slate-700">
                      ৳{application.monthlyFee}
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-slate-400 sm:text-sm">
                      Preferred Schedule
                    </p>
                    <p className="mt-1 wrap-break-word font-semibold text-slate-700">
                      {application.preferredSchedule}
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-slate-400 sm:text-sm">
                      Tutor Email
                    </p>
                    <p className="mt-1 break-all font-semibold text-slate-700">
                      {application.tutorEmail}
                    </p>
                  </div>
                </div>

                {/* Student Note */}
                {application.studentNote && (
                  <div className="mt-5 min-w-0">
                    <p className="text-sm font-semibold text-slate-600">
                      Your Note
                    </p>

                    <p className="mt-2 wrap-break-word rounded-lg bg-slate-50 p-3 text-sm leading-6 text-slate-600">
                      {application.studentNote}
                    </p>
                  </div>
                )}

                {/* Date */}
                <p className="mt-5 border-t border-slate-100 pt-4 text-xs leading-5 text-slate-400">
                  Applied on:{" "}
                  {new Date(application.appliedAt).toLocaleDateString()}
                </p>

                {/* Status Message */}
                {application.status === "pending" && (
                  <div className="mt-4 rounded-lg bg-yellow-50 p-3 text-sm leading-6 text-yellow-800">
                    Your application is waiting for the tutor&apos;s response.
                  </div>
                )}

                {application.status === "accepted" && (
                  <div className="mt-4 rounded-lg bg-green-50 p-3 text-sm leading-6 text-green-800">
                    Congratulations! Your application has been accepted.
                  </div>
                )}

                {application.status === "rejected" && (
                  <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm leading-6 text-red-800">
                    Unfortunately, your application was rejected.
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
