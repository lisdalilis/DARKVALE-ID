import { Check, Users, MessageSquare } from "lucide-react";
import { FILTER_CHIPS, type ChatFilter, type ChatItem } from "@/data/mockInbox";
import { cn } from "@/lib/utils";

interface ChatListProps {
  chats: readonly ChatItem[];
  activeFilter: ChatFilter;
  selectedChatId: string | null;
  onFilterChange: (filter: ChatFilter) => void;
  onSelectChat: (chatId: string) => void;
  onFindFriends?: () => void;
}

export function ChatList({
  chats,
  activeFilter,
  selectedChatId,
  onFilterChange,
  onSelectChat,
  onFindFriends,
}: ChatListProps) {
  return (
    <section aria-label="Daftar chat" className="mt-5 flex-1">
      <div role="tablist" aria-label="Filter chat" className="flex gap-2 px-5 text-[14px]">
        {FILTER_CHIPS.map((chip) => {
          const isActive = chip === activeFilter;
          return (
            <button
              key={chip}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onFilterChange(chip)}
              className={cn(
                "grid h-9 place-items-center rounded-full transition-all active:scale-95",
                isActive
                  ? "glow-pill-active bg-primary px-5 font-semibold text-primary-foreground"
                  : "px-4 text-muted-foreground hover:text-foreground",
              )}
            >
              {chip}
            </button>
          );
        })}
      </div>

      {chats.length === 0 ? (
        <div className="px-5 py-16 text-center flex flex-col items-center">
          <div className="grid size-16 place-items-center rounded-full bg-card border border-border text-muted-foreground mb-4">
            <MessageSquare className="size-7" strokeWidth={1.8} />
          </div>
          <p className="text-[16px] font-semibold text-foreground">Belum ada percakapan</p>
          <p className="mt-1 text-[13px] text-muted-foreground max-w-[240px]">
            Temukan teman baru dan mulai mengobrol.
          </p>
          {onFindFriends && (
            <button
              type="button"
              onClick={onFindFriends}
              className="glow-pill-active mt-6 inline-flex h-10 items-center justify-center rounded-full bg-primary px-6 text-[13px] font-semibold text-primary-foreground transition-transform hover:opacity-95 active:scale-95"
            >
              Cari Teman
            </button>
          )}
        </div>
      ) : (
        <ul className="mt-2 pb-24">
          {chats.map((chat) => {
            const isSelected = selectedChatId === chat.id;
            const hasUnread = chat.unreadCount > 0;
            return (
              <li key={chat.id}>
                <button
                  type="button"
                  onClick={() => onSelectChat(chat.id)}
                  className={cn(
                    "flex w-full items-center gap-3 px-5 py-2.5 text-left transition-colors hover:bg-card/70 active:bg-card",
                    isSelected && "bg-card/80",
                  )}
                >
                  {chat.isGroup || !chat.avatar ? (
                    <div
                      aria-hidden="true"
                      className="grid size-12 shrink-0 place-items-center rounded-full bg-primary/20 text-accent"
                    >
                      <Users className="size-6" strokeWidth={2} />
                    </div>
                  ) : (
                    <img
                      src={chat.avatar}
                      alt={chat.name}
                      className="size-12 shrink-0 rounded-full object-cover"
                    />
                  )}

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 text-[15px] font-semibold text-foreground">
                      <span className="truncate">{chat.name}</span>
                      {chat.verified && (
                        <span
                          aria-label="Terverifikasi"
                          className="inline-grid size-3.5 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"
                        >
                          <Check className="size-2.5" strokeWidth={3} />
                        </span>
                      )}
                    </div>
                    <p className="truncate text-[13px] text-muted-foreground">{chat.lastMessage}</p>
                  </div>

                  {hasUnread ? (
                    <div className="shrink-0 text-right">
                      <div className="text-[11px] text-accent">{chat.time}</div>
                      <span
                        aria-label={`${chat.unreadCount} pesan belum dibaca`}
                        className="mt-1 inline-grid size-5 place-items-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground"
                      >
                        {chat.unreadCount}
                      </span>
                    </div>
                  ) : (
                    <div className="mt-1 shrink-0 self-start text-[11px] text-muted-foreground">
                      {chat.time}
                    </div>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
