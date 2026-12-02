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
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18.5 8.5 10.5 19.5h11" />
        <path d="M18.5 8.5v15" />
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
          <p className="text-xs text-slate-500">Logistik Angkutan Barang &amp; Pick-Up</p>
        </div>
      )}
    </div>
  );
}

export function MipaConnectLogo({ showWordmark = true }: { showWordmark?: boolean }) {
  return (
    <div className="inline-flex items-center gap-3">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 96 96"
        className="h-11 w-11 shrink-0"
        fill="none"
        aria-label="Logo Resmi Hexa-Prism MIPA Connect"
      >
        <rect x="4" y="4" width="88" height="88" rx="24" fill="#062E22" />
        <rect
          x="5"
          y="5"
          width="86"
          height="86"
          rx="23"
          stroke="#10B981"
          strokeOpacity="0.5"
          strokeWidth="2"
        />
        <path
          d="M48 20L71 33.2V59.8L48 73L25 59.8V33.2L48 20Z"
          stroke="#6EE7B7"
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
        <path
          d="M25 33.2L48 46.5L71 33.2"
          stroke="#10B981"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M48 46.5V73" stroke="#10B981" strokeWidth="2.6" strokeLinecap="round" />
        <path
          d="M16 58C26 70 68 62 79 34"
          stroke="#FFFFFF"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        <circle cx="48" cy="46.5" r="6.5" fill="#10B981" />
        <circle cx="76" cy="27" r="6" fill="#F59E0B" />
        <circle cx="76" cy="27" r="2.2" fill="#FFFFFF" />
      </svg>
      {showWordmark && (
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-lg font-bold tracking-tight text-slate-900">MIPA Connect</span>
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-900">
              Hexa-Prism Final
            </span>
          </div>
          <p className="text-xs text-slate-500">Ekosistem Sains &amp; Layanan FMIPA UM</p>
        </div>
      )}
    </div>
  );
}

export const MipaConnectPlaceholderLogo = MipaConnectLogo;
