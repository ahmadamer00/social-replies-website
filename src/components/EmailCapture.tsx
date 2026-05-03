"use client";

import { useState } from "react";

export default function EmailCapture() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (email) setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-2 py-2">
        <div className="flex items-center gap-2 text-white">
          <svg className="h-5 w-5 text-green-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          <span className="text-base font-semibold">You&apos;re on the list!</span>
        </div>
        <p className="text-indigo-200 text-sm">We&apos;ll reach out to {email} soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
      <label htmlFor="cta-email" className="sr-only">Email address</label>
      <input
        id="cta-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        className="flex-1 rounded-xl border border-indigo-300 bg-white/10 px-4 py-3 text-sm text-white placeholder-indigo-300 backdrop-blur-sm outline-none focus:border-white focus:ring-2 focus:ring-white/30 transition"
      />
      <button
        type="submit"
        className="rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#6366F1] hover:bg-indigo-50 transition-colors shadow-md whitespace-nowrap"
      >
        Start Free Trial
      </button>
    </form>
  );
}
