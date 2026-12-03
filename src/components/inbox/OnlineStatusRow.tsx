import { Plus } from "lucide-react";
import type { OnlineStatus } from "@/data/mockInbox";

interface OnlineStatusRowProps {
  statuses: readonly OnlineStatus[];
  selectedStatusId: string | null;
  onSelectStatus: (status: OnlineStatus) => void;
  onAddStatus: () => void;
}

export function OnlineStatusRow({
  statuses,
  selectedStatusId,
  onSelectStatus,
  onAddStatus,
}: OnlineStatusRowProps) {
  return (
    <section
      aria-label="Status online"
      className="no-scrollbar mt-5 flex gap-4 overflow-x-auto px-5 pb-1"
    >
      <button
        type="button"
        onClick={onAddStatus}
        className="group flex shrink-0 flex-col items-center text-center focus-visible:outline-none"
      >
        <span className="grid size-14 place-items-center rounded-full border border-dashed border-accent bg-card text-accent transition-transform group-hover:scale-105 group-active:scale-95">
          <Plus className="size-6" strokeWidth={2.2} />
        </span>
        <span className="mt-2 text-[12px] text-muted-foreground">Statusmu</span>
      </button>

      {statuses.map((person) => {
        const isSelected = selectedStatusId === person.id;
        return (
          <button
            key={person.id}
            type="button"
            onClick={() => onSelectStatus(person)}
            aria-pressed={isSelected}
            className="group flex shrink-0 flex-col items-center text-center focus-visible:outline-none"
          >
            <span className="relative block transition-transform group-hover:scale-105 group-active:scale-95">
              <img
                src={person.avatar}
                alt={`Status ${person.name}`}
                className="ring-neon-story size-14 rounded-full object-cover"
              />
              {person.online && (
                <span
                  aria-label="Online"
                  className="absolute right-0 bottom-0 size-3.5 rounded-full border-2 border-background bg-online"
                />
              )}
            </span>
            <span className="mt-2 text-[12px] text-foreground">{person.name}</span>
          </button>
        );
      })}
    </section>
  );
}
