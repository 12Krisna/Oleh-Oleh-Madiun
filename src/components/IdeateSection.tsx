import React from "react";
import { FIGMA_LINKS, IDEATE_CONTENT } from "@/data/caseStudy";
import { FigmaEmbedFrame } from "./FigmaEmbedFrame";

export function IdeateSection() {
  return (
    <section id="ideate" className="bg-grid-pattern py-20 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#121c2b]">
            {IDEATE_CONTENT.title}
          </h2>
          <div className="section-underline" />
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#526071]">
            {IDEATE_CONTENT.subtitle}
          </p>
        </div>

        <div className="mt-14 space-y-12">
          {/* 1. Crazy 8's & Brainstorming */}
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#121c2b] mb-4">
              Crazy 8&apos;s &amp; Brainstorming
            </h3>
            <FigmaEmbedFrame
              title="Crazy 8's & Brainstorming"
              boardType="Figma Design"
              embedUrl={FIGMA_LINKS.ideate.crazy8s.embedUrl}
              externalUrl={FIGMA_LINKS.ideate.crazy8s.externalUrl}
            />
          </div>

          {/* 2. Low-Fidelity Sketches */}
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#121c2b] mb-4">
              Low-Fidelity Sketches
            </h3>
            <FigmaEmbedFrame
              title="Low-Fidelity Sketches"
              boardType="Figma Design"
              embedUrl={FIGMA_LINKS.ideate.lowFidelity.embedUrl}
              externalUrl={FIGMA_LINKS.ideate.lowFidelity.externalUrl}
            />
          </div>

          {/* 3. User Flow */}
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#121c2b] mb-4">
              User Flow
            </h3>
            <FigmaEmbedFrame
              title="User Flow"
              boardType="FigJam Board"
              embedUrl={FIGMA_LINKS.ideate.userFlow.embedUrl}
              externalUrl={FIGMA_LINKS.ideate.userFlow.externalUrl}
            />
          </div>

          {/* 4. Information Architecture */}
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#121c2b] mb-4">
              Information Architecture
            </h3>
            <FigmaEmbedFrame
              title="Information Architecture"
              boardType="FigJam Board"
              embedUrl={FIGMA_LINKS.ideate.informationArchitecture.embedUrl}
              externalUrl={FIGMA_LINKS.ideate.informationArchitecture.externalUrl}
            />
          </div>

          {/* 5. UI Kit & Design System */}
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#121c2b] mb-4">
              UI Kit &amp; Design System
            </h3>
            <FigmaEmbedFrame
              title="UI Kit & Design System"
              boardType="Figma Design"
              embedUrl={FIGMA_LINKS.ideate.uiKit.embedUrl}
              externalUrl={FIGMA_LINKS.ideate.uiKit.externalUrl}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
