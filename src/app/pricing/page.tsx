
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Check,
  Crown,
  ArrowLeft,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { authClient } from "@/lib/auth";

export default function PricingPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const role = session?.user?.role;
  const plan = session?.user?.plan || "free";

  const price = role === "tutor" ? 15 : 10;

  const handleUpgrade = async () => {
    if (isPending) return;

    if (!session) {
      router.push("/sign-in");
      return;
    }

    if (!["student", "tutor"].includes(role || "")) {
      setError("Only students and tutors can upgrade.");
      return;
    }

    if (plan === "pro") {
      setError("You already have a Pro plan.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/payments/create-checkout-session`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to start checkout.");
      }

      if (!data.url) {
        throw new Error("Checkout URL was not received.");
      }

      window.location.href = data.url;
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
      setLoading(false);
    }
  };

  const freeFeatures = [
    "Access to browse tuition listings",
    "Apply for available tuitions",
    "Basic account profile",
    role === "tutor"
      ? "Maximum 2 tuition posts"
      : "Maximum 5 bookmarks",
  ];

  const proFeatures = [
    "Everything included in Free",
    role === "tutor"
      ? "Unlimited tuition posts"
      : "Unlimited bookmarks",
    "Pro membership badge",
    "Priority platform experience",
  ];

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 sm:py-12">

      <div className="mx-auto max-w-6xl">

        <Link
            href="/"
            className="mb-4 inline-flex items-center gap-2 text-sm text-slate-500 transition hover:text-blue-600 sm:mb-5"
          >
            <ArrowLeft size={16} />
            Back
          </Link>

        <div className="mb-10 text-center sm:mb-14">
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            <Sparkles size={16} />
            Simple & Transparent Pricing
          </span>

          <h1 className="mt-5 text-3xl font-extrabold text-slate-900 min-[400px]:text-4xl sm:text-5xl">
            Choose Your Perfect Plan
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Start for free and upgrade to Pro when you need more
            opportunities with MentorLagbe.
          </p>
        </div>

        {!isPending && session && (
          <div className="mx-auto mb-8 max-w-2xl rounded-xl border border-blue-200 bg-blue-50 p-4 text-center">
            <p className="text-sm text-blue-800">
              Logged in as{" "}
              <strong>{session.user.name}</strong>
              {" "}({role}) · Current plan:{" "}
              <strong className="uppercase">{plan}</strong>
            </p>
          </div>
        )}

        {error && (
          <div className="alert alert-error mx-auto mb-6 max-w-2xl">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2">

          {/* Free Plan */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">

            <h2 className="text-4xl font-extrabold text-slate-900 sm:text-5xl">
              Free Plan
            </h2>

            <p className="mt-2 text-slate-500">
              Get started with the essential features.
            </p>

            <div className="my-7">
              <span className="text-5xl font-extrabold text-slate-900">
                $0
              </span>
              <span className="text-slate-500"> / forever</span>
            </div>

            <ul className="space-y-4">
              {freeFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <Check className="mt-0.5 text-green-600" size={19} />
                  <span className="text-sm text-slate-700">{feature}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <Link
                href={session ? "/dashboard/profile" : "/sign-up"}
                className="btn btn-outline w-full"
              >
                {plan === "free" && session
                  ? "Current Plan"
                  : "Get Started"}
              </Link>
            </div>
          </div>

          {/* Pro Plan */}
          <div className="relative rounded-2xl border-2 border-blue-600 bg-white p-5 shadow-xl sm:p-8">

            <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-blue-600 px-4 py-2 text-[11px] font-bold text-white sm:-top-4 sm:px-5 sm:text-xs">
              RECOMMENDED
            </div>

            <div className="flex items-center gap-2">
              <Crown className="text-blue-600" size={25} />
              <h2 className="text-4xl font-extrabold text-slate-900 sm:text-5xl">
                Pro Plan
              </h2>
            </div>

            <p className="mt-2 text-slate-500">
              Unlock more opportunities with premium access.
            </p>

            <div className="my-7">
              <span className="text-5xl font-extrabold text-slate-900">
                ${price}
              </span>
              <span className="text-slate-500"> / one-time</span>
            </div>

            <p className="mb-5 rounded-lg bg-blue-50 p-3 text-sm text-blue-800">
              {role === "tutor"
                ? "Special pricing for Tutor Pro membership."
                : "Special pricing for Student Pro membership."}
            </p>

            <ul className="space-y-4">
              {proFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <Check className="mt-0.5 text-green-600" size={19} />
                  <span className="text-sm text-slate-700">{feature}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <button
                onClick={handleUpgrade}
                disabled={loading || isPending || plan === "pro"}
                className="btn btn-primary w-full gap-2"
              >
                {loading ? (
                  <span className="loading loading-spinner loading-sm" />
                ) : (
                  <ArrowRight size={18} />
                )}

                {plan === "pro"
                  ? "Already Pro"
                  : loading
                    ? "Redirecting..."
                    : "Upgrade to Pro"}
              </button>
            </div>

          </div>
        </div>

        <p className="mt-10 text-center text-sm text-slate-500">
          Secure payment powered by Stripe.
        </p>

      </div>
    </main>
  );
}
