import React from "react";
import { DEFINE_CONTENT } from "@/data/caseStudy";

export function DefineSection() {
  return (
    <section id="define" className="bg-[#fdf6e9] py-20 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#121c2b]">
            {DEFINE_CONTENT.title}
          </h2>
          <div className="section-underline" />
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#526071]">
            {DEFINE_CONTENT.subtitle}
          </p>
        </div>

        {/* 2-Column Problem Statement & HMW */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-[#e7dfd3] bg-white p-7 sm:p-8 shadow-sm">
            <h3 className="text-xl font-bold text-[#121c2b]">Problem Statement</h3>
            <blockquote className="mt-5 border-l-4 border-[#f59300] pl-4 font-serif text-base sm:text-lg leading-relaxed text-[#18202c]">
              {DEFINE_CONTENT.problemStatement}
            </blockquote>
          </div>

          <div className="rounded-3xl border border-[#e7dfd3] bg-white p-7 sm:p-8 shadow-sm">
            <h3 className="text-xl font-bold text-[#121c2b]">How Might We (HMW)</h3>
            <ol className="mt-5 space-y-3.5 text-sm sm:text-base text-[#18202c]">
              {DEFINE_CONTENT.hmwItems.map((item, idx) => (
                <li key={idx} className="flex gap-3 leading-relaxed">
                  <span className="font-bold text-[#b86600]">{idx + 1}.</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Full-Width Prioritas Masalah Card */}
        <div className="mt-6 rounded-3xl border border-[#e7dfd3] bg-white p-7 sm:p-8 shadow-sm">
          <h3 className="text-xl font-bold text-[#b86600]">Prioritas Masalah</h3>
          <p className="mt-2 text-sm sm:text-base text-[#526071]">
            {DEFINE_CONTENT.priorityIntro}
          </p>
          <p className="mt-5 text-sm font-bold text-[#121c2b]">Top Priorities:</p>
          <ul className="mt-3 space-y-2.5 text-sm sm:text-base text-[#18202c]">
            {DEFINE_CONTENT.topPriorities.map((priority) => (
              <li key={priority.label} className="leading-relaxed">
                • <strong className="text-[#121c2b]">{priority.label}:</strong>{" "}
                <span className="text-[#526071]">{priority.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
