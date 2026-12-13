
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth";
import { ArrowLeft } from "lucide-react";

type TuitionForm = {
  title: string;
  subject: string;
  classLevel: string;
  mode: "Online" | "Offline";
  location: string;
  monthlyFee: string;
  daysPerWeek: string;
  bannerImage: string;
  description: string;
};

const initialForm: TuitionForm = {
  title: "",
  subject: "",
  classLevel: "",
  mode: "Online",
  location: "",
  monthlyFee: "",
  daysPerWeek: "3",
  bannerImage: "",
  description: "",
};

export default function PostTuitionPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [form, setForm] = useState<TuitionForm>(initialForm);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isPending) {
      if (!session) {
        router.replace("/sign-in");
      } else if (session.user.role !== "tutor") {
        router.replace("/dashboard");
      }
    }
  }, [isPending, session, router]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (
      !form.title.trim() ||
      !form.subject.trim() ||
      !form.classLevel.trim() ||
      !form.monthlyFee ||
      !form.daysPerWeek ||
      !form.description.trim()
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (Number(form.monthlyFee) <= 0 || Number(form.daysPerWeek) <= 0) {
      setError("Please enter valid fee and days per week.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/tuitions`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            ...form,
            monthlyFee: Number(form.monthlyFee),
            daysPerWeek: Number(form.daysPerWeek),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to post tuition.");
      }

      setMessage(
        "Tuition posted successfully! It is now waiting for admin approval."
      );
      setForm(initialForm);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  if (isPending || !session || session.user.role !== "tutor") {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-base-200 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      <div className="mx-auto w-full max-w-3xl">

        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="mb-5 flex min-h-10 items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-blue-700 sm:mb-6"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        {/* Form Card */}
        <div className="min-w-0 rounded-2xl bg-base-100 p-4 shadow-sm sm:p-6 md:p-8 lg:p-10">

          {/* Header */}
          <div className="mb-6 sm:mb-8">
            <h1 className="text-2xl font-bold leading-tight text-base-content sm:text-3xl">
              Post a New Tuition
            </h1>

            <p className="mt-2 text-sm leading-6 text-base-content/60 sm:text-base">
              Share your teaching opportunity and connect with students.
            </p>
          </div>

          {/* Success Message */}
          {message && (
            <div className="alert alert-success mb-5 min-w-0 text-sm sm:mb-6">
              <span className="wrap-break-word">{message}</span>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="alert alert-error mb-5 min-w-0 text-sm sm:mb-6">
              <span className="wrap-break-word">{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">

            {/* Tuition Title */}
            <div className="min-w-0">
              <label className="mb-2 block text-sm font-semibold sm:text-base">
                Tuition Title *
              </label>

              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g. Mathematics Tutor Needed for Class 10"
                className="input input-bordered min-w-0 w-full"
                required
              />
            </div>

            {/* Subject and Class */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="min-w-0">
                <label className="mb-2 block text-sm font-semibold sm:text-base">
                  Subject *
                </label>

                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="e.g. Mathematics"
                  className="input input-bordered w-full"
                  required
                />
              </div>

              <div className="min-w-0">
                <label className="mb-2 block text-sm font-semibold sm:text-base">
                  Class / Level *
                </label>

                <input
                  type="text"
                  name="classLevel"
                  value={form.classLevel}
                  onChange={handleChange}
                  placeholder="e.g. Class 9-10"
                  className="input input-bordered w-full"
                  required
                />
              </div>
            </div>

            {/* Teaching Mode and Location */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="min-w-0">
                <label className="mb-2 block text-sm font-semibold sm:text-base">
                  Teaching Mode *
                </label>

                <select
                  name="mode"
                  value={form.mode}
                  onChange={handleChange}
                  className="select select-bordered w-full"
                >
                  <option value="Online">Online</option>
                  <option value="Offline">Offline</option>
                </select>
              </div>

              <div className="min-w-0">
                <label className="mb-2 block text-sm font-semibold sm:text-base">
                  Location
                </label>

                <input
                  type="text"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="e.g. Cumilla"
                  className="input input-bordered w-full"
                />
              </div>
            </div>

            {/* Monthly Fee and Days */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="min-w-0">
                <label className="mb-2 block text-sm font-semibold sm:text-base">
                  Monthly Fee (BDT) *
                </label>

                <input
                  type="number"
                  name="monthlyFee"
                  value={form.monthlyFee}
                  onChange={handleChange}
                  placeholder="e.g. 5000"
                  min="1"
                  className="input input-bordered w-full"
                  required
                />
              </div>

              <div className="min-w-0">
                <label className="mb-2 block text-sm font-semibold sm:text-base">
                  Days Per Week *
                </label>

                <select
                  name="daysPerWeek"
                  value={form.daysPerWeek}
                  onChange={handleChange}
                  className="select select-bordered w-full"
                >
                  {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                    <option key={day} value={day}>
                      {day} {day === 1 ? "Day" : "Days"}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Banner Image */}
            <div className="min-w-0">
              <label className="mb-2 block text-sm font-semibold sm:text-base">
                Banner Image URL
              </label>

              <input
                type="url"
                name="bannerImage"
                value={form.bannerImage}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg"
                className="input input-bordered w-full"
              />

              <p className="mt-2 text-xs leading-5 text-base-content/50">
                Optional. You can add an image URL here.
              </p>
            </div>

            {/* Description */}
            <div className="min-w-0">
              <label className="mb-2 block text-sm font-semibold sm:text-base">
                Tuition Description *
              </label>

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Describe the tuition requirements, schedule, and other details..."
                className="textarea textarea-bordered min-h-36 w-full"
                required
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary min-h-12 w-full text-sm sm:text-base"
            >
              {loading ? (
                <>
                  <span className="loading loading-spinner loading-sm"></span>
                  Posting...
                </>
              ) : (
                "Submit Tuition"
              )}
            </button>
          </form>

          <p className="mt-5 text-center text-xs leading-5 text-base-content/50 sm:text-sm">
            Your tuition post will remain pending until an admin approves it.
          </p>
        </div>
      </div>
    </main>
  );
}
