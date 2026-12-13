
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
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
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold text-blue-600">
            TUTOR DASHBOARD
          </p>

          <h1 className="text-3xl font-bold text-slate-900">
            Student Applicants
          </h1>

          <p className="mt-2 text-slate-500">
            Review student applications and manage their requests.
          </p>
        </div>

        {/* Back */}
        <button
          onClick={() => router.back()}
          className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-700"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <Users className="mb-3 text-blue-600" size={25} />
            <p className="text-sm text-slate-500">Total Applicants</p>
            <h2 className="text-2xl font-bold text-slate-900">
              {applicants.length}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <Clock className="mb-3 text-yellow-500" size={25} />
            <p className="text-sm text-slate-500">Pending</p>
            <h2 className="text-2xl font-bold text-slate-900">
              {pendingCount}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <CheckCircle className="mb-3 text-green-600" size={25} />
            <p className="text-sm text-slate-500">Accepted</p>
            <h2 className="text-2xl font-bold text-slate-900">
              {acceptedCount}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <XCircle className="mb-3 text-red-500" size={25} />
            <p className="text-sm text-slate-500">Rejected</p>
            <h2 className="text-2xl font-bold text-slate-900">
              {rejectedCount}
            </h2>
          </div>
        </div>

        {/* Messages */}
        {error && (
          <div className="alert alert-error mb-5">
            <span>{error}</span>
          </div>
        )}

        {successMessage && (
          <div className="alert alert-success mb-5">
            <span>{successMessage}</span>
          </div>
        )}

        {/* Applicants List */}
        {applicants.length === 0 && !error ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
            <Users
              size={45}
              className="mx-auto mb-4 text-slate-300"
            />

            <h2 className="text-xl font-bold text-slate-800">
              No Applicants Yet
            </h2>

            <p className="mt-2 text-slate-500">
              Students who apply for your approved tuitions will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {applicants.map((applicant) => (
              <div
                key={applicant._id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
              >
                {/* Applicant Header */}
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">
                      {applicant.studentName}
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      {applicant.studentEmail}
                    </p>
                  </div>

                  <span
                    className={`w-fit rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(
                      applicant.status
                    )}`}
                  >
                    {applicant.status}
                  </span>
                </div>

                {/* Tuition Information */}
                <div className="mt-5 rounded-xl bg-slate-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Applied for
                  </p>

                  <h3 className="mt-1 font-bold text-slate-800">
                    {applicant.tuitionTitle}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {applicant.subject} • Monthly Fee: ৳
                    {applicant.monthlyFee}
                  </p>
                </div>

                {/* Student Details */}
                <div className="mt-5 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                  <div>
                    <p className="text-slate-400">Phone Number</p>
                    <p className="mt-1 font-semibold text-slate-700">
                      {applicant.studentPhone}
                    </p>
                  </div>

                  <div>
                    <p className="text-slate-400">Preferred Schedule</p>
                    <p className="mt-1 font-semibold text-slate-700">
                      {applicant.preferredSchedule}
                    </p>
                  </div>
                </div>

                {/* Student Note */}
                {applicant.studentNote && (
                  <div className="mt-5">
                    <p className="text-sm font-semibold text-slate-600">
                      Student Note
                    </p>

                    <p className="mt-2 rounded-lg bg-blue-50 p-3 text-sm text-slate-700">
                      {applicant.studentNote}
                    </p>
                  </div>
                )}

                {/* Application Date */}
                <p className="mt-5 text-xs text-slate-400">
                  Applied on:{" "}
                  {new Date(applicant.appliedAt).toLocaleDateString()}
                </p>

                {/* Actions */}
                {applicant.status === "pending" && (
                  <div className="mt-5 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
                    <button
                      onClick={() =>
                        handleStatusUpdate(applicant._id, "accepted")
                      }
                      disabled={updatingId !== null}
                      className="btn border-0 bg-green-600 text-white hover:bg-green-700"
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
                      className="btn border border-red-200 bg-white text-red-600 hover:bg-red-50"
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
