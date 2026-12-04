type Props = {
  variant?: "light" | "dark";
  className?: string;
};

/** Crisp SVG mark: an "M" whose centre stroke carries a check dot, so it reads as "work, done". */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="MyTaskly logo" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="mtk-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a47b8" />
          <stop offset="1" stopColor="#0f1a3a" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill="url(#mtk-g)" />
      <path d="M15 47V19l17 17 17-17v28" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="32" cy="16" r="6.5" fill="#4fb8ff" />
      <path d="m29.2 16 2 2 3.6-3.9" fill="none" stroke="#0a1128" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ variant = "dark", className = "" }: Props) {
  const textColor = variant === "light" ? "text-white" : "text-navy-900";

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className={`text-lg font-semibold tracking-tight ${textColor}`}>
        MyTaskly
      </span>
    </div>
  );
}
