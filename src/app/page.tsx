import Link from "next/link";
import EmailCapture from "@/components/EmailCapture";

const features = [
  {
    icon: "🤖",
    title: "AI-Drafted Replies",
    description:
      "Powered by advanced AI that crafts human-like responses tailored to every conversation.",
  },
  {
    icon: "✅",
    title: "Approval Workflow",
    description:
      "Every reply sits in your queue for review. Nothing sends without your sign-off.",
  },
  {
    icon: "📚",
    title: "Learns Your Voice",
    description:
      "After 10 approved examples, the AI reaches 80% confidence and can auto-reply in your tone.",
  },
  {
    icon: "🌍",
    title: "Arabic & English Support",
    description:
      "Full native RTL dashboard included — built for creators and businesses across the region.",
  },
  {
    icon: "🔒",
    title: "Secure & Compliant",
    description:
      "Meta-approved integration. Your messages stay yours — never sold, never shared.",
  },
  {
    icon: "⚡",
    title: "24/7 Coverage",
    description:
      "AI watches your inbox around the clock so no customer message goes unanswered.",
  },
];

const steps = [
  {
    number: "01",
    title: "Connect Instagram",
    description:
      "Link your Instagram Business account in seconds via the official Meta API.",
  },
  {
    number: "02",
    title: "Train the AI",
    description:
      "Point it at your past replies. Ten examples is all it needs to learn your style.",
  },
  {
    number: "03",
    title: "Approve & Send",
    description:
      "Review AI-drafted replies in your queue, or flip on auto-reply once confidence is high.",
  },
];

const screenshots = [
  {
    label: "Dashboard",
    from: "from-[#6366F1]",
    to: "to-[#818CF8]",
  },
  {
    label: "Approval Queue",
    from: "from-[#EC4899]",
    to: "to-[#F472B6]",
  },
  {
    label: "Analytics",
    from: "from-[#0F172A]",
    to: "to-[#334155]",
  },
];

export default function Home() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-white">
        {/* decorative blobs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-indigo-100 to-pink-100 opacity-60 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-20 -left-32 h-[400px] w-[400px] rounded-full bg-indigo-50 opacity-70 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-20 sm:px-6 sm:pb-32 sm:pt-28 lg:px-8">
          {/* pill badge */}
          <div className="mb-6 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-xs font-semibold text-[#6366F1]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6366F1]" aria-hidden="true" />
              Now in Early Access
            </span>
          </div>

          <h1 className="mx-auto max-w-3xl text-center text-4xl font-extrabold leading-tight tracking-tight text-[#0F172A] sm:text-5xl lg:text-6xl">
            Reply to every{" "}
            <span className="bg-gradient-to-r from-[#6366F1] to-[#EC4899] bg-clip-text text-transparent">
              Instagram DM.
            </span>
            <br />
            Even at 3 AM.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-relaxed text-slate-600">
            Social Replies uses AI to draft personalized responses to your
            Instagram messages. You approve, it sends. Train it once — it
            learns your voice forever.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/pricing"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-[#6366F1] px-8 text-sm font-bold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-600 transition-colors"
            >
              Start Free Trial
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-8 text-sm font-semibold text-slate-700 hover:border-indigo-300 hover:text-[#6366F1] transition-colors"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              See How It Works
            </a>
          </div>

          {/* social proof strip */}
          <p className="mt-10 text-center text-xs font-medium text-slate-400 tracking-wide uppercase">
            Built for Instagram Business · Meta Platform Compliant · Supports Arabic &amp; English
          </p>
        </div>
      </section>

      {/* ── Features ─────────────────────────────────────────── */}
      <section id="features" className="bg-[#F8FAFC] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              Everything you need to manage DMs at scale
            </h2>
            <p className="mt-4 text-lg text-slate-500">
              One inbox. One AI. Zero missed messages.
            </p>
          </div>

          <ul className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <li
                key={f.title}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-indigo-200 hover:shadow-md transition-all"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-2xl group-hover:bg-indigo-100 transition-colors">
                  {f.icon}
                </div>
                <h3 className="mb-2 text-base font-bold text-[#0F172A]">{f.title}</h3>
                <p className="text-sm leading-relaxed text-slate-500">{f.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── How It Works ─────────────────────────────────────── */}
      <section id="how-it-works" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              Up and running in three steps
            </h2>
            <p className="mt-4 text-lg text-slate-500">
              No technical setup. No API keys. Just connect and go.
            </p>
          </div>

          <ol className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.number} className="relative flex flex-col items-center text-center">
                {/* connector line between steps */}
                {i < steps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="absolute left-[calc(50%+3rem)] top-6 hidden h-px w-[calc(100%-6rem)] bg-gradient-to-r from-indigo-200 to-pink-200 md:block"
                  />
                )}
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#6366F1] to-[#EC4899] text-sm font-extrabold text-white shadow-md shadow-indigo-200">
                  {step.number}
                </div>
                <h3 className="mb-2 text-base font-bold text-[#0F172A]">{step.title}</h3>
                <p className="text-sm leading-relaxed text-slate-500 max-w-xs">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Screenshots ──────────────────────────────────────── */}
      <section className="bg-[#F8FAFC] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              Built for clarity
            </h2>
            <p className="mt-4 text-lg text-slate-500">
              A clean, focused interface designed to make approvals fast.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {screenshots.map((s) => (
              <div
                key={s.label}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-lg transition-shadow"
              >
                <div
                  className={`flex h-52 items-center justify-center bg-gradient-to-br ${s.from} ${s.to} sm:h-64`}
                  aria-label={`${s.label} screenshot placeholder`}
                >
                  <span className="text-xs font-semibold uppercase tracking-widest text-white/60">
                    Screenshot coming soon
                  </span>
                </div>
                <div className="px-5 py-4">
                  <p className="text-sm font-semibold text-[#0F172A]">{s.label}</p>
                  <p className="mt-0.5 text-xs text-slate-400">Social Replies dashboard</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Email CTA ─────────────────────────────────────────── */}
      <section className="bg-gradient-to-br from-[#6366F1] to-[#EC4899] py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Ready to never miss a DM again?
          </h2>
          <p className="mt-4 text-lg text-indigo-100">
            Join hundreds of creators and businesses already using Social Replies.
            Start free — no credit card required.
          </p>

          <div className="mt-10 flex justify-center">
            <EmailCapture />
          </div>

          <p className="mt-4 text-xs text-indigo-200">
            Free trial includes 50 AI replies. No credit card needed.
          </p>
        </div>
      </section>
    </>
  );
}
