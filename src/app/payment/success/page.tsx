
"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { CheckCircle, XCircle, LoaderCircle } from "lucide-react";

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [message, setMessage] = useState("Verifying your payment...");

  useEffect(() => {
    const verifyPayment = async () => {
      const sessionId = searchParams.get("session_id");

      if (!sessionId) {
        setStatus("error");
        setMessage("Payment session ID is missing.");
        return;
      }

      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/payments/checkout-verify`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify({ sessionId }),
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Payment verification failed.");
        }

        setStatus("success");
        setMessage("Your Pro membership has been activated successfully!");
      } catch (error) {
        setStatus("error");
        setMessage(
          error instanceof Error
            ? error.message
            : "Something went wrong while verifying payment."
        );
      }
    };

    verifyPayment();
  }, [searchParams]);

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-lg rounded-3xl bg-white p-8 text-center shadow-xl">
        {status === "loading" && (
          <>
            <LoaderCircle className="mx-auto mb-5 h-16 w-16 animate-spin text-blue-600" />
            <h1 className="text-2xl font-bold text-slate-900">
              Verifying Payment
            </h1>
          </>
        )}

        {status === "success" && (
          <>
            <CheckCircle className="mx-auto mb-5 h-16 w-16 text-green-500" />
            <h1 className="text-3xl font-bold text-slate-900">
              Payment Successful!
            </h1>
          </>
        )}

        {status === "error" && (
          <>
            <XCircle className="mx-auto mb-5 h-16 w-16 text-red-500" />
            <h1 className="text-3xl font-bold text-slate-900">
              Payment Verification Failed
            </h1>
          </>
        )}

        <p className="mt-4 leading-7 text-slate-600">{message}</p>

        {status !== "loading" && (
          <div className="mt-8 flex flex-col gap-3">
            <Link
              href="/pricing"
              className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Back to Pricing
            </Link>

            <Link
              href="/"
              className="rounded-xl border border-slate-200 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50"
            >
              Go to Homepage
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Loading...</div>}>
      <PaymentSuccessContent />
    </Suspense>
  );
}
