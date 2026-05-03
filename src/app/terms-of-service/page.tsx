import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — Social Replies",
  description:
    "Terms and conditions for using Social Replies. Please read before using the service.",
};

const sections = [
  { id: "acceptance", title: "Acceptance of Terms" },
  { id: "description", title: "Service Description" },
  { id: "eligibility", title: "Eligibility" },
  { id: "obligations", title: "User Obligations" },
  { id: "prohibited", title: "Prohibited Uses" },
  { id: "meta-compliance", title: "Meta Platform Compliance" },
  { id: "intellectual-property", title: "Intellectual Property" },
  { id: "termination", title: "Account Termination" },
  { id: "disclaimer", title: "Disclaimer of Warranties" },
  { id: "liability", title: "Limitation of Liability" },
  { id: "indemnification", title: "Indemnification" },
  { id: "governing-law", title: "Governing Law" },
  { id: "changes", title: "Changes to Terms" },
  { id: "contact", title: "Contact" },
];

export default function TermsOfServicePage() {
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
              <nav aria-label="Terms of service sections">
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
                Terms of Service
              </h1>
              <p className="mt-3 text-sm text-slate-400">
                Last updated: <time dateTime="2026-05">May 2026</time>
              </p>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                Please read these Terms of Service (&ldquo;Terms&rdquo;) carefully
                before using Social Replies. By accessing or using our service, you
                agree to be bound by these Terms.
              </p>
            </header>

            <div className="space-y-12 text-slate-600">

              {/* 1 */}
              <section id="acceptance">
                <h2 className="mb-3 text-xl font-bold text-[#0F172A]">1. Acceptance of Terms</h2>
                <p className="text-sm leading-relaxed">
                  By creating an account or otherwise using Social Replies (the
                  &ldquo;Service&rdquo;), you agree to these Terms and our{" "}
                  <a href="/privacy-policy" className="font-medium text-[#6366F1] hover:underline">
                    Privacy Policy
                  </a>
                  . If you do not agree, do not use the Service. If you are using the
                  Service on behalf of an organisation, you represent that you have
                  authority to bind that organisation to these Terms.
                </p>
              </section>

              {/* 2 */}
              <section id="description">
                <h2 className="mb-3 text-xl font-bold text-[#0F172A]">2. Service Description</h2>
                <p className="text-sm leading-relaxed">
                  Social Replies provides an AI-assisted platform that drafts responses
                  to Instagram Direct Messages on behalf of authorised users. The
                  Service connects to your Instagram Business account via Meta&apos;s
                  official API, reads incoming messages, generates reply drafts using
                  AI, and sends approved replies through your account. Features include
                  a message approval queue, a voice-training system, and an analytics
                  dashboard.
                </p>
              </section>

              {/* 3 */}
              <section id="eligibility">
                <h2 className="mb-3 text-xl font-bold text-[#0F172A]">3. Eligibility</h2>
                <p className="text-sm leading-relaxed">
                  You must be at least 18 years old to use the Service. By using Social
                  Replies, you represent that you meet this age requirement. The Service
                  is intended for businesses, creators, and professionals managing
                  Instagram Business accounts.
                </p>
              </section>

              {/* 4 */}
              <section id="obligations">
                <h2 className="mb-3 text-xl font-bold text-[#0F172A]">4. User Obligations</h2>
                <p className="mb-3 text-sm leading-relaxed">
                  You agree to:
                </p>
                <ul className="list-none space-y-2 text-sm">
                  {[
                    "Only connect Instagram accounts that you own or have explicit written authorisation to manage.",
                    "Maintain the security of your Social Replies account credentials.",
                    "Comply with Instagram's Community Guidelines and Meta's Platform Terms when using the Service.",
                    "Review AI-drafted replies before enabling auto-reply mode to ensure they accurately represent your brand.",
                    "Promptly notify us at legal@socialreplies.app of any unauthorised access to your account.",
                    "Keep your account and billing information accurate and up to date.",
                  ].map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-[#6366F1]" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              {/* 5 */}
              <section id="prohibited">
                <h2 className="mb-3 text-xl font-bold text-[#0F172A]">5. Prohibited Uses</h2>
                <p className="mb-3 text-sm leading-relaxed">
                  You must not use the Service to:
                </p>
                <ul className="list-none space-y-2 text-sm">
                  {[
                    "Send spam, bulk unsolicited messages, or any communication that violates anti-spam laws.",
                    "Harass, threaten, abuse, or intimidate any individual.",
                    "Operate or manage fake, impersonated, or unauthorised Instagram accounts.",
                    "Engage in any deceptive or misleading communication with end users.",
                    "Violate any applicable local, national, or international law or regulation.",
                    "Attempt to reverse-engineer, scrape, or extract data from our platform beyond normal use.",
                    "Resell or sublicence access to the Service without our written consent.",
                    "Use the Service in any way that could harm Social Replies, Meta, or third parties.",
                  ].map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-[#EC4899]" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              {/* 6 */}
              <section id="meta-compliance">
                <h2 className="mb-3 text-xl font-bold text-[#0F172A]">6. Meta Platform Compliance</h2>
                <div className="rounded-xl border border-indigo-100 bg-indigo-50 px-5 py-4 text-sm font-semibold text-[#6366F1] mb-4">
                  Social Replies operates in full compliance with Meta Platform Terms
                  and Instagram&apos;s API usage policies.
                </div>
                <p className="text-sm leading-relaxed mb-3">
                  Specifically:
                </p>
                <ul className="list-none space-y-2 text-sm">
                  {[
                    "We access Instagram data only through Meta's official Messenger API for Instagram.",
                    "We request only the permissions necessary to read and send messages on your behalf.",
                    "We do not scrape Instagram or access data outside of official API endpoints.",
                    "You remain the data controller for your Instagram account; we act solely as a data processor.",
                    "You are responsible for ensuring your use of the Service complies with Meta's terms applicable to your account.",
                  ].map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-[#6366F1]" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              {/* 7 */}
              <section id="intellectual-property">
                <h2 className="mb-3 text-xl font-bold text-[#0F172A]">7. Intellectual Property</h2>
                <p className="text-sm leading-relaxed mb-3">
                  The Social Replies platform, including its software, design, and
                  documentation, is owned by us and protected by applicable intellectual
                  property laws. You may not copy, modify, or distribute our platform
                  without written permission.
                </p>
                <p className="text-sm leading-relaxed">
                  You retain all rights to the content of your Instagram messages. By
                  using the Service, you grant us a limited, non-exclusive licence to
                  process your message content solely for the purpose of generating
                  reply drafts as described in our{" "}
                  <a href="/privacy-policy" className="font-medium text-[#6366F1] hover:underline">
                    Privacy Policy
                  </a>
                  .
                </p>
              </section>

              {/* 8 */}
              <section id="termination">
                <h2 className="mb-3 text-xl font-bold text-[#0F172A]">8. Account Termination</h2>
                <p className="text-sm leading-relaxed mb-3">
                  <strong className="font-semibold text-[#0F172A]">By you:</strong> You
                  may cancel your account at any time from your account settings or by
                  contacting us at{" "}
                  <a href="mailto:legal@socialreplies.app" className="font-medium text-[#6366F1] hover:underline">
                    legal@socialreplies.app
                  </a>
                  . Cancellation takes effect at the end of your current billing period.
                </p>
                <p className="text-sm leading-relaxed">
                  <strong className="font-semibold text-[#0F172A]">By us:</strong> We
                  reserve the right to suspend or terminate your account immediately,
                  without notice, if you violate these Terms, engage in prohibited
                  conduct, or if we are required to do so by law or a Meta policy
                  decision. We will endeavour to provide advance notice where reasonably
                  practicable. Upon termination, your data will be handled as described
                  in our Privacy Policy.
                </p>
              </section>

              {/* 9 */}
              <section id="disclaimer">
                <h2 className="mb-3 text-xl font-bold text-[#0F172A]">9. Disclaimer of Warranties</h2>
                <p className="text-sm leading-relaxed">
                  THE SERVICE IS PROVIDED &ldquo;AS IS&rdquo; AND &ldquo;AS
                  AVAILABLE&rdquo; WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED,
                  INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS
                  FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. We do not warrant
                  that the Service will be uninterrupted, error-free, or that AI-drafted
                  replies will be accurate or appropriate for every situation. You are
                  solely responsible for reviewing AI drafts before sending.
                </p>
              </section>

              {/* 10 */}
              <section id="liability">
                <h2 className="mb-3 text-xl font-bold text-[#0F172A]">10. Limitation of Liability</h2>
                <p className="text-sm leading-relaxed">
                  TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, SOCIAL REPLIES
                  SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL,
                  CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING LOSS OF PROFITS, DATA,
                  GOODWILL, OR BUSINESS INTERRUPTION, ARISING FROM YOUR USE OF OR
                  INABILITY TO USE THE SERVICE. OUR TOTAL LIABILITY TO YOU FOR ANY
                  CLAIM ARISING UNDER THESE TERMS SHALL NOT EXCEED THE AMOUNT YOU PAID
                  US IN THE THREE MONTHS PRECEDING THE CLAIM.
                </p>
              </section>

              {/* 11 */}
              <section id="indemnification">
                <h2 className="mb-3 text-xl font-bold text-[#0F172A]">11. Indemnification</h2>
                <p className="text-sm leading-relaxed">
                  You agree to indemnify and hold harmless Social Replies and its
                  officers, employees, and agents from any claims, damages, or expenses
                  (including reasonable legal fees) arising from your use of the
                  Service, your violation of these Terms, or your violation of any
                  third-party rights, including Meta&apos;s Platform Terms or Instagram
                  Community Guidelines.
                </p>
              </section>

              {/* 12 */}
              <section id="governing-law">
                <h2 className="mb-3 text-xl font-bold text-[#0F172A]">12. Governing Law</h2>
                <p className="text-sm leading-relaxed">
                  These Terms are governed by and construed in accordance with the laws
                  of the{" "}
                  <strong className="font-semibold text-[#0F172A]">
                    Hashemite Kingdom of Jordan
                  </strong>
                  , without regard to its conflict of law provisions. Any disputes
                  arising under these Terms shall be subject to the exclusive
                  jurisdiction of the courts of Jordan.
                </p>
              </section>

              {/* 13 */}
              <section id="changes">
                <h2 className="mb-3 text-xl font-bold text-[#0F172A]">13. Changes to Terms</h2>
                <p className="text-sm leading-relaxed">
                  We may update these Terms at any time. We will notify you of material
                  changes by email or via an in-app notice at least 14 days before the
                  changes take effect. Continued use of the Service after the effective
                  date constitutes acceptance of the revised Terms. If you do not
                  agree to the new Terms, you must stop using the Service and cancel
                  your account.
                </p>
              </section>

              {/* 14 */}
              <section id="contact">
                <h2 className="mb-3 text-xl font-bold text-[#0F172A]">14. Contact</h2>
                <p className="text-sm leading-relaxed">
                  For legal inquiries or questions about these Terms:
                </p>
                <address className="mt-3 not-italic text-sm text-slate-600 space-y-1">
                  <p>
                    <strong className="font-semibold text-[#0F172A]">Social Replies</strong>
                  </p>
                  <p>
                    Email:{" "}
                    <a href="mailto:legal@socialreplies.app" className="font-medium text-[#6366F1] hover:underline">
                      legal@socialreplies.app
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
