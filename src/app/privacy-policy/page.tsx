import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Social Replies",
  description:
    "How Social Replies collects, uses, and protects your data. Meta-compliant privacy policy.",
};

const sections = [
  { id: "overview", title: "Overview" },
  { id: "data-collected", title: "Data We Collect" },
  { id: "how-we-use", title: "How We Use Instagram Data" },
  { id: "no-selling", title: "We Do Not Sell Your Data" },
  { id: "retention", title: "Data Retention" },
  { id: "ai-processing", title: "AI Processing" },
  { id: "user-rights", title: "Your Rights (GDPR & CCPA)" },
  { id: "deletion", title: "Data Deletion Request" },
  { id: "security", title: "Security" },
  { id: "children", title: "Children's Privacy" },
  { id: "changes", title: "Changes to This Policy" },
  { id: "contact", title: "Contact" },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#F8FAFC] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-[260px_1fr] lg:gap-16">

          {/* Sticky TOC */}
          <aside className="mb-12 lg:mb-0">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400">
                Contents
              </p>
              <nav aria-label="Privacy policy sections">
                <ul className="flex flex-col gap-1">
                  {sections.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="block rounded-lg px-3 py-1.5 text-sm text-slate-600 hover:bg-indigo-50 hover:text-[#6366F1] transition-colors"
                      >
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>

          {/* Content */}
          <article className="rounded-2xl border border-slate-200 bg-white px-8 py-10 shadow-sm sm:px-12">
            <header className="mb-10 border-b border-slate-100 pb-8">
              <h1 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                Privacy Policy
              </h1>
              <p className="mt-3 text-sm text-slate-400">
                Last updated: <time dateTime="2026-05">May 2026</time>
              </p>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                Social Replies (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) is
                committed to protecting your privacy and complying with all applicable
                data protection laws, including the EU General Data Protection
                Regulation (GDPR), the California Consumer Privacy Act (CCPA), and
                Meta&apos;s Platform Terms.
              </p>
            </header>

            <div className="prose-custom space-y-12 text-slate-600">

              {/* 1 */}
              <section id="overview">
                <h2 className="mb-3 text-xl font-bold text-[#0F172A]">1. Overview</h2>
                <p className="text-sm leading-relaxed">
                  Social Replies is an AI-powered service that drafts responses to
                  Instagram Direct Messages on your behalf. We access your Instagram
                  messages solely to provide this functionality. This policy explains
                  what data we collect, how we use it, and the controls you have over it.
                </p>
              </section>

              {/* 2 */}
              <section id="data-collected">
                <h2 className="mb-3 text-xl font-bold text-[#0F172A]">2. Data We Collect</h2>
                <p className="mb-3 text-sm leading-relaxed">
                  We collect only the minimum data necessary to operate the service:
                </p>
                <ul className="list-none space-y-3">
                  {[
                    {
                      title: "Instagram Messages",
                      body: "The text content of incoming Direct Messages sent to your connected Instagram Business account, and the AI-drafted reply text we generate.",
                    },
                    {
                      title: "Instagram Profile Basics",
                      body: "Your Instagram username, profile name, and account ID — used to identify your account within our platform.",
                    },
                    {
                      title: "Account Information",
                      body: "Your name, email address, and billing information collected when you register for Social Replies.",
                    },
                    {
                      title: "Usage Data",
                      body: "Aggregated, anonymised metrics such as number of replies drafted and approved — used solely to improve the service.",
                    },
                  ].map((item) => (
                    <li key={item.title} className="flex gap-3 text-sm">
                      <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-[#6366F1]" aria-hidden="true" />
                      <span>
                        <strong className="font-semibold text-[#0F172A]">{item.title}:</strong>{" "}
                        {item.body}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 3 */}
              <section id="how-we-use">
                <h2 className="mb-3 text-xl font-bold text-[#0F172A]">3. How We Use Instagram Data</h2>
                <div className="rounded-xl border border-indigo-100 bg-indigo-50 px-5 py-4 text-sm font-semibold text-[#6366F1] mb-4">
                  We use Instagram message data for one purpose only: to draft AI-suggested
                  replies for your review. Nothing else.
                </div>
                <p className="text-sm leading-relaxed mb-3">
                  Specifically, we use the content of incoming DMs to:
                </p>
                <ul className="list-none space-y-2">
                  {[
                    "Generate a contextually relevant AI reply draft.",
                    "Display the conversation thread in your Social Replies dashboard.",
                    "Learn your preferred reply style after you approve examples (voice training feature).",
                  ].map((item) => (
                    <li key={item} className="flex gap-3 text-sm">
                      <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-[#6366F1]" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm leading-relaxed">
                  We do <strong className="font-semibold text-[#0F172A]">not</strong> use
                  Instagram data for advertising, profiling, market research, or any
                  purpose unrelated to drafting your replies.
                </p>
              </section>

              {/* 4 */}
              <section id="no-selling">
                <h2 className="mb-3 text-xl font-bold text-[#0F172A]">4. We Do Not Sell Your Data</h2>
                <p className="text-sm leading-relaxed">
                  We do <strong className="font-semibold text-[#0F172A]">not</strong> sell,
                  rent, trade, share, or transfer your Instagram data — or any personal
                  data — to any third party for their independent use. This includes data
                  brokers, advertisers, analytics companies, and any other commercial
                  third parties.
                </p>
                <p className="mt-3 text-sm leading-relaxed">
                  The only third-party processor that touches Instagram message content
                  is the Anthropic Claude API, used strictly to generate reply drafts
                  (see Section 6).
                </p>
              </section>

              {/* 5 */}
              <section id="retention">
                <h2 className="mb-3 text-xl font-bold text-[#0F172A]">5. Data Retention</h2>
                <ul className="list-none space-y-3 text-sm">
                  {[
                    {
                      title: "Instagram messages",
                      body: "Stored for 30 days, then automatically and permanently deleted from our systems.",
                    },
                    {
                      title: "Approved reply examples",
                      body: "Retained for as long as your account is active to maintain your trained voice profile. Deleted immediately upon account closure or your request.",
                    },
                    {
                      title: "Account data",
                      body: "Retained while your account is active and for 30 days after closure for legal and billing purposes, then permanently deleted.",
                    },
                    {
                      title: "Billing records",
                      body: "Retained for 7 years as required by applicable law.",
                    },
                  ].map((item) => (
                    <li key={item.title} className="flex gap-3">
                      <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-[#6366F1]" aria-hidden="true" />
                      <span>
                        <strong className="font-semibold text-[#0F172A]">{item.title}:</strong>{" "}
                        {item.body}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 6 */}
              <section id="ai-processing">
                <h2 className="mb-3 text-xl font-bold text-[#0F172A]">6. AI Processing</h2>
                <p className="text-sm leading-relaxed mb-3">
                  Reply drafts are generated using the{" "}
                  <strong className="font-semibold text-[#0F172A]">Anthropic Claude API</strong>.
                  When a new DM arrives, the message text is sent to Anthropic&apos;s API
                  to produce a draft reply. Please note:
                </p>
                <ul className="list-none space-y-2 text-sm">
                  {[
                    "Anthropic does not use your messages to train its models.",
                    "Message content is transmitted over encrypted TLS connections.",
                    "No Instagram data is stored by Anthropic beyond the duration of a single API call.",
                    "We do not use any AI provider that trains on user data without explicit consent.",
                  ].map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-[#6366F1]" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              {/* 7 */}
              <section id="user-rights">
                <h2 className="mb-3 text-xl font-bold text-[#0F172A]">7. Your Rights (GDPR &amp; CCPA)</h2>
                <p className="mb-3 text-sm leading-relaxed">
                  Depending on your jurisdiction, you have the following rights over
                  your personal data:
                </p>
                <ul className="list-none space-y-2 text-sm">
                  {[
                    { title: "Access", body: "Request a copy of all personal data we hold about you." },
                    { title: "Rectification", body: "Ask us to correct inaccurate or incomplete data." },
                    { title: "Erasure", body: "Request deletion of your personal data (see Section 8)." },
                    { title: "Portability", body: "Receive your data in a structured, machine-readable format." },
                    { title: "Restriction", body: "Ask us to restrict processing of your data in certain circumstances." },
                    { title: "Objection", body: "Object to processing based on legitimate interests." },
                    { title: "Non-discrimination", body: "(CCPA) We will not discriminate against you for exercising your privacy rights." },
                  ].map((item) => (
                    <li key={item.title} className="flex gap-3">
                      <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-[#6366F1]" aria-hidden="true" />
                      <span>
                        <strong className="font-semibold text-[#0F172A]">{item.title}:</strong>{" "}
                        {item.body}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm leading-relaxed">
                  To exercise any of these rights, email{" "}
                  <a href="mailto:privacy@socialreplies.app" className="font-medium text-[#6366F1] hover:underline">
                    privacy@socialreplies.app
                  </a>
                  . We will respond within 30 days.
                </p>
              </section>

              {/* 8 */}
              <section id="deletion">
                <h2 className="mb-3 text-xl font-bold text-[#0F172A]">8. Data Deletion Request</h2>
                <p className="mb-4 text-sm leading-relaxed">
                  You can request complete deletion of your data at any time. Here is
                  exactly how:
                </p>
                <ol className="list-none space-y-4 text-sm">
                  {[
                    {
                      step: "1",
                      title: "Email us",
                      body: 'Send a deletion request to privacy@socialreplies.app with the subject line "Data Deletion Request" and include the email address associated with your account.',
                    },
                    {
                      step: "2",
                      title: "Identity verification",
                      body: "We will verify your identity within 2 business days to protect against unauthorized deletion requests.",
                    },
                    {
                      step: "3",
                      title: "Deletion executed",
                      body: "Within 7 business days of verification, all your Instagram message data, voice training examples, and account data will be permanently deleted from our systems and backups.",
                    },
                    {
                      step: "4",
                      title: "Confirmation",
                      body: "We will email you a deletion confirmation once complete.",
                    },
                  ].map((item) => (
                    <li key={item.step} className="flex gap-4">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#6366F1] text-xs font-bold text-white">
                        {item.step}
                      </span>
                      <span>
                        <strong className="font-semibold text-[#0F172A]">{item.title}:</strong>{" "}
                        {item.body}
                      </span>
                    </li>
                  ))}
                </ol>
                <p className="mt-4 text-sm text-slate-500">
                  Note: Billing records required by law (7 years) are excluded from
                  personal-data deletion but are kept isolated from all other data.
                </p>
              </section>

              {/* 9 */}
              <section id="security">
                <h2 className="mb-3 text-xl font-bold text-[#0F172A]">9. Security</h2>
                <p className="text-sm leading-relaxed">
                  We use industry-standard measures to protect your data: TLS 1.2+
                  encryption in transit, AES-256 encryption at rest, access controls
                  limited to authorised personnel, and regular security reviews. No
                  method of transmission over the internet is 100% secure; in the event
                  of a data breach that affects your rights, we will notify you within
                  72 hours as required by GDPR.
                </p>
              </section>

              {/* 10 */}
              <section id="children">
                <h2 className="mb-3 text-xl font-bold text-[#0F172A]">10. Children&apos;s Privacy</h2>
                <p className="text-sm leading-relaxed">
                  Social Replies is not intended for users under the age of 18. We do
                  not knowingly collect personal data from minors. If you believe we
                  have inadvertently collected data from a minor, contact us immediately
                  at{" "}
                  <a href="mailto:privacy@socialreplies.app" className="font-medium text-[#6366F1] hover:underline">
                    privacy@socialreplies.app
                  </a>{" "}
                  and we will delete it promptly.
                </p>
              </section>

              {/* 11 */}
              <section id="changes">
                <h2 className="mb-3 text-xl font-bold text-[#0F172A]">11. Changes to This Policy</h2>
                <p className="text-sm leading-relaxed">
                  We may update this policy from time to time. When we do, we will
                  revise the &ldquo;Last updated&rdquo; date at the top and, for
                  material changes, notify you by email. Continued use of the service
                  after the effective date constitutes acceptance of the revised policy.
                </p>
              </section>

              {/* 12 */}
              <section id="contact">
                <h2 className="mb-3 text-xl font-bold text-[#0F172A]">12. Contact</h2>
                <p className="text-sm leading-relaxed">
                  For any privacy-related questions, rights requests, or concerns:
                </p>
                <address className="mt-3 not-italic text-sm text-slate-600 space-y-1">
                  <p>
                    <strong className="font-semibold text-[#0F172A]">Social Replies</strong>
                  </p>
                  <p>
                    Email:{" "}
                    <a href="mailto:privacy@socialreplies.app" className="font-medium text-[#6366F1] hover:underline">
                      privacy@socialreplies.app
                    </a>
                  </p>
                </address>
              </section>

            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
