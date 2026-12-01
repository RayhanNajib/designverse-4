import React from "react";

export function StudioMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="28" height="28" rx="8" fill="#C2410C" />
      <rect
        x="3"
        y="3"
        width="26"
        height="26"
        rx="7"
        stroke="#FDBA74"
        strokeOpacity="0.35"
        strokeWidth="1"
      />
      <g
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 7.5 8.5 11.75 16 16l7.5-4.25L16 7.5Z" />
        <path d="m8.5 16.25 7.5 4.25 7.5-4.25" />
        <path d="m8.5 20.75 7.5 4.25 7.5-4.25" />
      </g>
    </svg>
  );
}

export function MuatinLogo({ showWordmark = true }: { showWordmark?: boolean }) {
  return (
    <div className="inline-flex items-center gap-3">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 44 44"
        className="h-11 w-11 shrink-0"
        fill="none"
        aria-label="Logo Resmi Muatin"
      >
        <rect x="2" y="2" width="40" height="40" rx="12" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="1.5" />
        <rect x="7" y="7" width="30" height="30" rx="9" fill="#C2410C" />
        <path
          d="M14 27V18.5L18.5 15.5L22 21.5L25.5 15.5L30 18.5V27"
          stroke="#FFFFFF"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="15" cy="29.5" r="2" fill="#FED7AA" />
        <circle cx="29" cy="29.5" r="2" fill="#FED7AA" />
      </svg>
      {showWordmark && (
        <div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold tracking-tight text-slate-900">Muatin</span>
            <span className="rounded-full bg-orange-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-orange-800">
              Logo Final
            </span>
          </div>
          <p className="text-xs text-slate-500">Logistik Pickup Pintu-ke-Pintu</p>
        </div>
      )}
    </div>
  );
}

export function MipaConnectPlaceholderLogo({ showWordmark = true }: { showWordmark?: boolean }) {
  return (
    <div className="inline-flex items-center gap-3">
      <div
        className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-dashed border-teal-500/60 bg-teal-50/70"
        aria-label="Placeholder Logo MIPA Connect (Menyusul)"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          className="h-5 w-5 text-teal-700"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 3v18" />
          <path d="M3 12h18" />
          <circle cx="12" cy="12" r="7" strokeDasharray="3 2" />
        </svg>
      </div>
      {showWordmark && (
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-lg font-bold tracking-tight text-slate-900">MIPA Connect</span>
            <span className="rounded-full border border-teal-300 bg-teal-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-teal-800">
              Logo Menyusul
            </span>
          </div>
          <p className="text-xs text-slate-500">Portal Akademik FMIPA Terpadu</p>
        </div>
      )}
    </div>
  );
}
