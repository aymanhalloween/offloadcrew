"use client";

import { BOOKING_URL } from "@/lib/constants";

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="bg-[var(--color-bg)] py-[clamp(80px,12vh,160px)]"
    >
      <div className="w-full max-w-content mx-auto px-6 md:px-8">
        <div className="text-center mb-14">
          <p className="font-[family-name:var(--font-jetbrains-mono)] text-[0.8125rem] font-medium uppercase tracking-[0.06em] text-[var(--color-accent-text)] mb-5">
            Pricing
          </p>
          <h2
            className="font-[family-name:var(--font-instrument-sans)] font-semibold tracking-[-0.025em] text-[var(--color-text-primary)] leading-[1.1]"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
          >
            Less than your truck payment.
            <br />
            More valuable than your last hire.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-[820px] mx-auto">
          {/* Part-Time — recommended, thicker border */}
          <div className="bg-[var(--color-bg-elevated)] border-2 border-[var(--color-accent)] rounded-card p-8 md:p-10">
            <h3 className="font-[family-name:var(--font-instrument-sans)] text-[1.25rem] font-semibold tracking-[-0.01em] text-[var(--color-text-primary)] mb-3">
              Part-Time
            </h3>
            <div className="flex items-baseline gap-1.5 mb-5">
              <span
                className="font-[family-name:var(--font-instrument-sans)] font-bold tracking-[-0.02em] text-[var(--color-text-primary)]"
                style={{ fontSize: "clamp(2rem, 3vw, 2.75rem)" }}
              >
                $1,200&ndash;$1,500
              </span>
              <span className="text-[0.9375rem] text-[var(--color-text-tertiary)]">
                /month
              </span>
            </div>
            <p className="text-[1rem] leading-[1.7] text-[var(--color-text-secondary)] mb-7">
              20 hours a week of dedicated support. Your assistant handles
              invoicing, permits, scheduling, and whatever else is on your plate.
              Vetted for construction. Replaced if it&rsquo;s not the right fit.
              Start with a two-week trial before you commit to anything.
            </p>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-7 py-3.5 bg-[var(--color-accent)] text-[#0C0C0C] text-[0.9375rem] font-semibold rounded-button hover:bg-[var(--color-accent-hover)] transition-all duration-[250ms] hover:-translate-y-[1px]"
            >
              Book a Call
            </a>
          </div>

          {/* Full-Time */}
          <div className="bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-card p-8 md:p-10">
            <h3 className="font-[family-name:var(--font-instrument-sans)] text-[1.25rem] font-semibold tracking-[-0.01em] text-[var(--color-text-primary)] mb-3">
              Full-Time
            </h3>
            <div className="flex items-baseline gap-1.5 mb-5">
              <span
                className="font-[family-name:var(--font-instrument-sans)] font-bold tracking-[-0.02em] text-[var(--color-text-primary)]"
                style={{ fontSize: "clamp(2rem, 3vw, 2.75rem)" }}
              >
                $2,000&ndash;$2,500
              </span>
              <span className="text-[0.9375rem] text-[var(--color-text-tertiary)]">
                /month
              </span>
            </div>
            <p className="text-[1rem] leading-[1.7] text-[var(--color-text-secondary)] mb-7">
              40 hours a week. Full back-office coverage&nbsp;&mdash; estimating
              support, project coordination, bookkeeping, all of it. Everything
              in Part-Time, plus the bandwidth to handle complex, ongoing work.
            </p>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-7 py-3.5 border border-[var(--color-border)] text-[var(--color-text-primary)] text-[0.9375rem] font-semibold rounded-button hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-all duration-[250ms]"
            >
              Book a Call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
