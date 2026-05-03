import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pricing — Social Replies",
  description:
    "Simple, transparent pricing for every team size. Start free, upgrade when you're ready.",
};

const tiers = [
  {
    name: "Starter",
    price: 29,
    description: "Perfect for solo creators getting started with AI replies.",
    popular: false,
    features: [
      "1 Instagram account",
      "500 AI replies / month",
      "Manual approval only",
      "Email support",
      "Dashboard access",
      "Arabic & English support",
    ],
    cta: "Start Free Trial",
    href: "/contact",
  },
  {
    name: "Pro",
    price: 79,
    description: "The go-to plan for growing brands and active communities.",
    popular: true,
    features: [
      "3 Instagram accounts",
      "2,500 AI replies / month",
      "Auto-reply mode",
      "Learning system (voice training)",
      "Priority support",
      "Dashboard access",
      "Arabic & English support",
      "Analytics overview",
    ],
    cta: "Start Free Trial",
    href: "/contact",
  },
  {
    name: "Business",
    price: 199,
    description: "Full power for agencies and high-volume operations.",
    popular: false,
    features: [
      "Unlimited Instagram accounts",
      "10,000 AI replies / month",
      "Custom AI training",
      "API access",
      "Dedicated account manager",
      "SLA & uptime guarantee",
      "Arabic & English support",
      "Advanced analytics",
    ],
    cta: "Contact Sales",
    href: "/contact",
  },
];

export default function PricingPage() {
  return (
    <div className="bg-[#F8FAFC]">
      {/* Header */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
            Simple, transparent pricing
          </h1>
          <p className="mt-5 text-lg text-slate-500">
            Start with a free trial. No credit card required. Upgrade or cancel
            anytime.
          </p>
        </div>
      </section>

      {/* Pricing cards */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative flex flex-col rounded-2xl border bg-white shadow-sm transition-shadow hover:shadow-md ${
                tier.popular
                  ? "border-[#6366F1] ring-2 ring-[#6366F1]"
                  : "border-slate-200"
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[#6366F1] to-[#EC4899] px-4 py-1 text-xs font-bold uppercase tracking-widest text-white shadow">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="p-7 pb-6">
                <h2 className="text-base font-bold text-[#0F172A]">{tier.name}</h2>
                <p className="mt-1 text-sm text-slate-500">{tier.description}</p>

                <div className="mt-6 flex items-end gap-1">
                  <span className="text-4xl font-extrabold tracking-tight text-[#0F172A]">
                    ${tier.price}
                  </span>
                  <span className="mb-1 text-sm font-medium text-slate-400">/mo</span>
                </div>

                <Link
                  href={tier.href}
                  className={`mt-6 block w-full rounded-xl py-3 text-center text-sm font-bold transition-colors ${
                    tier.popular
                      ? "bg-[#6366F1] text-white shadow-md shadow-indigo-200 hover:bg-indigo-600"
                      : "border border-slate-200 bg-white text-[#0F172A] hover:border-indigo-300 hover:text-[#6366F1]"
                  }`}
                >
                  {tier.cta}
                </Link>
              </div>

              <div className="border-t border-slate-100 px-7 py-6">
                <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400">
                  What&apos;s included
                </p>
                <ul className="flex flex-col gap-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <svg
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#6366F1]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm text-slate-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ strip */}
        <div className="mt-16 rounded-2xl border border-slate-200 bg-white px-8 py-8 text-center">
          <p className="text-sm font-medium text-slate-500">
            All plans include a{" "}
            <span className="font-bold text-[#0F172A]">14-day free trial</span> with
            50 AI replies. Questions?{" "}
            <Link
              href="/contact"
              className="font-semibold text-[#6366F1] hover:underline"
            >
              Talk to us
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
