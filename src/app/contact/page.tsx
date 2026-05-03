import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact — Social Replies",
  description:
    "Get in touch with the Social Replies team. We respond within 24 hours.",
};

const contactDetails = [
  {
    label: "Email",
    value: "support@socialreplies.app",
    href: "mailto:support@socialreplies.app",
    icon: (
      <svg className="h-5 w-5 text-[#6366F1]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: "Response time",
    value: "Within 24 hours",
    href: null,
    icon: (
      <svg className="h-5 w-5 text-[#6366F1]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    label: "Privacy inquiries",
    value: "privacy@socialreplies.app",
    href: "mailto:privacy@socialreplies.app",
    icon: (
      <svg className="h-5 w-5 text-[#6366F1]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
];

export default function ContactPage() {
  return (
    <div className="bg-[#F8FAFC] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-12 max-w-xl">
          <h1 className="text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
            Get in touch
          </h1>
          <p className="mt-4 text-lg text-slate-500">
            Have a question, a sales inquiry, or need help getting set up?
            We&apos;re here.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          {/* Form */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
              <ContactForm />
            </div>
          </div>

          {/* Sidebar */}
          <aside className="flex flex-col gap-6">
            {contactDetails.map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50">
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="mt-0.5 block text-sm font-medium text-[#0F172A] hover:text-[#6366F1] transition-colors"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-0.5 text-sm font-medium text-[#0F172A]">
                      {item.value}
                    </p>
                  )}
                </div>
              </div>
            ))}

            {/* Extra note */}
            <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-6">
              <p className="text-sm font-semibold text-[#6366F1]">
                Looking for pricing?
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Check our{" "}
                <a href="/pricing" className="font-medium text-[#6366F1] hover:underline">
                  pricing page
                </a>{" "}
                for plan details and to start your free trial.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
