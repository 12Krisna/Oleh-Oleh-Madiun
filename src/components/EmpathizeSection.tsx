import React from "react";
import { EMPATHIZE_CONTENT, FIGMA_LINKS } from "@/data/caseStudy";
import { FigmaEmbedFrame } from "./FigmaEmbedFrame";

export function EmpathizeSection() {
  return (
    <section id="empathize" className="bg-grid-pattern py-20 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#121c2b]">
            {EMPATHIZE_CONTENT.title}
          </h2>
          <div className="section-underline" />
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#526071]">
            {EMPATHIZE_CONTENT.subtitle}
          </p>
        </div>

        {/* FigJam Embed matching Gonceng & PusakaRasa */}
        <div className="mt-12">
          <FigmaEmbedFrame
            title="Papan Riset FigJam — User Persona, Affinity Diagram & HMW"
            boardType="FigJam Board"
            embedUrl={FIGMA_LINKS.empathize.embedUrl}
            externalUrl={FIGMA_LINKS.empathize.externalUrl}
          />
        </div>

        {/* 2-Column Methodology & Insights Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-[#e7dfd3] bg-white p-7 shadow-sm">
            <h3 className="text-xl font-bold text-[#121c2b]">Metodologi Riset</h3>
            <ul className="mt-5 space-y-4 text-sm sm:text-base text-[#18202c]">
              {EMPATHIZE_CONTENT.methodology.map((item) => (
                <li key={item.label} className="leading-relaxed">
                  <strong className="text-[#121c2b]">{item.label}:</strong>{" "}
                  <span className="text-[#526071]">{item.detail}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-[#e7dfd3] bg-white p-7 shadow-sm">
            <h3 className="text-xl font-bold text-[#121c2b]">Key Interview Insights</h3>
            <ul className="mt-5 space-y-4 text-sm sm:text-base">
              {EMPATHIZE_CONTENT.insights.map((insight) => (
                <li key={insight.label}>
                  <p className="font-bold text-[#b86600]">{insight.label}</p>
                  <p className="mt-0.5 text-[#526071] leading-relaxed">{insight.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
