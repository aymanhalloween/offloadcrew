"use client";

import { STEPS, BOOKING_URL } from "@/lib/constants";

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-[var(--color-bg-elevated)] py-[clamp(80px,12vh,160px)]"
    >
      <div className="w-full max-w-content mx-auto px-6 md:px-8">
        <p className="font-[family-name:var(--font-jetbrains-mono)] text-[0.8125rem] font-medium uppercase tracking-[0.06em] text-[var(--color-accent-text)] mb-5">
          How it works
        </p>
        <h2
          className="font-[family-name:var(--font-instrument-sans)] font-semibold tracking-[-0.025em] text-[var(--color-text-primary)] leading-[1.1] mb-16"
          style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
        >
          From first call to
          <br />
          full back-office in a week.
        </h2>

        <div className="grid md:grid-cols-2 gap-10 md:gap-x-16 md:gap-y-14">
          {STEPS.map((step) => (
            <div key={step.number} className="flex gap-6">
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-[2.5rem] font-medium leading-none text-[var(--color-accent)] opacity-60 select-none shrink-0">
                {step.number}
              </span>
              <div>
                <h3 className="font-[family-name:var(--font-instrument-sans)] text-[1.25rem] font-semibold tracking-[-0.01em] text-[var(--color-text-primary)] mb-2">
                  {step.title}
                </h3>
                <p className="text-[1rem] leading-[1.7] text-[var(--color-text-secondary)]">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 bg-[var(--color-accent)] text-[#0C0C0C] text-base font-semibold rounded-button hover:bg-[var(--color-accent-hover)] transition-all duration-[250ms] hover:-translate-y-[2px] hover:shadow-[0_4px_12px_rgba(197,113,10,0.2)]"
          >
            Book a Free Call
          </a>
        </div>
      </div>
    </section>
  );
}
