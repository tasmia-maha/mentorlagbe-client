
"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  MapPin,
  BookOpen,
  CalendarDays,
  GraduationCap,
  RefreshCw,
  ArrowLeft,
} from "lucide-react";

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
  approvalStatus: string;
  isActive: boolean;
  createdAt: string;
};

export default function TuitionsPage() {
  const router = useRouter();
  const [tuitions, setTuitions] = useState<Tuition[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("All");
  const [selectedClass, setSelectedClass] = useState("All");
  const [selectedMode, setSelectedMode] = useState("All");

  // Fetch approved tuitions
  useEffect(() => {
    const fetchTuitions = async () => {
      try {
        setError("");

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/tuitions`
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Failed to load tuitions."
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
  }, []);

  // Create filter options
  const subjects = useMemo(
    () => [
      "All",
      ...new Set(tuitions.map((tuition) => tuition.subject)),
    ],
    [tuitions]
  );

  const classLevels = useMemo(
    () => [
      "All",
      ...new Set(tuitions.map((tuition) => tuition.classLevel)),
    ],
    [tuitions]
  );

  // Filter tuitions
  const filteredTuitions = useMemo(() => {
    return tuitions.filter((tuition) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        tuition.title.toLowerCase().includes(search) ||
        tuition.subject.toLowerCase().includes(search) ||
        tuition.classLevel.toLowerCase().includes(search) ||
        tuition.tutorName.toLowerCase().includes(search) ||
        (tuition.location || "").toLowerCase().includes(search);

      const matchesSubject =
        selectedSubject === "All" ||
        tuition.subject === selectedSubject;

      const matchesClass =
        selectedClass === "All" ||
        tuition.classLevel === selectedClass;

      const matchesMode =
        selectedMode === "All" ||
        tuition.mode === selectedMode;

      return (
        matchesSearch &&
        matchesSubject &&
        matchesClass &&
        matchesMode
      );
    });
  }, [
    tuitions,
    searchTerm,
    selectedSubject,
    selectedClass,
    selectedMode,
  ]);

  return (
    <main className="min-h-screen bg-slate-50">

      {/* Hero Section */}
      <section className="bg-linear-to-r from-blue-700 to-indigo-700 px-4 py-10 text-white sm:px-8 sm:py-16">
         {/* Back */}
          <button
            onClick={() => router.back()}
            className="mb-6 flex items-center gap-2 text-sm font-medium text-white"
          >
          <ArrowLeft size={18} />
          Back
        </button>
        <div className="mx-auto max-w-6xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-200">
            Find Your Perfect Tutor
          </p>

          <h1 className="text-3xl font-bold min-[400px]:text-4xl sm:text-5xl">
            Explore Available Tuitions
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-blue-100">
            Discover learning opportunities and connect with
            qualified tutors to achieve your academic goals.
          </p>

          <div className="mx-auto mt-6 flex w-full max-w-2xl items-center rounded-xl bg-white px-3 py-2 shadow-lg sm:mt-8 sm:px-4">
            <Search className="shrink-0 text-slate-400" size={22} />

            <input
              type="text"
              placeholder="Search by subject, class, tutor or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full border-0 bg-transparent px-3 py-2 text-sm text-slate-800 outline-none placeholder:text-slate-400"
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12">

        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Available Tuitions
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Find the right learning opportunity for you.
            </p>
          </div>

          {!loading && (
            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
              {filteredTuitions.length} Tuitions Found
            </span>
          )}
        </div>

        {/* Filters */}
        <div className="mb-8 grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-3 sm:p-5">

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Subject
            </label>

            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="select select-bordered w-full"
            >
              {subjects.map((subject) => (
                <option key={subject} value={subject}>
                  {subject}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Class Level
            </label>

            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="select select-bordered w-full"
            >
              {classLevels.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Learning Mode
            </label>

            <select
              value={selectedMode}
              onChange={(e) => setSelectedMode(e.target.value)}
              className="select select-bordered w-full"
            >
              <option value="All">All Modes</option>
              <option value="Online">Online</option>
              <option value="Offline">Offline</option>
            </select>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex min-h-64 items-center justify-center">
            <span className="loading loading-spinner loading-lg text-primary" />
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
            <p className="font-semibold text-red-700">{error}</p>
            <p className="mt-2 text-sm text-red-600">
              Please check whether the backend server is running.
            </p>
          </div>
        )}

        {/* Tuition Cards */}
        {!loading && !error && filteredTuitions.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredTuitions.map((tuition) => (
              <div
                key={tuition._id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Banner */}
                {tuition.bannerImage ? (
                  <Image
                    src={tuition.bannerImage}
                    alt={tuition.title}
                    className="h-44 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-44 items-center justify-center bg-linear-to-br from-blue-100 to-indigo-100">
                    <BookOpen
                      size={55}
                      className="text-blue-400"
                    />
                  </div>
                )}

                <div className="p-4 sm:p-5">

                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                      {tuition.subject}
                    </span>

                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                      {tuition.mode}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold wrap-break-word text-slate-900 sm:text-xl">
                    {tuition.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    Tutor: {tuition.tutorName}
                  </p>

                  <div className="mt-5 space-y-3 border-t border-slate-100 pt-4 text-sm">

                    <div className="flex items-center gap-2 text-slate-600">
                      <GraduationCap size={18} className="text-blue-600" />
                      <span>{tuition.classLevel}</span>
                    </div>

                    <div className="flex items-center gap-2 text-slate-600">
                      <MapPin size={18} className="text-blue-600" />
                      <span>
                        {tuition.location || "Location not specified"}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-slate-600">
                      <CalendarDays size={18} className="text-blue-600" />
                      <span>{tuition.daysPerWeek} days per week</span>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <div>
                      <p className="text-xs text-slate-400">
                        Monthly Fee
                      </p>

                      <p className="text-xl font-bold text-blue-700">
                        ৳{tuition.monthlyFee}
                      </p>
                    </div>

                    <Link
                      href={`/tuitions/${tuition._id}`}
                      className="btn min-h-10 shrink-0 border-0 bg-blue-600 px-3 text-sm text-white hover:bg-blue-700 sm:px-4"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* No Results */}
        {!loading && !error && filteredTuitions.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
            <Search
              size={45}
              className="mx-auto mb-4 text-slate-300"
            />

            <h3 className="text-xl font-bold text-slate-800">
              No Tuitions Found
            </h3>

            <p className="mt-2 text-slate-500">
              Try changing your search or filters.
            </p>

            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedSubject("All");
                setSelectedClass("All");
                setSelectedMode("All");
              }}
              className="btn mt-5 border-0 bg-blue-600 text-white hover:bg-blue-700"
            >
              <RefreshCw size={16} />
              Reset Filters
            </button>
          </div>
        )}

      </section>
    </main>
  );
}
