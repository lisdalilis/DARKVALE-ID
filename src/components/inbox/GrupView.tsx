import { useState } from "react";
import { Search, Plus, Users, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface GroupItem {
  id: string;
  name: string;
  membersCount: number;
  category: "Semua" | "Favorit" | "Saya";
  joined: boolean;
}

const INITIAL_GROUPS: GroupItem[] = [
  { id: "g1", name: "Sahabat Sejati", membersCount: 124, category: "Favorit", joined: true },
  { id: "g2", name: "Dunia Gaming", membersCount: 87, category: "Semua", joined: false },
  { id: "g3", name: "Keluarga Besar", membersCount: 56, category: "Saya", joined: true },
  { id: "g4", name: "Anime Lovers", membersCount: 73, category: "Semua", joined: false },
  { id: "g5", name: "Musik Indonesia", membersCount: 102, category: "Favorit", joined: false },
  { id: "g6", name: "Traveling", membersCount: 68, category: "Semua", joined: false },
];

export function GrupView() {
  const [filter, setFilter] = useState<"Semua" | "Favorit" | "Saya">("Semua");
  const [groups, setGroups] = useState<GroupItem[]>(INITIAL_GROUPS);

  const filteredGroups = groups.filter((g) => {
    if (filter === "Favorit") return g.category === "Favorit";
    if (filter === "Saya") return g.joined;
    return true;
  });

  function toggleJoin(id: string) {
    setGroups((prev) =>
      prev.map((g) =>
        g.id === id
          ? {
              ...g,
              joined: !g.joined,
              membersCount: g.joined ? g.membersCount - 1 : g.membersCount + 1,
            }
          : g,
      ),
    );
  }

  return (
    <div className="flex flex-1 flex-col px-5 pb-24 pt-4">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-[26px] font-bold tracking-tight text-foreground">Grup</h1>
        <button
          type="button"
          onClick={() => alert("Buat grup baru...")}
          aria-label="Buat grup baru"
          className="grid size-10 place-items-center rounded-full bg-primary/20 text-accent hover:bg-primary/30"
        >
          <Plus className="size-5" strokeWidth={2.2} />
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="mt-4 flex gap-2">
        {(["Semua", "Favorit", "Saya"] as const).map((tab) => {
          const isActive = filter === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={cn(
                "grid h-9 place-items-center rounded-full px-5 text-[14px] transition-all",
                isActive
                  ? "glow-pill-active bg-primary font-semibold text-primary-foreground"
                  : "bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Groups List */}
      <div className="mt-4 space-y-3">
        {filteredGroups.map((group) => (
          <div
            key={group.id}
            className="flex items-center justify-between rounded-2xl bg-card p-4 transition-colors"
          >
            <div className="flex items-center gap-3.5">
              <div className="grid size-12 shrink-0 place-items-center rounded-full bg-primary/20 text-accent">
                <Users className="size-6" strokeWidth={2} />
              </div>
              <div>
                <h3 className="text-[15px] font-semibold text-foreground">{group.name}</h3>
                <p className="text-[12px] text-muted-foreground">{group.membersCount} anggota</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => toggleJoin(group.id)}
              className={cn(
                "glow-pill-active inline-flex h-9 items-center justify-center rounded-full px-5 text-[13px] font-semibold transition-all",
                group.joined
                  ? "bg-muted text-muted-foreground hover:bg-destructive/20 hover:text-destructive"
                  : "bg-primary text-primary-foreground hover:opacity-90 active:scale-95",
              )}
            >
              {group.joined ? (
                <span className="flex items-center gap-1">
                  <Check className="size-3.5" /> Gabung
                </span>
              ) : (
                "Gabung"
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
