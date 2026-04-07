"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FAQ_ITEMS } from "@/lib/constants";

function FAQItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-[var(--color-border)]">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between gap-4 py-6 text-left group"
      >
        <span className="text-[1.0625rem] font-medium text-[var(--color-text-primary)] leading-[1.5] group-hover:text-[var(--color-accent)] transition-colors">
          {question}
        </span>
        <span
          className={`shrink-0 mt-1 text-[1.25rem] text-[var(--color-text-tertiary)] transition-transform duration-300 ${
            open ? "rotate-45" : ""
          }`}
        >
          +
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-[1rem] leading-[1.7] text-[var(--color-text-secondary)] max-w-[640px]">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  return (
    <section
      id="faq"
      className="bg-[var(--color-bg-elevated)] py-[clamp(80px,12vh,160px)]"
    >
      <div className="w-full max-w-content mx-auto px-6 md:px-8">
        <div className="grid md:grid-cols-[0.4fr_1fr] gap-12 md:gap-20">
          {/* Left — headline */}
          <div>
            <p className="font-[family-name:var(--font-jetbrains-mono)] text-[0.8125rem] font-medium uppercase tracking-[0.06em] text-[var(--color-accent-text)] mb-5">
              FAQ
            </p>
            <h2
              className="font-[family-name:var(--font-instrument-sans)] font-semibold tracking-[-0.025em] text-[var(--color-text-primary)] leading-[1.1]"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              Questions you&rsquo;re probably asking.
            </h2>
          </div>

          {/* Right — accordion */}
          <div className="border-t border-[var(--color-border)]">
            {FAQ_ITEMS.map((item) => (
              <FAQItem
                key={item.question}
                question={item.question}
                answer={item.answer}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
