import { Bell, Home, MessageSquare, Search, User } from "lucide-react";
import type { NavTabId } from "@/data/mockInbox";
import { cn } from "@/lib/utils";

interface BottomNavProps {
  activeTab: NavTabId;
  notificationCount: number;
  onTabChange: (tab: NavTabId) => void;
}

const TABS: readonly { id: NavTabId; label: string; icon: typeof Home }[] = [
  { id: "beranda", label: "Beranda", icon: Home },
  { id: "temukan", label: "Temukan", icon: Search },
  { id: "chat", label: "Chat", icon: MessageSquare },
  { id: "notifikasi", label: "Notifikasi", icon: Bell },
  { id: "profil", label: "Profil", icon: User },
];

export function BottomNav({ activeTab, notificationCount, onTabChange }: BottomNavProps) {
  return (
    <nav
      aria-label="Navigasi utama"
      className="pointer-events-none sticky bottom-0 mt-auto px-4 pt-2 pb-5"
    >
      <div className="glow-capsule-nav pointer-events-auto flex h-16 items-center justify-around rounded-full border border-border bg-card/95 px-2 text-[10px] backdrop-blur-md">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          const showBadge = tab.id === "notifikasi" && notificationCount > 0;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "relative flex min-w-12 flex-col items-center gap-0.5 py-1 transition-colors active:scale-95",
                isActive
                  ? "font-semibold text-accent"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Icon className="size-[22px]" strokeWidth={2} />
              <span>{tab.label}</span>
              {showBadge && (
                <span
                  aria-label={`${notificationCount} notifikasi`}
                  className="absolute -top-0.5 right-1 grid size-4 place-items-center rounded-full bg-accent text-[9px] font-semibold text-accent-foreground"
                >
                  {notificationCount}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
