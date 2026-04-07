"use client";

import { motion } from "framer-motion";
import { BOOKING_URL } from "@/lib/constants";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center bg-[var(--color-bg)] pt-[72px]">
      <div className="w-full max-w-content mx-auto px-6 md:px-8 py-16 md:py-0">
        <div className="grid md:grid-cols-[1fr_auto] gap-12 md:gap-20 items-end">
          {/* Left — main content */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease, delay: 0 }}
              className="font-[family-name:var(--font-jetbrains-mono)] text-[0.8125rem] font-medium uppercase tracking-[0.06em] text-[var(--color-accent-text)] mb-6"
            >
              Back-office staffing for contractors
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, ease, delay: 0.1 }}
              className="font-[family-name:var(--font-instrument-sans)] font-semibold tracking-[-0.03em] text-[var(--color-text-primary)] leading-[1.05] mb-7"
              style={{
                fontSize: "clamp(3rem, 6vw, 5.5rem)",
              }}
            >
              Stop doing your own
              <br />
              invoices at midnight.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease, delay: 0.3 }}
              className="text-[1.125rem] leading-[1.7] text-[var(--color-text-secondary)] max-w-[520px] mb-9"
            >
              We match contractors with a dedicated back-office assistant who
              handles permits, invoicing, scheduling, and the hundred other things
              eating your evenings&nbsp;&mdash; starting at $1,200/month.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease, delay: 0.5 }}
            >
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-8 py-4 bg-[var(--color-accent)] text-[#0C0C0C] text-base font-semibold rounded-button hover:bg-[var(--color-accent-hover)] transition-all duration-[250ms] hover:-translate-y-[2px] hover:shadow-[0_4px_12px_rgba(197,113,10,0.2)]"
              >
                Book a Free Call
              </a>

              <p className="mt-5 font-[family-name:var(--font-jetbrains-mono)] text-[0.8125rem] text-[var(--color-text-tertiary)]">
                4 candidates. 1 week. No upfront cost.
              </p>
            </motion.div>
          </div>

          {/* Right — proof points, quiet and typographic */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease, delay: 0.7 }}
            className="hidden md:flex flex-col gap-10 pb-4"
          >
            <div>
              <p
                className="font-[family-name:var(--font-instrument-sans)] font-bold tracking-[-0.02em] text-[var(--color-text-primary)]"
                style={{ fontSize: "clamp(2.5rem, 4vw, 3.5rem)" }}
              >
                40+
              </p>
              <p className="font-[family-name:var(--font-jetbrains-mono)] text-[0.75rem] font-medium uppercase tracking-[0.06em] text-[var(--color-text-tertiary)] mt-1">
                Hours saved per month
              </p>
            </div>
            <div>
              <p
                className="font-[family-name:var(--font-instrument-sans)] font-bold tracking-[-0.02em] text-[var(--color-text-primary)]"
                style={{ fontSize: "clamp(2.5rem, 4vw, 3.5rem)" }}
              >
                60&ndash;80%
              </p>
              <p className="font-[family-name:var(--font-jetbrains-mono)] text-[0.75rem] font-medium uppercase tracking-[0.06em] text-[var(--color-text-tertiary)] mt-1">
                Less than in-house admin
              </p>
            </div>
            <div>
              <p
                className="font-[family-name:var(--font-instrument-sans)] font-bold tracking-[-0.02em] text-[var(--color-accent)]"
                style={{ fontSize: "clamp(2.5rem, 4vw, 3.5rem)" }}
              >
                &lt;1 week
              </p>
              <p className="font-[family-name:var(--font-jetbrains-mono)] text-[0.75rem] font-medium uppercase tracking-[0.06em] text-[var(--color-text-tertiary)] mt-1">
                To your first candidates
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
