import React from "react";
import { TEST_CONTENT } from "@/data/caseStudy";

export function TestSection() {
  return (
    <section id="test" className="bg-grid-pattern py-20 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#121c2b]">
            {TEST_CONTENT.title}
          </h2>
          <div className="section-underline" />
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#526071]">
            {TEST_CONTENT.subtitle}
          </p>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#18202c]">
            <strong>Contoh Task:</strong> {TEST_CONTENT.exampleTask}
          </p>
        </div>

        {/* Top 2-Column Grid: Left (Tester + Methods), Right (Task Results Table) */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl border border-[#e7dfd3] bg-white p-6 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#f59300] text-lg font-extrabold text-[#121c2b]">
                  RN
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#121c2b]">
                    {TEST_CONTENT.tester.name}
                  </h3>
                  <p className="text-sm text-[#526071]">{TEST_CONTENT.tester.role}</p>
                </div>
              </div>
              <p className="mt-4 font-serif text-sm italic leading-relaxed text-[#526071]">
                {TEST_CONTENT.tester.quote}
              </p>
            </div>

            <div className="rounded-3xl border border-[#e7dfd3] bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-[#121c2b]">Metode Testing</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {TEST_CONTENT.methods.map((item) => (
                  <li key={item.label} className="leading-relaxed">
                    <strong className="text-[#121c2b]">{item.label}:</strong>{" "}
                    <span className="text-[#526071]">{item.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl border border-[#e7dfd3] bg-white p-6 sm:p-7 shadow-sm">
            <h3 className="text-lg font-bold text-[#121c2b]">Hasil Pengujian Task</h3>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[460px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#e7dfd3] bg-[#fdf6e9] text-[#121c2b]">
                    <th className="rounded-l-xl px-4 py-3 font-bold">Task</th>
                    <th className="px-4 py-3 font-bold">Status</th>
                    <th className="rounded-r-xl px-4 py-3 font-bold">Catatan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e7dfd3]">
                  {TEST_CONTENT.taskResults.map((row) => (
                    <tr key={row.task}>
                      <td className="px-4 py-3.5 font-semibold text-[#121c2b]">
                        {row.task}
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="inline-flex items-center gap-1.5 font-bold text-[#15803d]">
                          <svg
                            viewBox="0 0 20 20"
                            className="h-4 w-4 shrink-0"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.704 5.29a1 1 0 0 1 .006 1.414l-7.25 7.3a1 1 0 0 1-1.42 0L3.29 9.254a1 1 0 1 1 1.414-1.414l4.043 4.043 6.543-6.588a1 1 0 0 1 1.414-.005Z"
                              clipRule="evenodd"
                            />
                          </svg>
                          {row.status}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-[#526071] leading-relaxed">
                        {row.note}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Bottom 2-Column Grid: Feedback Pengguna & Hasil Perbaikan */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-[#e7dfd3] bg-white p-7 shadow-sm">
            <h3 className="text-xl font-bold text-[#b86600]">Feedback Pengguna</h3>
            <div className="mt-4 space-y-4 text-sm">
              {TEST_CONTENT.feedback.map((item) => (
                <div key={item.question}>
                  <p className="font-bold text-[#121c2b]">{item.question}</p>
                  <p className="mt-1 border-l-3 border-[#f59300] pl-3 text-[#526071] leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[#e7dfd3] bg-white p-7 shadow-sm">
            <h3 className="text-xl font-bold text-[#b86600]">
              Hasil &amp; Perbaikan (Improvement)
            </h3>
            <div className="mt-4 space-y-4 text-sm">
              <div>
                <p className="font-bold text-[#121c2b]">Before</p>
                <p className="mt-1 text-[#526071] leading-relaxed">
                  {TEST_CONTENT.improvements.before}
                </p>
              </div>
              <div className="border-t border-[#e7dfd3] pt-3">
                <p className="font-bold text-[#15803d]">After</p>
                <p className="mt-1 text-[#18202c] leading-relaxed">
                  {TEST_CONTENT.improvements.after}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Kesimpulan Callout */}
        <div className="mt-6 rounded-3xl border border-[#f59300]/40 bg-[#fdf6e9] p-7 sm:p-8">
          <h3 className="text-lg font-bold text-[#b86600]">Kesimpulan</h3>
          <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#18202c]">
            {TEST_CONTENT.conclusion}
          </p>
        </div>
      </div>
    </section>
  );
}
