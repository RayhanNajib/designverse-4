"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, X } from "lucide-react";
import { withBasePath } from "@/lib/paths";

export interface LightboxImageItem {
  image: string;
  title: string;
  subtitle?: string;
  specTag?: string;
}

interface ImageLightboxProps {
  items: LightboxImageItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function ImageLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: ImageLightboxProps) {
  const [actualSize, setActualSize] = useState(false);

  useEffect(() => {
    setActualSize(false);
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && items.length > 1) {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
      if (e.key === "ArrowRight" && items.length > 1) {
        onNavigate((activeIndex + 1) % items.length);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeIndex, items.length, onClose, onNavigate]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const current = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Pratinjau Resolusi Penuh: ${current.title}`}
      className="fixed inset-0 z-[100] flex flex-col bg-slate-950/92 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-slate-950/80 px-4 py-3 text-white sm:px-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            {current.specTag && (
              <span className="rounded-md bg-white/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-200">
                {current.specTag}
              </span>
            )}
            <span className="font-mono text-[11px] text-slate-400">
              {activeIndex + 1} / {items.length}
            </span>
          </div>
          <h3 className="mt-1 truncate text-sm font-bold text-white sm:text-base">
            {current.title}
          </h3>
          {current.subtitle && (
            <p className="mt-0.5 line-clamp-1 text-xs text-slate-300">{current.subtitle}</p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActualSize((v) => !v)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
          >
            {actualSize ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            <span>{actualSize ? "Sesuaikan Layar" : "Perbesar Detail (100%)"}</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white transition-colors hover:bg-rose-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main Image Stage */}
      <div
        className="relative flex flex-1 items-center justify-center overflow-auto p-4 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {items.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
            aria-label="Gambar sebelumnya"
            className="fixed left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-slate-900/80 text-white shadow-lg transition-colors hover:bg-white hover:text-slate-950 sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <div
          className={
            actualSize
              ? "m-auto overflow-auto rounded-2xl border border-white/15 bg-white p-2 shadow-2xl"
              : "flex max-h-[78vh] max-w-[92vw] items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-white p-2 shadow-2xl"
          }
        >
          <img
            src={withBasePath(current.image)}
            alt={current.title}
            className={
              actualSize
                ? "h-auto max-w-none rounded-xl"
                : "max-h-[75vh] w-auto max-w-[88vw] rounded-xl object-contain"
            }
          />
        </div>

        {items.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % items.length)}
            aria-label="Gambar berikutnya"
            className="fixed right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-slate-900/80 text-white shadow-lg transition-colors hover:bg-white hover:text-slate-950 sm:right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>
    </div>
  );
}
