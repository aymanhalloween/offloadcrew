"use client";

import { BOOKING_URL, NAV_LINKS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-bg)] border-t border-[var(--color-border)] py-12 md:py-16">
      <div className="w-full max-w-content mx-auto px-6 md:px-8">
        <div className="grid md:grid-cols-3 gap-8 items-start mb-12">
          {/* Left — Logo + tagline */}
          <div>
            <p className="font-[family-name:var(--font-instrument-sans)] text-[1.125rem] font-semibold tracking-[-0.02em] text-[var(--color-text-primary)] mb-2">
              OffloadCrew
            </p>
            <p className="text-[0.9375rem] text-[var(--color-text-tertiary)]">
              Permits. Invoices. Scheduling. Handled.
            </p>
          </div>

          {/* Center — Links */}
          <div className="flex flex-wrap gap-x-8 gap-y-3 md:justify-center">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[0.9375rem] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right — CTA */}
          <div className="md:text-right">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-2.5 bg-[var(--color-accent)] text-[#0C0C0C] text-[0.9375rem] font-semibold rounded-button hover:bg-[var(--color-accent-hover)] transition-all duration-[250ms] hover:-translate-y-[1px]"
            >
              Book a Call
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[var(--color-border)] pt-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
          <p className="text-[0.8125rem] text-[var(--color-text-tertiary)]">
            &copy; 2026 OffloadCrew. All rights reserved.
          </p>
          <div className="flex gap-6 text-[0.8125rem] text-[var(--color-text-tertiary)]">
            <a href="/legal#privacy" className="hover:text-[var(--color-text-secondary)] transition-colors">
              Privacy Policy
            </a>
            <a href="/legal#terms" className="hover:text-[var(--color-text-secondary)] transition-colors">
              Terms
            </a>
            <a href="/legal#refund" className="hover:text-[var(--color-text-secondary)] transition-colors">
              Refund Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
