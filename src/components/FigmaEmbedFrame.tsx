"use client";

import React, { useEffect, useRef, useState } from "react";

interface FigmaEmbedFrameProps {
  title: string;
  boardType: "FigJam Board" | "Figma Design" | "Figma Prototype";
  embedUrl: string;
  externalUrl?: string;
  darkSurface?: boolean;
  heightClass?: string;
}

function FigmaMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M9 3h3v6H9a3 3 0 0 1 0-6Z" fill="#F24E1E" />
      <path d="M12 3h3a3 3 0 0 1 0 6h-3V3Z" fill="#FF7262" />
      <path d="M9 9h3v6H9a3 3 0 0 1 0-6Z" fill="#A259FF" />
      <circle cx="15" cy="12" r="3" fill="#1ABCFE" />
      <path d="M9 15h3v3a3 3 0 1 1-3-3Z" fill="#0ACF83" />
    </svg>
  );
}

export function FigmaEmbedFrame({
  title,
  boardType,
  embedUrl,
  externalUrl,
  darkSurface = false,
  heightClass = "h-[440px] sm:h-[520px]",
}: FigmaEmbedFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldMount, setShouldMount] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  const hasEmbed = embedUrl.trim().length > 0;

  useEffect(() => {
    if (!hasEmbed || shouldMount) return;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin: "80px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasEmbed, shouldMount]);

  const handleToggleEmbed = () => {
    if (shouldMount) {
      setShouldMount(false);
      setIframeLoaded(false);
    } else {
      setShouldMount(true);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`overflow-hidden rounded-3xl border shadow-sm ${
        darkSurface
          ? "border-white/15 bg-[#1a2638] text-white"
          : "border-[#e7dfd3] bg-white text-[#18202c]"
      }`}
    >
      {/* Header Bar */}
      <div
        className={`flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3.5 ${
          darkSurface
            ? "border-white/10 bg-[#152030]"
            : "border-[#e7dfd3] bg-[#faf7f2]"
        }`}
      >
        <div className="flex items-center gap-2.5">
          <FigmaMark className="h-5 w-5 shrink-0" />
          <span className="text-sm font-bold">{title}</span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              darkSurface
                ? "bg-white/10 text-[#f5c518]"
                : "bg-[#fdf6e9] text-[#b86600]"
            }`}
          >
            {boardType}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {hasEmbed && (
            <button
              type="button"
              onClick={handleToggleEmbed}
              className={`inline-flex min-h-8 items-center rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                darkSurface
                  ? "border-white/20 text-[#cbd5e1] hover:bg-white/10 hover:text-white"
                  : "border-[#e7dfd3] bg-white text-[#526071] hover:text-[#121c2b]"
              }`}
            >
              {shouldMount ? "Jeda Embed" : "Muat Embed"}
            </button>
          )}

          {externalUrl && externalUrl.trim().length > 0 && (
            <a
              href={externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex min-h-8 items-center rounded-full px-3.5 py-1 text-xs font-bold transition-colors ${
                darkSurface
                  ? "bg-white/10 text-white hover:bg-white/20"
                  : "bg-[#121c2b] text-white hover:bg-[#1e2d45]"
              }`}
            >
              Buka di Figma
            </a>
          )}
        </div>
      </div>

      {/* Embed Body (lazy-mounted on scroll) */}
      <div className={`relative w-full ${heightClass}`}>
        {hasEmbed && shouldMount ? (
          <>
            {!iframeLoaded && (
              <div
                className={`absolute inset-0 flex flex-col items-center justify-center px-6 text-center ${
                  darkSurface ? "bg-[#141f2f] text-[#cbd5e1]" : "bg-[#fcfaf6] text-[#526071]"
                }`}
              >
                <FigmaMark className="h-7 w-7 mb-3" />
                <p className="text-sm font-semibold">Memuat tampilan Figma...</p>
                <p className="mt-1 text-xs opacity-80">
                  Jika terasa berat, klik &ldquo;Buka di Figma&rdquo; untuk membukanya di tab baru.
                </p>
              </div>
            )}
            <iframe
              src={embedUrl}
              title={`${title} — ${boardType}`}
              onLoad={() => setIframeLoaded(true)}
              className="relative z-10 h-full w-full border-0"
              allowFullScreen
            />
          </>
        ) : (
          <div
            className={`flex h-full flex-col items-center justify-center px-6 text-center ${
              darkSurface ? "bg-[#141f2f] text-[#cbd5e1]" : "bg-[#fcfaf6] text-[#526071]"
            }`}
          >
            <FigmaMark className="h-7 w-7 mb-3" />
            <p className="text-sm font-bold">
              {hasEmbed
                ? `${title} siap dimuat saat digulir ke area ini`
                : `Tautan ${boardType} belum diisi`}
            </p>
            {hasEmbed && (
              <button
                type="button"
                onClick={() => setShouldMount(true)}
                className="mt-4 inline-flex min-h-10 items-center justify-center rounded-full bg-[#f59300] px-5 py-2 text-xs font-bold text-[#121c2b] transition-colors hover:bg-[#f5c518]"
              >
                Muat Sekarang
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
