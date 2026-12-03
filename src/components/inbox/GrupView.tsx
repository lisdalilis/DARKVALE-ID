import { useState } from "react";
import { Search, Plus, Users, Check, X, MessageSquare } from "lucide-react";
import { useApp } from "@/context/AppContext";

export function GrupView() {
  const { groups, createGroup, setSelectedChatId, suggestedUsers } = useApp();
  const [filter, setFilter] = useState<"Semua" | "Favorit" | "Saya">("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [groupName, setGroupName] = useState("");
  const [groupAvatar, setGroupAvatar] = useState("");
  const [selectedMemberIds, setSelectedMemberIds] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredGroups = groups.filter((g) => {
    const matchesSearch = g.name.toLowerCase().includes(searchQuery.toLowerCase());
    if (filter === "Favorit") return matchesSearch; // Can be favorited if needed
    if (filter === "Saya") return matchesSearch; // All groups in 'groups' list are joined by user
    return matchesSearch;
  });

  async function handleCreateGroup(e: React.FormEvent) {
    e.preventDefault();
    if (!groupName.trim()) return;
    setIsSubmitting(true);
    try {
      await createGroup(groupName, groupAvatar, selectedMemberIds);
      setShowCreateModal(false);
      setGroupName("");
      setGroupAvatar("");
      setSelectedMemberIds([]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  }

  function toggleMemberSelection(userId: string) {
    setSelectedMemberIds((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId],
    );
  }

  return (
    <div className="flex flex-1 flex-col px-5 pb-24 pt-4">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-[26px] font-bold tracking-tight text-foreground">Grup</h1>
        <button
          type="button"
          onClick={() => setShowCreateModal(true)}
          aria-label="Buat grup baru"
          className="grid size-10 place-items-center rounded-full bg-primary/20 text-accent hover:bg-primary/30 active:scale-95 transition-transform"
        >
          <Plus className="size-5" strokeWidth={2.2} />
        </button>
      </div>

      {/* Search Input */}
      <div className="mt-3">
        <label className="flex h-11 items-center gap-3 rounded-full border border-border bg-card px-4 text-[14px] text-muted-foreground focus-within:border-accent">
          <Search className="size-4 shrink-0" strokeWidth={2} />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari grup..."
            aria-label="Cari grup"
            className="w-full bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
        </label>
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
              className={`grid h-9 place-items-center rounded-full px-5 text-[14px] transition-all ${
                isActive
                  ? "glow-pill-active bg-primary font-semibold text-primary-foreground"
                  : "bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Groups List */}
      <div className="mt-4 space-y-3">
        {filteredGroups.length === 0 ? (
          <div className="py-16 text-center">
            <div className="mx-auto mb-3 grid size-16 place-items-center rounded-full bg-card text-muted-foreground">
              <Users className="size-8" />
            </div>
            <p className="text-sm font-medium text-foreground">Belum ada grup</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Buat grup baru untuk mulai mengobrol bersama teman-teman Anda.
            </p>
          </div>
        ) : (
          filteredGroups.map((group) => (
            <div
              key={group.id}
              onClick={() => setSelectedChatId(group.id)}
              className="flex cursor-pointer items-center justify-between rounded-2xl bg-card p-4 transition-colors hover:bg-card/80"
            >
              <div className="flex items-center gap-3.5 overflow-hidden">
                <img
                  src={group.avatar}
                  alt={group.name}
                  className="size-12 shrink-0 rounded-full object-cover"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-[15px] font-semibold text-foreground">
                    {group.name}
                  </h3>
                  <p className="truncate text-[12px] text-muted-foreground">{group.lastMessage}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedChatId(group.id);
                }}
                className="glow-pill-active inline-flex h-9 items-center justify-center gap-1.5 rounded-full bg-primary px-4 text-[13px] font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-95"
              >
                <MessageSquare className="size-3.5" /> Buka
              </button>
            </div>
          ))
        )}
      </div>

      {/* Create Group Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-card p-6 border border-border shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[20px] font-bold text-foreground">Buat Grup Baru</h2>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="grid size-8 place-items-center rounded-full bg-muted text-muted-foreground hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleCreateGroup} className="mt-4 space-y-4">
              <div>
                <label className="text-[13px] font-medium text-muted-foreground">Nama Grup</label>
                <input
                  type="text"
                  required
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  placeholder="Contoh: Sahabat Sejati"
                  className="mt-1.5 h-11 w-full rounded-xl border border-border bg-background px-4 text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[13px] font-medium text-muted-foreground">
                  URL Foto Grup (Opsional)
                </label>
                <input
                  type="url"
                  value={groupAvatar}
                  onChange={(e) => setGroupAvatar(e.target.value)}
                  placeholder="https://example.com/avatar.png"
                  className="mt-1.5 h-11 w-full rounded-xl border border-border bg-background px-4 text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[13px] font-medium text-muted-foreground">
                  Pilih Anggota
                </label>
                <div className="mt-2 max-h-48 space-y-2 overflow-y-auto pr-1">
                  {suggestedUsers.length === 0 ? (
                    <p className="text-xs text-muted-foreground py-2 text-center">
                      Belum ada pengguna lain.
                    </p>
                  ) : (
                    suggestedUsers.map((user) => {
                      const isSelected = selectedMemberIds.includes(user.id);
                      return (
                        <div
                          key={user.id}
                          onClick={() => toggleMemberSelection(user.id)}
                          className={`flex cursor-pointer items-center justify-between rounded-xl p-2.5 transition-colors ${
                            isSelected
                              ? "bg-primary/20 border border-primary/50"
                              : "bg-background hover:bg-muted/50"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <img
                              src={user.avatar}
                              alt={user.name}
                              className="size-9 rounded-full object-cover"
                            />
                            <div>
                              <p className="text-sm font-medium text-foreground">{user.name}</p>
                              <p className="text-xs text-muted-foreground">{user.username}</p>
                            </div>
                          </div>
                          <div
                            className={`grid size-5 place-items-center rounded-full border ${
                              isSelected
                                ? "bg-primary border-primary text-primary-foreground"
                                : "border-border"
                            }`}
                          >
                            {isSelected && <Check className="size-3" />}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 h-11 rounded-full border border-border bg-background font-semibold text-foreground hover:bg-muted"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || !groupName.trim()}
                  className="flex-1 h-11 rounded-full bg-primary font-semibold text-primary-foreground shadow-lg hover:opacity-90 disabled:opacity-50"
                >
                  {isSubmitting ? "Membuat..." : "Buat Grup"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
