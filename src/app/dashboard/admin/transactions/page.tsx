
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  RefreshCw,
  Search,
  CreditCard,
  Users,
  TrendingUp,
  CalendarDays,
} from "lucide-react";
import { authClient } from "@/lib/auth";

type Payment = {
  _id?: string;
  userEmail: string;
  userName: string;
  userRole: "student" | "tutor";
  planName: string;
  amount: number;
  currency: string;
  transactionId: string;
  stripeSessionId: string;
  paymentStatus: string;
  paidAt: string;
};

type PaymentResponse = {
  success: boolean;
  message: string;
  totalPayments: number;
  payments: Payment[];
};

export default function AdminTransactionsPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const fetchPayments = async () => {
    try {
      setError("");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/payments/admin/all`,
        {
          method: "GET",
          credentials: "include",
        }
      );

      const data: PaymentResponse = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to retrieve transactions."
        );
      }

      setPayments(data.payments || []);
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

    const loadPayments = async () => {
      await fetchPayments();
    };

    loadPayments();
  }, [session, isPending, router]);

  const filteredPayments = useMemo(() => {
    return payments.filter((payment) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        payment.userName?.toLowerCase().includes(searchValue) ||
        payment.userEmail?.toLowerCase().includes(searchValue) ||
        payment.transactionId?.toLowerCase().includes(searchValue);

      const matchesRole =
        roleFilter === "all" || payment.userRole === roleFilter;

      return matchesSearch && matchesRole;
    });
  }, [payments, search, roleFilter]);

  const totalRevenue = payments
    .filter((payment) => payment.paymentStatus === "paid")
    .reduce((total, payment) => total + Number(payment.amount || 0), 0);

  const studentPayments = payments.filter(
    (payment) => payment.userRole === "student"
  ).length;

  const tutorPayments = payments.filter(
    (payment) => payment.userRole === "tutor"
  ).length;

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
                Transactions
              </h1>
              <p className="mt-2 text-slate-500">
                Monitor Pro subscriptions and payment history.
              </p>
            </div>

            <button
              onClick={fetchPayments}
              disabled={loading}
              className="btn btn-primary gap-2"
            >
              <RefreshCw size={16} />
              Refresh Transactions
            </button>
          </div>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">Total Transactions</p>
              <CreditCard className="text-blue-600" size={23} />
            </div>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              {payments.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">Total Revenue</p>
              <TrendingUp className="text-green-600" size={23} />
            </div>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              ${totalRevenue.toFixed(2)}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">Student Payments</p>
              <Users className="text-purple-600" size={23} />
            </div>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              {studentPayments}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">Tutor Payments</p>
              <Users className="text-orange-600" size={23} />
            </div>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              {tutorPayments}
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
              placeholder="Search name, email or transaction ID..."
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
            <option value="all">All Users</option>
            <option value="student">Students</option>
            <option value="tutor">Tutors</option>
          </select>
        </div>

        {/* Transaction Table */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="font-semibold text-slate-900">
              Payment History ({filteredPayments.length})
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
                onClick={fetchPayments}
                className="btn btn-primary btn-sm mt-4"
              >
                Try Again
              </button>
            </div>
          ) : filteredPayments.length === 0 ? (
            <div className="px-5 py-16 text-center">
              <CreditCard
                className="mx-auto mb-3 text-slate-300"
                size={42}
              />
              <h3 className="font-semibold text-slate-700">
                No transactions found
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Payment records will appear here after successful payments.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr className="bg-slate-50 text-slate-500">
                    <th>User</th>
                    <th>Role</th>
                    <th>Plan</th>
                    <th>Amount</th>
                    <th>Transaction ID</th>
                    <th>Status</th>
                    <th>Payment Date</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredPayments.map((payment) => (
                    <tr
                      key={payment._id || payment.stripeSessionId}
                      className="hover:bg-slate-50"
                    >
                      <td>
                        <p className="font-medium text-slate-800">
                          {payment.userName || "N/A"}
                        </p>
                        <p className="text-xs text-slate-500">
                          {payment.userEmail}
                        </p>
                      </td>

                      <td>
                        <span className="badge badge-secondary">
                          {payment.userRole}
                        </span>
                      </td>

                      <td className="font-medium capitalize">
                        {payment.planName}
                      </td>

                      <td className="font-semibold text-slate-800">
                        {payment.currency?.toUpperCase() || "USD"}{" "}
                        {Number(payment.amount).toFixed(2)}
                      </td>

                      <td>
                        <span
                          className="block max-w-36 truncate text-xs text-slate-500"
                          title={payment.transactionId}
                        >
                          {payment.transactionId}
                        </span>
                      </td>

                      <td>
                        <span className="badge badge-success">
                          {payment.paymentStatus}
                        </span>
                      </td>

                      <td>
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                          <CalendarDays size={15} />
                          {payment.paidAt
                            ? new Date(payment.paidAt).toLocaleDateString()
                            : "N/A"}
                        </div>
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
