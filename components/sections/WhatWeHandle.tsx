"use client";

import { TASKS_COL_1, TASKS_COL_2, TASKS_KICKER } from "@/lib/constants";

export default function WhatWeHandle() {
  return (
    <section className="bg-[var(--color-bg)] py-[clamp(80px,12vh,160px)]">
      <div className="w-full max-w-content mx-auto px-6 md:px-8">
        <div className="grid md:grid-cols-[0.85fr_1fr] gap-12 md:gap-20">
          {/* Left — headline */}
          <div>
            <p className="font-[family-name:var(--font-jetbrains-mono)] text-[0.8125rem] font-medium uppercase tracking-[0.06em] text-[var(--color-accent-text)] mb-5">
              What we handle
            </p>
            <h2
              className="font-[family-name:var(--font-instrument-sans)] font-semibold tracking-[-0.025em] text-[var(--color-text-primary)] leading-[1.1]"
              style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
            >
              One person.
              <br />
              Everything that isn&rsquo;t
              <br />
              the job site.
            </h2>
          </div>

          {/* Right — task list, no icons, no cards */}
          <div className="grid sm:grid-cols-2 gap-x-12 gap-y-0">
            <ul className="space-y-4">
              {TASKS_COL_1.map((task) => (
                <li
                  key={task}
                  className="text-[1.0625rem] leading-[1.6] text-[var(--color-text-primary)] font-medium"
                >
                  {task}
                </li>
              ))}
            </ul>

            <ul className="space-y-4 mt-4 sm:mt-0">
              {TASKS_COL_2.map((task) => (
                <li
                  key={task}
                  className="text-[1.0625rem] leading-[1.6] text-[var(--color-text-primary)] font-medium"
                >
                  {task}
                </li>
              ))}
              <li className="text-[1.0625rem] leading-[1.6] text-[var(--color-accent-text)] italic font-medium">
                {TASKS_KICKER}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
