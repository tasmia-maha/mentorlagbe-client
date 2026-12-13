
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Search,
  Users,
  GraduationCap,
  BookOpen,
  ShieldCheck,
  RefreshCw,
} from "lucide-react";
import { authClient } from "@/lib/auth";

type User = {
  id?: string;
  _id?: string;
  name: string;
  email: string;
  image?: string;
  role: "student" | "tutor" | "admin";
  plan?: "free" | "pro";
  phone?: string;
  createdAt?: string;
};

type UserResponse = {
  success: boolean;
  message: string;
  totalUsers: number;
  users: User[];
};

export default function AdminUsersPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  
const fetchUsers = async () => {
  try {
    setError("");

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/users`,
      {
        method: "GET",
        credentials: "include",
      }
    );

    const data: UserResponse = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Failed to load users.");
    }

    setUsers(data.users || []);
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

  const loadUsers = async () => {
    await fetchUsers();
  };

  loadUsers();
}, [session, isPending, router]);


  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        user.name?.toLowerCase().includes(search.toLowerCase()) ||
        user.email?.toLowerCase().includes(search.toLowerCase());

      const matchesRole =
        roleFilter === "all" || user.role === roleFilter;

      return matchesSearch && matchesRole;
    });
  }, [users, search, roleFilter]);

  const students = users.filter((user) => user.role === "student").length;
  const tutors = users.filter((user) => user.role === "tutor").length;
  const admins = users.filter((user) => user.role === "admin").length;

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
                Manage Users
              </h1>
              <p className="mt-2 text-slate-500">
                View and monitor all registered MentorLagbe users.
              </p>
            </div>

            <button
              onClick={fetchUsers}
              disabled={loading}
              className="btn btn-primary gap-2"
            >
              <RefreshCw size={16} />
              Refresh Users
            </button>
          </div>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">Total Users</p>
              <Users className="text-blue-600" size={22} />
            </div>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              {users.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">Students</p>
              <GraduationCap className="text-green-600" size={22} />
            </div>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              {students}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">Tutors</p>
              <BookOpen className="text-purple-600" size={22} />
            </div>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              {tutors}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">Admins</p>
              <ShieldCheck className="text-orange-600" size={22} />
            </div>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              {admins}
            </h2>
          </div>

        </div>

        {/* Search and Filter */}
        <div className="mb-5 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row">

          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input input-bordered w-full pl-10"
            />
          </div>

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="select select-bordered w-full sm:w-48"
          >
            <option value="all">All Roles</option>
            <option value="student">Students</option>
            <option value="tutor">Tutors</option>
            <option value="admin">Admins</option>
          </select>
        </div>

        {/* Users Table */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="font-semibold text-slate-900">
              Registered Users ({filteredUsers.length})
            </h2>
          </div>

          {loading ? (
            <div className="flex justify-center py-16">
              <span className="loading loading-spinner loading-lg text-primary" />
            </div>
          ) : error ? (
            <div className="px-5 py-12 text-center">
              <p className="text-red-600">{error}</p>
              <button
                onClick={fetchUsers}
                className="btn btn-primary btn-sm mt-4"
              >
                Try Again
              </button>
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="px-5 py-16 text-center">
              <Users className="mx-auto mb-3 text-slate-300" size={40} />
              <p className="font-medium text-slate-700">
                No users found.
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Try changing your search or filter.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr className="bg-slate-50 text-slate-500">
                    <th>User</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Role</th>
                    <th>Plan</th>
                    <th>Joined</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user.email} className="hover:bg-slate-50">

                      <td>
                        <div className="flex items-center gap-3">
                          <div className="avatar">
                            <div className="h-10 w-10 rounded-full bg-slate-200">
                              {user.image ? (
                                <img
                                  src={user.image}
                                  alt={user.name}
                                  className="h-full w-full rounded-full object-cover"
                                  referrerPolicy="no-referrer"
                                />
                              ) : (
                                <div className="flex h-full w-full items-center justify-center font-bold text-slate-600">
                                  {user.name?.charAt(0).toUpperCase()}
                                </div>
                              )}
                            </div>
                          </div>

                          <span className="font-medium text-slate-800">
                            {user.name}
                          </span>
                        </div>
                      </td>

                      <td className="text-slate-600">{user.email}</td>
                      <td className="text-slate-600">
                        {user.phone || "N/A"}
                      </td>

                      <td>
                        <span
                          className={`badge ${
                            user.role === "admin"
                              ? "badge-warning"
                              : user.role === "tutor"
                              ? "badge-secondary"
                              : "badge-info"
                          }`}
                        >
                          {user.role}
                        </span>
                      </td>

                      <td>
                        <span
                          className={`badge ${
                            user.plan === "pro"
                              ? "badge-success"
                              : "badge-ghost"
                          }`}
                        >
                          {user.plan || "free"}
                        </span>
                      </td>

                      <td className="text-sm text-slate-500">
                        {user.createdAt
                          ? new Date(user.createdAt).toLocaleDateString()
                          : "N/A"}
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </main>
  );
}
