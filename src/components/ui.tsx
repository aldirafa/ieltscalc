import type { ReactNode } from "react";
import { bandTone, formatBand, BAND_MAX } from "../lib/ielts";

/** Literal class names per tone, so Tailwind can see them. */
export const TONES = {
  emerald: { text: "text-emerald-600", onDark: "text-emerald-300", soft: "bg-emerald-50 text-emerald-700 ring-emerald-200", stroke: "#10b981" },
  teal: { text: "text-teal-600", onDark: "text-teal-300", soft: "bg-teal-50 text-teal-700 ring-teal-200", stroke: "#14b8a6" },
  sky: { text: "text-sky-600", onDark: "text-sky-300", soft: "bg-sky-50 text-sky-700 ring-sky-200", stroke: "#0ea5e9" },
  amber: { text: "text-amber-600", onDark: "text-amber-300", soft: "bg-amber-50 text-amber-700 ring-amber-200", stroke: "#f59e0b" },
  rose: { text: "text-rose-600", onDark: "text-rose-300", soft: "bg-rose-50 text-rose-700 ring-rose-200", stroke: "#f43f5e" },
} as const;

export function toneFor(band: number) {
  return TONES[bandTone(band)];
}

export function Card({
  className = "",
  dark = false,
  children,
}: {
  className?: string;
  dark?: boolean;
  children: ReactNode;
}) {
  const surface = dark
    ? "bg-slate-900 text-white shadow-lg shadow-slate-900/20 ring-1 ring-slate-900"
    : "bg-white shadow-sm ring-1 ring-slate-200/80";
  return <section className={`rounded-2xl ${surface} ${className}`}>{children}</section>;
}

export function BandPill({ band }: { band: number }) {
  return (
    <span
      className={`inline-flex min-w-14 justify-center rounded-lg px-2.5 py-1 text-lg font-semibold tabular-nums ring-1 ring-inset ${toneFor(band).soft}`}
    >
      {formatBand(band)}
    </span>
  );
}

export function StepButton({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-lg bg-slate-100 text-slate-600 transition hover:bg-indigo-50 hover:text-indigo-600 focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:outline-none active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-slate-100 disabled:hover:text-slate-600"
    >
      {children}
    </button>
  );
}

/** A circular gauge showing the band out of 9. */
export function BandRing({ band, size = 184 }: { band: number; size?: number }) {
  const stroke = 12;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const progress = band / BAND_MAX;
  const tone = toneFor(band);

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={tone.stroke}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - progress)}
          style={{ transition: "stroke-dashoffset 400ms ease, stroke 400ms ease" }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-center">
          <div className="text-6xl font-bold tracking-tight text-white tabular-nums">{formatBand(band)}</div>
          <div className="mt-1 text-xs font-medium tracking-widest text-slate-400 uppercase">out of 9</div>
        </div>
      </div>
    </div>
  );
}

const iconProps = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const Icons = {
  listening: () => (
    <svg {...iconProps}>
      <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
      <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
    </svg>
  ),
  reading: () => (
    <svg {...iconProps}>
      <path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z" />
      <path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z" />
    </svg>
  ),
  writing: () => (
    <svg {...iconProps}>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z" />
    </svg>
  ),
  speaking: () => (
    <svg {...iconProps}>
      <rect x="9" y="2" width="6" height="12" rx="3" />
      <path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18v4M8 22h8" />
    </svg>
  ),
  minus: () => (
    <svg {...iconProps} width={16} height={16} strokeWidth={2.2}>
      <path d="M5 12h14" />
    </svg>
  ),
  plus: () => (
    <svg {...iconProps} width={16} height={16} strokeWidth={2.2}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  ),
  reset: () => (
    <svg {...iconProps} width={16} height={16}>
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  ),
  arrow: () => (
    <svg {...iconProps} width={16} height={16}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ),
  check: () => (
    <svg {...iconProps} width={16} height={16} strokeWidth={2.2}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  ),
};
