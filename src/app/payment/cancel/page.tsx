
import Link from "next/link";
import { XCircle, ArrowLeft, RefreshCw } from "lucide-react";

export default function PaymentCancelPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-8 sm:py-12">
      <div className="w-full max-w-lg rounded-3xl bg-white p-5 text-center shadow-xl sm:p-8">
        <XCircle className="mx-auto mb-5 h-12 w-12 text-amber-500 sm:h-16 sm:w-16" />

        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Payment Cancelled
        </h1>

        <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
          Your payment was not completed. No payment has been confirmed.
          You can return to the pricing page and try again whenever you are ready.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:mt-8">
          <Link
            href="/pricing"
            className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
          >
            <RefreshCw size={18} />
            Try Again
          </Link>

          <Link
            href="/"
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft size={18} />
            Back to Homepage
          </Link>
        </div>
      </div>
    </main>
  );
}
