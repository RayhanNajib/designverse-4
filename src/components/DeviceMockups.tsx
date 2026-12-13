"use client";

import React from "react";
import { Expand } from "lucide-react";
import { withBasePath } from "@/lib/paths";

interface MacBookMockupProps {
  src: string;
  alt: string;
  chromeUrl?: string;
  badgeText?: string;
  onClick?: () => void;
  priority?: boolean;
}

/**
 * Hardware MacBook Pro 16" frame preserving exact 16:9 aspect ratio so
 * 1920x1080 desktop prototypes always display edge-to-edge without phone cropping.
 */
export function MacBookMockup({
  src,
  alt,
  chromeUrl = "portal.designverse-4.local",
  badgeText = "Desktop 1920×1080",
  onClick,
  priority = false,
}: MacBookMockupProps) {
  const inner = (
    <div className="w-full min-w-0 max-w-full select-none">
      {/* Lid Bezel */}
      <div className="relative mx-auto w-full min-w-0 overflow-hidden rounded-t-[14px] border-[5px] border-[#15181E] bg-[#15181E] pb-[6px] shadow-[0_18px_40px_-20px_rgba(15,23,42,0.45)] ring-1 ring-slate-900/20 sm:rounded-t-[20px] sm:border-[8px] sm:pb-[8px]">
        {/* Camera Notch + Minimal Chrome URL Strip */}
        <div className="mb-1.5 flex min-w-0 items-center justify-between gap-2 px-1 sm:mb-2">
          <div className="flex shrink-0 items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-400/80 sm:h-2 sm:w-2" />
            <span className="h-1.5 w-1.5 rounded-full bg-amber-300/80 sm:h-2 sm:w-2" />
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80 sm:h-2 sm:w-2" />
          </div>

          <div className="flex min-w-0 max-w-[65%] items-center gap-1.5 overflow-hidden rounded-md bg-[#232730] px-2.5 py-0.5 font-mono text-[9px] text-slate-300 sm:text-[10px]">
            <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
            <span className="truncate">{chromeUrl}</span>
          </div>

          <div className="flex h-2 w-6 shrink-0 items-center justify-center rounded-full bg-[#090B0E]">
            <span className="h-1 w-1 rounded-full bg-slate-600" />
          </div>
        </div>

        {/* Screen 16:9 Viewport (Never Cropped to Phone) */}
        <div className="relative aspect-video w-full overflow-hidden rounded-[6px] bg-white sm:rounded-[8px]">
          <img
            src={withBasePath(src)}
            alt={alt}
            loading={priority ? "eager" : "eager"}
            className="h-full w-full object-contain object-top transition-transform duration-300 group-hover:scale-[1.012]"
          />
          {onClick && (
            <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 flex items-center justify-between gap-2">
              <span className="rounded-md bg-slate-950/80 px-2 py-0.5 font-mono text-[9px] font-semibold text-white backdrop-blur-xs sm:text-[10px]">
                {badgeText}
              </span>
              <span className="inline-flex items-center gap-1 rounded-md bg-slate-950/80 px-2 py-0.5 font-mono text-[9px] font-semibold text-white backdrop-blur-xs sm:text-[10px]">
                <Expand className="h-2.5 w-2.5 sm:h-3 sm:w-3" /> Zoom Penuh
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Anodized Aluminum Lower Chassis Lip + Thumb Scoop */}
      <div className="relative mx-auto h-2.5 w-full rounded-b-xl bg-gradient-to-b from-[#DFE3EA] via-[#C6CCD6] to-[#98A0AC] shadow-[0_12px_24px_-10px_rgba(15,23,42,0.3)] sm:h-3.5">
        <div className="mx-auto h-1 w-16 rounded-b-md bg-[#7E8794]/70 sm:h-1.5 sm:w-24" />
      </div>
    </div>
  );

  if (!onClick) return inner;

  return (
    <button
      type="button"
      onClick={onClick}
      className="group block w-full text-left focus:outline-none focus:ring-2 focus:ring-orange-600 focus:ring-offset-2 rounded-2xl"
    >
      {inner}
    </button>
  );
}

interface IPhoneMockupProps {
  src: string;
  alt: string;
  badgeText?: string;
  onClick?: () => void;
}

/**
 * Compact iPhone 14 (390x844) frame strictly for Mobile mockups.
 */
export function IPhoneMockup({
  src,
  alt,
  badgeText = "Mobile 390×844",
  onClick,
}: IPhoneMockupProps) {
  const inner = (
    <div className="mx-auto w-full max-w-[228px] select-none">
      <div className="relative overflow-hidden rounded-[26px] border-[5px] border-[#15181E] bg-[#15181E] p-1 shadow-[0_14px_32px_-16px_rgba(15,23,42,0.45)] ring-1 ring-slate-900/15 sm:rounded-[30px] sm:border-[6px]">
        <div className="relative aspect-[390/844] w-full overflow-hidden rounded-[20px] bg-white sm:rounded-[22px]">
          <img
            src={withBasePath(src)}
            alt={alt}
            loading="eager"
            className="h-full w-full object-contain object-top transition-transform duration-300 group-hover:scale-[1.02]"
          />
          {onClick && (
            <span className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-md bg-slate-950/80 px-2 py-0.5 font-mono text-[9px] font-semibold text-white">
              <Expand className="h-2.5 w-2.5" /> {badgeText}
            </span>
          )}
        </div>
      </div>
    </div>
  );

  if (!onClick) return inner;

  return (
    <button
      type="button"
      onClick={onClick}
      className="group block w-full text-left focus:outline-none focus:ring-2 focus:ring-orange-600 focus:ring-offset-2 rounded-[28px]"
    >
      {inner}
    </button>
  );
}
