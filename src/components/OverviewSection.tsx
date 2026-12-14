import React from "react";
import { OVERVIEW_CONTENT } from "@/data/caseStudy";

function GoalIcon({ kind }: { kind: "catalog" | "compass" | "palette" }) {
  if (kind === "catalog") {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5 text-[#f59300]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
      </svg>
    );
  }
  if (kind === "compass") {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5 text-[#f59300]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 text-[#f59300]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
      <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
      <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
      <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
    </svg>
  );
}

export function OverviewSection() {
  return (
    <section aria-label="Ringkasan Proyek">
      {/* Top Light Grid Block */}
      <div className="bg-grid-pattern py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#121c2b]">
            {OVERVIEW_CONTENT.headline}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#526071]">
            {OVERVIEW_CONTENT.description}
          </p>

          <div className="mx-auto mt-10 grid max-w-xl grid-cols-1 gap-4 sm:grid-cols-2">
            {OVERVIEW_CONTENT.stats.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-[#e7dfd3] bg-white px-6 py-5 shadow-sm"
              >
                <p className="text-sm font-medium text-[#526071]">{item.label}</p>
                <p className="mt-1 text-xl font-bold text-[#121c2b]">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Dark Navy Split Block ("Kenapa Oleh-Oleh Madiun?" + "Design Goals") */}
      <div className="bg-[#121c2b] py-20 sm:py-24 text-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              {OVERVIEW_CONTENT.whyTitle}{" "}
              <span className="text-[#f59300]">{OVERVIEW_CONTENT.whyBrand}</span>
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#cbd5e1]">
              {OVERVIEW_CONTENT.whyParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#1a2638] p-7 sm:p-8 shadow-xl">
            <h3 className="text-xl font-bold text-white">Design Goals</h3>
            <ul className="mt-6 divide-y divide-white/10">
              {OVERVIEW_CONTENT.designGoals.map((goal) => (
                <li
                  key={goal.title}
                  className="flex items-start gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f59300]/15">
                    <GoalIcon kind={goal.icon} />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white">{goal.title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-[#cbd5e1]">
                      {goal.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
