import React from "react";
import { FIGMA_LINKS } from "@/data/caseStudy";
import { FigmaEmbedFrame } from "./FigmaEmbedFrame";

export function PrototypeSection() {
  return (
    <section id="prototype" className="bg-[#121c2b] py-20 sm:py-24 text-white scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            4. Prototype
          </h2>
          <div className="section-underline" />
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#cbd5e1]">
            Prototipe high-fidelity Oleh-Oleh Madiun di Figma yang mencakup perjalanan pengguna utama:{" "}
            <span className="text-[#f5c518] font-medium">
              Beranda, Tentang, Direktori Toko, Katalog Produk, hingga Customer Review&apos;s.
            </span>
          </p>
        </div>

        <div className="mt-12">
          <FigmaEmbedFrame
            title="Interactive Prototype — Oleh-Oleh Madiun"
            boardType="Figma Prototype"
            embedUrl={FIGMA_LINKS.prototype.embedUrl}
            externalUrl={FIGMA_LINKS.prototype.externalUrl}
            darkSurface
            heightClass="h-[480px] sm:h-[580px]"
          />
        </div>

        {/* Full-width CTA button matching Gonceng & PusakaRasa */}
        <div className="mt-8 text-center">
          <a
            href={FIGMA_LINKS.prototype.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 w-full sm:w-auto items-center justify-center rounded-full bg-[#f59300] px-8 py-3.5 text-sm sm:text-base font-bold text-[#121c2b] transition-colors hover:bg-[#f5c518]"
          >
            Buka di Figma (Full Screen)
          </a>
        </div>
      </div>
    </section>
  );
}
