import Image from "next/image";
import React from "react";
import { CREATOR_PROFILE } from "@/data/caseStudy";
import { OlehOlehBadge } from "./OlehOlehLogo";

function SocialIcon({ kind }: { kind: "linkedin" | "instagram" | "github" }) {
  if (kind === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75ZM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68Zm1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    );
  }
  if (kind === "instagram") {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export function CreatorFooter() {
  return (
    <>
      {/* Creator Profile Section */}
      <section className="bg-gradient-to-b from-white to-[#fdf6e9] py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#121c2b]">
            Creator Profile
          </h2>
          <div className="section-underline" />

          <div className="mx-auto mt-10 max-w-md rounded-3xl border border-[#e7dfd3] bg-white p-8 shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#fdf6e9] border-2 border-[#f59300]">
              <OlehOlehBadge className="h-14 w-14" />
            </div>
            <h3 className="mt-5 text-xl font-bold text-[#121c2b]">
              {CREATOR_PROFILE.name}
            </h3>
            <p className="mt-1 text-sm font-semibold text-[#526071]">{CREATOR_PROFILE.nim}</p>
            <p className="mt-0.5 text-xs text-[#526071]">{CREATOR_PROFILE.identifier}</p>

            <div className="mt-6 flex items-center justify-center gap-3">
              {CREATOR_PROFILE.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#e7dfd3] text-[#121c2b] transition-colors hover:bg-[#f59300] hover:border-[#f59300]"
                >
                  <SocialIcon kind={social.kind} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dokumentasi User Test Section (bagian paling bawah sebelum footer) */}
      <section className="bg-[#fdf6e9] pb-20 sm:pb-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#121c2b]">
            Dokumentasi User Test
          </h2>
          <div className="section-underline" />
          <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-[#526071]">
            Dokumentasi responden saat menguji langsung prototipe katalog web Oleh-Oleh Madiun melalui perangkat seluler.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <figure className="overflow-hidden rounded-3xl border border-[#e7dfd3] bg-white shadow-sm">
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src="/user-test-1.jpg"
                  alt="Responden user testing menunjukkan layar Beranda Oleh-Oleh Madiun di ponsel"
                  fill
                  sizes="(max-width: 640px) 100vw, 420px"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-5 py-4 text-sm font-medium text-[#526071]">
                Pengujian tampilan Beranda Oleh-Oleh Madiun pada perangkat ponsel responden.
              </figcaption>
            </figure>

            <figure className="overflow-hidden rounded-3xl border border-[#e7dfd3] bg-white shadow-sm">
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src="/user-test-2.jpg"
                  alt="Responden user testing menelusuri direktori toko Oleh-Oleh Madiun di ponsel"
                  fill
                  sizes="(max-width: 640px) 100vw, 420px"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-5 py-4 text-sm font-medium text-[#526071]">
                Sesi interaksi responden saat mengeksplorasi direktori toko dan detail produk.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Dark Navy Footer matching Gonceng + Oleh-Oleh Madiun image */}
      <footer className="bg-[#121c2b] py-10 text-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col items-center justify-between gap-4 sm:flex-row text-sm text-[#cbd5e1]">
          <div className="flex items-center gap-2.5">
            <OlehOlehBadge className="h-8 w-8" />
            <span className="font-bold text-white">Oleh-Oleh Madiun</span>
          </div>
          <p className="text-center">
            Portofolio Studi Kasus UX/UI &bull; {CREATOR_PROFILE.name}
          </p>
          <p className="text-xs text-white/75">Copyright &copy; 2026 Oleh-Oleh Madiun</p>
        </div>
      </footer>
    </>
  );
}
