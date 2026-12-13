
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {BookOpen,MapPin,CalendarDays,GraduationCap,User,Mail,ArrowLeft,CheckCircle,} from "lucide-react";
import { Suspense } from "react";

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
  bannerImage?: string;
  description: string;
  tutorName: string;
  tutorEmail: string;
  createdAt: string;
};

function TuitionDetailsContent() {
  const params = useParams();
  const router = useRouter();
  const session = authClient.useSession();

  const tuitionId = params.id as string;

  const [tuition, setTuition] = useState<Tuition | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [studentPhone, setStudentPhone] = useState("");
  const [preferredSchedule, setPreferredSchedule] = useState("");
  const [studentNote, setStudentNote] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  // Fetch tuition details
  useEffect(() => {
    if (!tuitionId) return;

    const fetchTuitionDetails = async () => {
      try {
        setError("");

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/tuitions/${tuitionId}`
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Failed to load tuition details."
          );
        }

        setTuition(data.tuition);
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

    fetchTuitionDetails();
  }, [tuitionId]);

  // Submit application
  const handleApply = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!session.data) {
      router.push("/sign-in");
      return;
    }

    if (session.data.user.role !== "student") {
      setError("Only student accounts can apply for tuition.");
      return;
    }

    if (!studentPhone.trim() || !preferredSchedule.trim()) {
      setError("Please provide your phone number and preferred schedule.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");
      setSuccessMessage("");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/applications`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            tuitionId,
            studentPhone,
            preferredSchedule,
            studentNote,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to submit your application."
        );
      }

      setSuccessMessage(data.message);
      setStudentPhone("");
      setPreferredSchedule("");
      setStudentNote("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  if (error && !tuition) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
        <h2 className="text-2xl font-bold text-slate-900">
          Tuition Not Found
        </h2>
        <p className="mt-3 text-slate-500">{error}</p>
        <Link
          href="/tuitions"
          className="btn mt-6 border-0 bg-blue-600 text-white"
        >
          Back to Tuitions
        </Link>
      </div>
    );
  }

  if (!tuition) return null;

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-6xl">

        {/* Back Link */}
        <button
          onClick={() => router.back()}
          className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-700"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-3">

          {/* Tuition Details */}
          <div className="space-y-6 lg:col-span-2">

            {/* Banner */}
            {tuition.bannerImage ? (
              <Image
                src={tuition.bannerImage}
                alt={tuition.title}
                className="h-48 w-full rounded-2xl object-cover shadow-sm sm:h-64"
                width={800}
                height={400}
              />
            ) : (
              <div className="flex h-48 items-center justify-center rounded-2xl bg-linear-to-br from-blue-100 to-indigo-100 sm:h-64">
                <BookOpen size={70} className="text-blue-400" />
              </div>
            )}

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-8">

              <div className="mb-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                  {tuition.subject}
                </span>

                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                  {tuition.mode}
                </span>
              </div>

              <h1 className="wrap-break-word text-2xl font-bold text-slate-900 sm:text-3xl">
                {tuition.title}
              </h1>

              <p className="mt-4 wrap-break-word text-sm leading-7 text-slate-600 sm:text-base">
                {tuition.description}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-slate-100 pt-7 sm:grid-cols-2">

                <div className="flex items-center gap-3">
                  <GraduationCap className="text-blue-600" size={23} />
                  <div>
                    <p className="text-xs text-slate-400">Class Level</p>
                    <p className="font-semibold text-slate-800">
                      {tuition.classLevel}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <CalendarDays className="text-blue-600" size={23} />
                  <div>
                    <p className="text-xs text-slate-400">Days Per Week</p>
                    <p className="font-semibold text-slate-800">
                      {tuition.daysPerWeek} days
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin className="text-blue-600" size={23} />
                  <div>
                    <p className="text-xs text-slate-400">Location</p>
                    <p className="font-semibold text-slate-800">
                      {tuition.location || "Not specified"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <BookOpen className="text-blue-600" size={23} />
                  <div>
                    <p className="text-xs text-slate-400">Learning Mode</p>
                    <p className="font-semibold text-slate-800">
                      {tuition.mode}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tutor Information */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
              <h2 className="mb-5 text-xl font-bold text-slate-900">
                About the Tutor
              </h2>

              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                  <User size={28} />
                </div>

                <div>
                  <h3 className="font-bold text-slate-800">
                    {tuition.tutorName}
                  </h3>
                  <p className="mt-1 flex flex-wrap items-center gap-2 break-all text-sm text-slate-500">
                    <Mail size={15} />
                    {tuition.tutorEmail}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Application Form */}
          <aside>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:sticky lg:top-6">

              <p className="text-sm text-slate-500">
                Monthly Tuition Fee
              </p>

              <h2 className="mb-5 text-2xl font-bold text-blue-700 sm:mb-6 sm:text-3xl">
                ৳{tuition.monthlyFee}
                <span className="text-sm font-normal text-slate-400">
                  {" "}/ month
                </span>
              </h2>

              <div className="mb-5 rounded-xl bg-blue-50 p-3 sm:mb-6 sm:p-4">
                <h3 className="font-bold text-blue-900">
                  Interested in this tuition?
                </h3>
                <p className="mt-1 text-sm text-blue-700">
                  Submit your application to connect with the tutor.
                </p>
              </div>

              {successMessage ? (
                <div className="rounded-xl bg-green-50 p-5 text-center">
                  <CheckCircle
                    size={40}
                    className="mx-auto mb-3 text-green-600"
                  />
                  <h3 className="font-bold text-green-800">
                    Application Submitted!
                  </h3>
                  <p className="mt-2 text-sm text-green-700">
                    {successMessage}
                  </p>

                  <Link
                    href="/dashboard/student/my-applications"
                    className="btn mt-5 w-full border-0 bg-green-600 text-white hover:bg-green-700"
                  >
                    View My Applications
                  </Link>
                </div>
              ) : (
                <>
                  {error && (
                    <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                      {error}
                    </div>
                  )}

                  {!session.isPending && session.data && session.data.user.role !== "student" ? (
                    <p className="rounded-lg bg-yellow-50 p-4 text-sm text-yellow-800">
                      Only student accounts can apply for tuition.
                    </p>
                  ) : (
                    <form onSubmit={handleApply} className="space-y-4">

                      <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                          Student Phone Number *
                        </label>
                        <input
                          type="tel"
                          value={studentPhone}
                          onChange={(e) => setStudentPhone(e.target.value)}
                          placeholder="Enter your phone number"
                          required
                          className="input input-bordered w-full"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                          Preferred Schedule *
                        </label>
                        <input
                          type="text"
                          value={preferredSchedule}
                          onChange={(e) => setPreferredSchedule(e.target.value)}
                          placeholder="e.g. 5 PM - 7 PM, Sun-Thu"
                          required
                          className="input input-bordered w-full"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                          Additional Note (Optional)
                        </label>
                        <textarea
                          value={studentNote}
                          onChange={(e) => setStudentNote(e.target.value)}
                          placeholder="Write something about your learning needs..."
                          rows={4}
                          className="textarea textarea-bordered w-full min-w-0"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={submitting || session.isPending}
                        className="btn w-full border-0 bg-blue-600 text-white hover:bg-blue-700"
                      >
                        {submitting ? (
                          <span className="loading loading-spinner loading-sm" />
                        ) : (
                          "Apply for Tuition"
                        )}
                      </button>
                    </form>
                  )}
                </>
              )}

              <p className="mt-4 text-center text-xs text-slate-400">
                Your application will be sent directly to the tutor.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
export default function TuitionDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          Loading tuition details...
        </div>
      }
    >
      <TuitionDetailsContent />
    </Suspense>
  );
}
