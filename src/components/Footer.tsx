import Link from "next/link";

export default function Footer() {
  const year = 2026;

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          {/* Brand */}
          <div className="flex flex-col gap-3">
            <Link href="/" className="flex items-center gap-2">
              <span className="inline-block h-6 w-6 rounded-md bg-gradient-to-br from-[#6366F1] to-[#EC4899]" aria-hidden="true" />
              <span className="text-base font-bold text-[#0F172A]">Social Replies</span>
            </Link>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xs">
              AI that replies to your Instagram DMs — like you would, but faster.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
              Product
            </h3>
            <ul className="flex flex-col gap-2">
              <li>
                <Link href="/#features" className="text-sm text-slate-600 hover:text-[#6366F1] transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-sm text-slate-600 hover:text-[#6366F1] transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-slate-600 hover:text-[#6366F1] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
              Legal
            </h3>
            <ul className="flex flex-col gap-2">
              <li>
                <Link href="/privacy-policy" className="text-sm text-slate-600 hover:text-[#6366F1] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="text-sm text-slate-600 hover:text-[#6366F1] transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6 flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
          <p className="text-xs text-slate-400">
            © {year} Social Replies. All rights reserved.
          </p>
          <p className="text-xs text-slate-400">
            Made for Instagram creators &amp; businesses
          </p>
        </div>
      </div>
    </footer>
  );
}
