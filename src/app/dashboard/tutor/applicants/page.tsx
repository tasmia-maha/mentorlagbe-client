
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Users,
  Clock,
  CheckCircle,
  XCircle,
  ArrowLeft,
} from "lucide-react";

import { authClient } from "@/lib/auth";

type Applicant = {
  _id: string;
  tuitionId: string;
  tuitionTitle: string;
  subject: string;
  monthlyFee: number;
  studentName: string;
  studentEmail: string;
  studentPhone: string;
  preferredSchedule: string;
  studentNote: string;
  status: "pending" | "accepted" | "rejected";
  appliedAt: string;
};

export default function TutorApplicantsPage() {
  const router = useRouter();
  const session = authClient.useSession();

  const [applicants, setApplicants] = useState<Applicant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState("");

  // Fetch applicants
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

    const fetchApplicants = async () => {
      try {
        setError("");

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/applications/tutor`,
          {
            method: "GET",
            credentials: "include",
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Failed to load applicants."
          );
        }

        setApplicants(data.applicants || []);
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

    fetchApplicants();
  }, [session.isPending, session.data, router]);
  // Accept or reject application
  const handleStatusUpdate = async (
    applicationId: string,
    status: "accepted" | "rejected"
  ) => {
    const confirmed = window.confirm(
      `Are you sure you want to ${status} this application?`
    );

    if (!confirmed) return;

    try {
      setUpdatingId(applicationId);
      setError("");
      setSuccessMessage("");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/applications/${applicationId}/status`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to update application."
        );
      }

      setApplicants((previous) =>
        previous.map((applicant) =>
          applicant._id === applicationId
            ? { ...applicant, status }
            : applicant
        )
      );

      setSuccessMessage(data.message);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const pendingCount = applicants.filter(
    (applicant) => applicant.status === "pending"
  ).length;

  const acceptedCount = applicants.filter(
    (applicant) => applicant.status === "accepted"
  ).length;

  const rejectedCount = applicants.filter(
    (applicant) => applicant.status === "rejected"
  ).length;

  const getStatusStyle = (status: Applicant["status"]) => {
    switch (status) {
      case "accepted":
        return "bg-green-100 text-green-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  const statistics = [
    {
      label: "Total Applicants",
      count: applicants.length,
      icon: Users,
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
        <div className="mb-6 sm:mb-8">
          <p className="mb-2 text-xs font-semibold tracking-wide text-blue-600 sm:text-sm">
            TUTOR DASHBOARD
          </p>

          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Student Applicants
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-500 sm:text-base">
            Review student applications and manage their requests.
          </p>
        </div>

        {/* Back */}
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

        {/* Messages */}
        {error && (
          <div className="alert alert-error mb-5 min-w-0 text-sm">
            <span className="wrap-break-word">{error}</span>
          </div>
        )}

        {successMessage && (
          <div className="alert alert-success mb-5 min-w-0 text-sm">
            <span className="wrap-break-word">{successMessage}</span>
          </div>
        )}

        {/* Applicants List */}
        {applicants.length === 0 && !error ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-5 py-12 text-center shadow-sm sm:px-6 sm:py-16">
            <Users
              size={42}
              className="mx-auto mb-4 text-slate-300 sm:h-12 sm:w-12"
            />

            <h2 className="text-lg font-bold text-slate-800 sm:text-xl">
              No Applicants Yet
            </h2>

            <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-500">
              Students who apply for your approved tuitions will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-4 sm:space-y-5">
            {applicants.map((applicant) => (
              <div
                key={applicant._id}
                className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
              >
                {/* Applicant Header */}
                <div className="flex min-w-0 flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div className="min-w-0">
                    <h2 className="-break-word text-lg font-bold text-slate-900 sm:text-xl">
                      {applicant.studentName}
                    </h2>

                    <p className="mt-1 -break-word text-sm text-slate-500">
                      {applicant.studentEmail}
                    </p>
                  </div>

                  <span
                    className={`w-fit shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${getStatusStyle(
                      applicant.status
                    )}`}
                  >
                    {applicant.status}
                  </span>
                </div>

                {/* Tuition Information */}
                <div className="mt-5 min-w-0 rounded-xl bg-slate-50 p-3 sm:p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Applied for
                  </p>

                  <h3 className="mt-1 -break-word font-bold text-slate-800">
                    {applicant.tuitionTitle}
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-slate-500">
                    {applicant.subject} • Monthly Fee: ৳
                    {applicant.monthlyFee}
                  </p>
                </div>

                {/* Student Details */}
                <div className="mt-5 grid grid-cols-1 gap-4 text-sm min-[450px]:grid-cols-2">
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400 sm:text-sm">
                      Phone Number
                    </p>

                    <p className="mt-1 -break-word font-semibold text-slate-700">
                      {applicant.studentPhone}
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-slate-400 sm:text-sm">
                      Preferred Schedule
                    </p>

                    <p className="mt-1 -break-word font-semibold text-slate-700">
                      {applicant.preferredSchedule}
                    </p>
                  </div>
                </div>

                {/* Student Note */}
                {applicant.studentNote && (
                  <div className="mt-5 min-w-0">
                    <p className="text-sm font-semibold text-slate-600">
                      Student Note
                    </p>

                    <p className="mt-2 -break-word rounded-lg bg-blue-50 p-3 text-sm leading-6 text-slate-700">
                      {applicant.studentNote}
                    </p>
                  </div>
                )}

                {/* Application Date */}
                <p className="mt-5 border-t border-slate-100 pt-4 text-xs leading-5 text-slate-400">
                  Applied on:{" "}
                  {new Date(applicant.appliedAt).toLocaleDateString()}
                </p>

                {/* Actions */}
                {applicant.status === "pending" && (
                  <div className="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-5 min-[400px]:flex-row">
                    <button
                      onClick={() =>
                        handleStatusUpdate(applicant._id, "accepted")
                      }
                      disabled={updatingId !== null}
                      className="btn min-h-11 w-full border-0 bg-green-600 text-white hover:bg-green-700 min-[400px]:w-auto"
                    >
                      {updatingId === applicant._id ? (
                        <span className="loading loading-spinner loading-sm" />
                      ) : (
                        <CheckCircle size={17} />
                      )}
                      Accept
                    </button>

                    <button
                      onClick={() =>
                        handleStatusUpdate(applicant._id, "rejected")
                      }
                      disabled={updatingId !== null}
                      className="btn min-h-11 w-full border border-red-200 bg-white text-red-600 hover:bg-red-50 min-[400px]:w-auto"
                    >
                      <XCircle size={17} />
                      Reject
                    </button>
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
