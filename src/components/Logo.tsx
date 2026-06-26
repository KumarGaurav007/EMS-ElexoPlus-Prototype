interface Props {
  size?: number;
  withText?: boolean;
}

export const Logo: React.FC<Props> = ({ size = 40, withText = true }) => (
  <div className="flex items-center gap-3">
    <div className="relative" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" width={size} height={size} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="lg1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e11d48" />
            <stop offset="55%" stopColor="#ff6b1a" />
            <stop offset="100%" stopColor="#fbbf24" />
          </linearGradient>
          <linearGradient id="lg2" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#ff6b1a" />
            <stop offset="100%" stopColor="#e11d48" />
          </linearGradient>
        </defs>
        {/* Rounded square with gradient */}
        <rect x="6" y="6" width="88" height="88" rx="22" fill="url(#lg1)" />
        {/* Lightning bolt E */}
        <path d="M32 22 L58 22 L42 48 L60 48 L34 78 L44 52 L28 52 Z" fill="#fff" opacity="0.98"/>
        {/* Accent dot */}
        <circle cx="76" cy="24" r="5" fill="#fff" opacity="0.9"/>
        {/* Soft inner highlight */}
        <rect x="6" y="6" width="88" height="88" rx="22" fill="url(#lg2)" opacity="0.15"/>
      </svg>
    </div>
    {withText && (
      <div className="leading-none">
        <div className="font-display font-black text-[22px] tracking-tight text-slate-900">
          Elexo<span className="brand-gradient">Plus</span>
        </div>
        <div className="text-[10px] font-bold tracking-[0.25em] uppercase text-slate-500 mt-0.5">Admin Portal</div>
      </div>
    )}
  </div>
);
