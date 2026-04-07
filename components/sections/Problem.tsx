"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { WEEK_DAYS } from "@/lib/constants";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Problem() {
  return (
    <section className="relative bg-[var(--color-bg-elevated)] py-[clamp(80px,12vh,160px)] overflow-hidden">
      <Image
        src="/images/concrete-warm.jpg"
        alt=""
        fill
        className="object-cover opacity-[0.04] pointer-events-none"
        sizes="100vw"
        quality={60}
      />
      <div className="relative w-full max-w-content mx-auto px-6 md:px-8">
        <div className="grid md:grid-cols-[1fr_1.2fr] gap-12 md:gap-16">
          <div>
            <p className="font-[family-name:var(--font-jetbrains-mono)] text-[0.8125rem] font-medium uppercase tracking-[0.06em] text-[var(--color-accent-text)] mb-5">
              The problem
            </p>
            <h2
              className="font-[family-name:var(--font-instrument-sans)] font-semibold tracking-[-0.025em] text-[var(--color-text-primary)] leading-[1.1] mb-6"
              style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
            >
              You didn&rsquo;t start a company
              <br className="hidden md:block" /> to chase permit statuses.
            </h2>
            <p className="text-[1.125rem] leading-[1.7] text-[var(--color-text-secondary)] max-w-[440px]">
              You started this company to build things. But somewhere between the
              job site and QuickBooks, your week turned into this:
            </p>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={{
              visible: { transition: { staggerChildren: 0.08 } },
            }}
            className="relative pl-6 md:pl-8"
          >
            <div className="absolute left-0 top-2 bottom-2 w-[2px] bg-[var(--color-accent)] opacity-20 rounded-full" />

            {WEEK_DAYS.map((item) => (
              <motion.div
                key={item.day}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5, ease },
                  },
                }}
                className="relative mb-5 last:mb-0 pl-4 border-l-2 border-[var(--color-accent)] border-opacity-30 -ml-[1px]"
              >
                <p className="font-[family-name:var(--font-jetbrains-mono)] text-[0.8125rem] font-medium text-[var(--color-accent-text)] tracking-[0.02em] mb-1">
                  {item.day}
                </p>
                <p className="text-[1rem] leading-[1.6] text-[var(--color-text-secondary)]">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <p className="mt-14 text-[1.25rem] font-medium text-[var(--color-accent-text)] tracking-[-0.01em]">
          Sound familiar? That&rsquo;s who we built this for.
        </p>
      </div>
    </section>
  );
}
