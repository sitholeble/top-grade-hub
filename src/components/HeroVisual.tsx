export function HeroVisual() {
  return (
    <div
      aria-hidden
      className="hero-visual absolute inset-0 overflow-hidden"
    >
      <div className="absolute -right-16 top-10 h-[28rem] w-[28rem] animate-drift rounded-[42%_58%_47%_53%] bg-gradient-to-br from-leaf/35 via-gold/25 to-transparent blur-2xl" />
      <div className="absolute bottom-0 left-[-10%] h-[22rem] w-[22rem] animate-drift rounded-full bg-gradient-to-tr from-moss/20 to-transparent blur-3xl [animation-delay:-6s]" />
      <svg
        className="absolute inset-y-8 right-0 hidden h-[calc(100%-4rem)] w-[55%] opacity-90 lg:block"
        viewBox="0 0 640 720"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="72"
          y="48"
          width="480"
          height="624"
          rx="28"
          fill="#F4FBF7"
          stroke="#1F6B4F"
          strokeWidth="3"
        />
        <path
          d="M120 140h384M120 210h384M120 280h384M120 350h280"
          stroke="#7FA892"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <rect x="120" y="400" width="180" height="120" rx="16" fill="#1F6B4F" />
        <rect x="320" y="400" width="180" height="48" rx="12" fill="#C7A45A" />
        <rect x="320" y="468" width="140" height="52" rx="12" fill="#DCEEE4" />
        <circle cx="500" cy="170" r="54" fill="#C7A45A" fillOpacity="0.35" />
        <path
          d="M168 448h84M168 476h56"
          stroke="#F4FBF7"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <text
          x="140"
          y="118"
          fill="#16382C"
          fontFamily="Georgia, serif"
          fontSize="28"
          fontWeight="600"
        >
          Ledger Notes
        </text>
      </svg>
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--mist)] to-transparent lg:hidden" />
    </div>
  );
}
