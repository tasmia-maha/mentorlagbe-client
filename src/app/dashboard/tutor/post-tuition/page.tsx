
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
      <div className="flex min-h-screen items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-base-200 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <button
          onClick={() => router.back()}
          className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-700"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <div className="rounded-2xl bg-base-100 p-6 shadow-sm sm:p-10">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-base-content">
              Post a New Tuition
            </h1>
            <p className="mt-2 text-base-content/60">
              Share your teaching opportunity and connect with students.
            </p>
          </div>

          {message && (
            <div className="alert alert-success mb-6">
              <span>{message}</span>
            </div>
          )}

          {error && (
            <div className="alert alert-error mb-6">
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block font-semibold">
                Tuition Title *
              </label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g. Mathematics Tutor Needed for Class 10"
                className="input input-bordered w-full"
                required
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block font-semibold">Subject *</label>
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

              <div>
                <label className="mb-2 block font-semibold">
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

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block font-semibold">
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

              <div>
                <label className="mb-2 block font-semibold">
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

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block font-semibold">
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

              <div>
                <label className="mb-2 block font-semibold">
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

            <div>
              <label className="mb-2 block font-semibold">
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
              <p className="mt-1 text-xs text-base-content/50">
                Optional. You can add an image URL here.
              </p>
            </div>

            <div>
              <label className="mb-2 block font-semibold">
                Tuition Description *
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Describe the tuition requirements, schedule, and other details..."
                className="textarea textarea-bordered min-h-32 w-full"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full"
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

          <p className="mt-5 text-center text-sm text-base-content/50">
            Your tuition post will remain pending until an admin approves it.
          </p>
        </div>
      </div>
    </main>
  );
}
