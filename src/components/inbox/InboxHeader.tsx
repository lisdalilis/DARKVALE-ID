import { MoreVertical, Search } from "lucide-react";

interface InboxHeaderProps {
  onSearchClick: () => void;
  onMoreClick?: () => void;
}

export function InboxHeader({ onSearchClick, onMoreClick }: InboxHeaderProps) {
  return (
    <header className="flex items-start justify-between px-5 pt-4 pb-3">
      <div>
        <h1 className="font-display text-[30px] leading-none font-extrabold tracking-tight text-foreground italic">
          DARKVALE <span className="text-accent">ID</span>
        </h1>
        <p className="mt-1 text-[12px] text-muted-foreground">Chat • Temukan Teman • Lebih Dekat</p>
      </div>
      <div className="flex gap-1">
        <button
          type="button"
          onClick={onSearchClick}
          aria-label="Fokus ke pencarian"
          className="grid size-11 place-items-center rounded-full text-foreground transition-colors hover:bg-card active:scale-95"
        >
          <Search className="size-[22px]" strokeWidth={2} />
        </button>
        <button
          type="button"
          onClick={onMoreClick}
          aria-label="Menu lainnya"
          className="grid size-11 place-items-center rounded-full text-foreground transition-colors hover:bg-card active:scale-95"
        >
          <MoreVertical className="size-5" strokeWidth={2.2} />
        </button>
      </div>
    </header>
  );
}
