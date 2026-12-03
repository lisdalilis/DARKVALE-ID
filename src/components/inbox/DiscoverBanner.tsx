interface DiscoverBannerProps {
  onFindFriends: () => void;
}

export function DiscoverBanner({ onFindFriends }: DiscoverBannerProps) {
  return (
    <section
      aria-label="Temukan Teman Baru"
      className="bg-discover-banner relative mx-5 mt-4 flex items-center overflow-hidden rounded-[20px] p-4"
    >
      <div className="min-w-0 flex-1">
        <h2 className="font-display text-[22px] leading-tight font-bold text-primary-foreground">
          Temukan Teman Baru
        </h2>
        <p className="mt-1 max-w-[180px] text-[13px] leading-snug text-primary-foreground/80">
          Perluas pertemananmu di DARKVALE ID
        </p>
        <button
          type="button"
          onClick={onFindFriends}
          className="mt-3 inline-flex h-9 items-center justify-center rounded-full bg-background px-5 text-[13px] font-semibold text-foreground transition-transform hover:bg-card active:scale-95"
        >
          Cari Teman
        </button>
      </div>

      <svg
        width="96"
        height="96"
        viewBox="0 0 96 96"
        fill="none"
        aria-hidden="true"
        className="shrink-0 text-primary-foreground opacity-95"
        stroke="currentColor"
        strokeWidth="3"
      >
        <circle cx="34" cy="32" r="11" />
        <path d="M14 72c0-12 9-20 20-20s20 8 20 20" />
        <circle cx="60" cy="28" r="9" opacity="0.6" />
        <path d="M50 46c13-2 24 6 24 18" opacity="0.6" />
        <circle cx="72" cy="72" r="13" fill="currentColor" stroke="none" />
        <path
          d="M72 65v14M65 72h14"
          stroke="var(--primary)"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </section>
  );
}
