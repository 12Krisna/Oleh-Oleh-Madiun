import Image from "next/image";
import React from "react";
import { FIGMA_LINKS, HERO_CONTENT, PROTOTYPE_STORES } from "@/data/caseStudy";
import { OlehOlehBadge } from "./OlehOlehLogo";

export function HeroSection() {
  const hasExternalProject = FIGMA_LINKS.projectDesignUrl.trim().length > 0;
  return (
    <section
      id="hero"
      className="bg-hero-navy relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20 text-white"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Centered Hero Content */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center justify-center gap-3.5 mb-5">
            <OlehOlehBadge className="h-14 w-14 sm:h-16 sm:w-16 shrink-0" />
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white">
              {HERO_CONTENT.title}
            </h1>
          </div>

          <p className="mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-[#e2e8f0]">
            {HERO_CONTENT.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={HERO_CONTENT.primaryCta.href}
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#f59300] px-7 py-3 text-sm sm:text-base font-bold text-[#121c2b] transition-colors hover:bg-[#f5c518]"
            >
              {HERO_CONTENT.primaryCta.label}
            </a>
            {/* unslop-anything-ignore icon-tile */}
            <a
              href={hasExternalProject ? FIGMA_LINKS.projectDesignUrl : HERO_CONTENT.secondaryCta.href}
              target={hasExternalProject ? "_blank" : undefined}
              rel={hasExternalProject ? "noopener noreferrer" : undefined}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/30 bg-white/10 px-7 py-3 text-sm sm:text-base font-semibold text-white transition-colors hover:bg-white/20"
            >
              {HERO_CONTENT.secondaryCta.label}
            </a>
          </div>
        </div>

        {/* 4-Screen Showcase Row (paralleling Gonceng's 4 showcase screens) */}
        <div
          aria-label="Pratinjau Layar Aplikasi Oleh-Oleh Madiun"
          className="mt-14 flex gap-5 overflow-x-auto pb-4 lg:grid lg:grid-cols-4 lg:overflow-visible lg:pb-0 snap-x snap-mandatory"
        >
          {/* Screen 1: Beranda */}
          <article className="min-w-[260px] snap-center flex-1 rounded-3xl border border-white/15 bg-white text-[#18202c] shadow-xl overflow-hidden flex flex-col">
            <div className="flex items-center justify-between border-b border-[#e7dfd3] px-4 py-2.5 bg-white">
              <OlehOlehBadge className="h-6 w-6" />
              <div className="flex gap-2.5 text-[11px] font-semibold text-[#18202c]">
                <span className="border-b-2 border-[#f59300] pb-0.5">Beranda</span>
                <span className="text-[#526071]">Tentang</span>
                <span className="text-[#526071]">Toko</span>
                <span className="text-[#526071]">Produk</span>
              </div>
            </div>
            <div className="flex-1 bg-[#f59300] px-4 py-10 text-center flex flex-col items-center justify-center">
              <p className="text-lg font-extrabold leading-snug text-[#121c2b]">
                Selamat Datang Di Katalog Oleh-Oleh Khas{" "}
                <span className="underline decoration-2 underline-offset-4">Madiun</span>
              </p>
              <span className="mt-5 inline-block rounded-lg border border-[#121c2b]/25 bg-white px-4 py-1.5 text-xs font-bold text-[#121c2b]">
                Mulai Cari Oleh-Oleh
              </span>
            </div>
            <div className="bg-[#121c2b] px-4 py-3 text-center text-[11px] text-white/80">
              Pusat Katalog Oleh-Oleh Madiun
            </div>
          </article>

          {/* Screen 2: Tentang */}
          <article className="min-w-[260px] snap-center flex-1 rounded-3xl border border-white/15 bg-white text-[#18202c] shadow-xl overflow-hidden flex flex-col">
            <div className="flex items-center justify-between border-b border-[#e7dfd3] px-4 py-2.5">
              <OlehOlehBadge className="h-6 w-6" />
              <span className="text-[11px] font-bold text-[#121c2b]">Tentang Oleh-Oleh Madiun</span>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-[#121c2b]">
                  <OlehOlehBadge className="h-8 w-8" />
                  <span className="text-xs font-bold tracking-wide text-[#526071]">
                    OLEH-OLEH MADIUN
                  </span>
                </div>
                <p className="mt-2 font-serif text-sm font-bold leading-snug text-[#121c2b] border-l-4 border-[#f5c518] pl-3">
                  Kami memberikan kemudahan informasi katalog oleh-oleh khas Madiun secara lengkap dan akurat.
                </p>
              </div>
              <div className="text-xs text-[#526071] space-y-1">
                <p>1. Informasi toko yang lengkap</p>
                <p>2. Informasi produk yang lengkap</p>
                <p>3. Rekomendasi ekonomis ramah kantong</p>
              </div>
              <div className="flex items-center gap-2.5 pt-2 border-t border-[#e7dfd3]">
                <Image
                  src="/logo-bluder-cokro.png"
                  alt="Logo Bluder Cokro"
                  width={154}
                  height={154}
                  className="h-9 w-9 rounded-full object-contain border border-[#e7dfd3]"
                />
                <Image
                  src="/logo-pecel-mbak-naning.png"
                  alt="Logo Pecel Madiun Mbak Naning"
                  width={162}
                  height={162}
                  className="h-9 w-9 rounded-full object-contain border border-[#e7dfd3]"
                />
                <Image
                  src="/logo-brem-suling-gading.png"
                  alt="Logo Brem Cap Suling Gading"
                  width={172}
                  height={172}
                  className="h-9 w-9 rounded-full object-contain border border-[#e7dfd3]"
                />
              </div>
            </div>
          </article>

          {/* Screen 3: Toko */}
          <article className="min-w-[260px] snap-center flex-1 rounded-3xl border border-white/15 bg-white text-[#18202c] shadow-xl overflow-hidden flex flex-col">
            <div className="flex items-center justify-between border-b border-[#e7dfd3] px-4 py-2.5 bg-[#fdf6e9]">
              <span className="text-xs font-bold text-[#121c2b]">Direktori Toko Madiun</span>
              <span className="rounded bg-[#f59300] px-2 py-0.5 text-[10px] font-bold text-[#121c2b]">
                {PROTOTYPE_STORES.length} Toko
              </span>
            </div>
            <div className="p-4 flex-1 space-y-3.5">
              {PROTOTYPE_STORES.map((store) => (
                <div
                  key={store.id}
                  className="border-b border-[#e7dfd3] pb-3 last:border-b-0 last:pb-0"
                >
                  <p className="text-xs font-bold text-[#121c2b]">{store.name}</p>
                  <p className="text-[11px] text-[#526071] mt-0.5 leading-snug">
                    {store.address}
                  </p>
                  <p className="text-[11px] font-semibold text-[#b86600] mt-1">
                    Jam buka: {store.hours}
                  </p>
                </div>
              ))}
            </div>
            <div className="bg-[#121c2b] px-4 py-2.5 text-[11px] text-white flex justify-between">
              <span>Produk Khas</span>
              <span className="text-[#f5c518] font-semibold">Brem • Bluder • Pecel</span>
            </div>
          </article>

          {/* Screen 4: Customer Review's */}
          <article className="min-w-[260px] snap-center flex-1 rounded-3xl border border-white/15 bg-white text-[#18202c] shadow-xl overflow-hidden flex flex-col">
            <div className="border-b border-[#e7dfd3] px-4 py-2.5">
              <span className="text-xs font-bold text-[#121c2b]">Produk &amp; Customer Review&apos;s</span>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <div className="rounded-xl bg-[#fdf6e9] p-3 text-center">
                <div className="mx-auto mb-2 h-8 w-8 rounded-full bg-[#f59300]/20 text-[#121c2b] flex items-center justify-center text-xs font-bold">
                  RW
                </div>
                <p className="text-[11px] leading-relaxed text-[#18202c]">
                  &ldquo;Tempat belanja oleh-oleh paling lengkap di Madiun! Pilihannya banyak dari brem, bluder, sampai pecel.&rdquo;
                </p>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#526071]">Brem &amp; Bluder</span>
                <span className="font-bold text-[#121c2b]">Mulai Rp 12 rb</span>
              </div>
            </div>
            <div className="bg-[#121c2b] px-4 py-2.5 text-[11px] text-white/80 text-center">
              Copyright &copy; 2026 Oleh-Oleh Madiun
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
