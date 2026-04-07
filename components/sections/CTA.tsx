"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BOOKING_URL } from "@/lib/constants";

const ease = [0.22, 1, 0.36, 1] as const;

export default function CTA() {
  return (
    <section className="relative bg-[var(--color-dark-bg)] py-[clamp(100px,16vh,200px)] overflow-hidden">
      <Image
        src="/images/concrete-warm.jpg"
        alt=""
        fill
        className="object-cover opacity-[0.03] pointer-events-none mix-blend-overlay"
        sizes="100vw"
        quality={60}
      />
      <div className="relative w-full max-w-content mx-auto px-6 md:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease }}
          className="font-[family-name:var(--font-instrument-sans)] font-normal tracking-[-0.025em] text-[var(--color-dark-text)] leading-[1.15] mb-8"
          style={{ fontSize: "clamp(2.25rem, 5vw, 4rem)" }}
        >
          Your evenings back.
          <br />
          Your weekends back.
          <br />
          Your business moving forward.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease, delay: 0.15 }}
          className="text-[1.125rem] leading-[1.7] text-[var(--color-dark-text)] opacity-70 max-w-[480px] mx-auto mb-10"
        >
          Book a free call. We&rsquo;ll send you 4 candidates matched to your
          business within a week. No cost. No commitment.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease, delay: 0.3 }}
        >
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-10 py-4.5 bg-[var(--color-accent)] text-[#0C0C0C] text-[1.0625rem] font-semibold rounded-button hover:bg-[var(--color-accent-hover)] transition-all duration-[250ms] hover:-translate-y-[2px] hover:shadow-[0_8px_24px_rgba(197,113,10,0.25)]"
          >
            Book Your Free Call
          </a>
        </motion.div>
      </div>
    </section>
  );
}
