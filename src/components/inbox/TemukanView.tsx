import { useState } from "react";
import { QrCode, Search, UserPlus, Users, MapPin, Check, ChevronRight } from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { UserProfile } from "@/context/AppContext";

export function TemukanView() {
  const { suggestedUsers, sendRequest, setViewedUserId, setActiveTab } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  const [addedIds, setAddedIds] = useState<string[]>([]);

  const filteredUsers = suggestedUsers.filter(
    (u) =>
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.username.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  async function handleAdd(user: UserProfile) {
    setAddedIds((prev) => [...prev, user.id]);
    await sendRequest(user);
  }

  return (
    <div className="flex flex-1 flex-col px-5 pb-24 pt-4">
      <h1 className="font-display text-[26px] font-bold tracking-tight text-foreground">
        Cari Teman
      </h1>

      {/* Search Input */}
      <div className="mt-3">
        <label className="flex h-11 items-center gap-3 rounded-full border border-border bg-card px-4 text-[14px] text-muted-foreground focus-within:border-accent">
          <Search className="size-4 shrink-0" strokeWidth={2} />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama pengguna..."
            aria-label="Cari nama pengguna"
            className="w-full bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
        </label>
      </div>

      {/* Quick Action Grid */}
      <div className="mt-6 grid grid-cols-4 gap-3 text-center">
        <button
          type="button"
          onClick={() => alert("Membuka kontak...")}
          className="flex flex-col items-center gap-2 rounded-2xl bg-card p-3 transition-colors hover:bg-card/80 active:scale-95"
        >
          <span className="grid size-12 place-items-center rounded-2xl bg-primary/20 text-accent">
            <UserPlus className="size-6" strokeWidth={2} />
          </span>
          <span className="text-[12px] font-medium text-foreground">Kontak Anda</span>
        </button>

        <button
          type="button"
          onClick={() => alert("Scan QR Code...")}
          className="flex flex-col items-center gap-2 rounded-2xl bg-card p-3 transition-colors hover:bg-card/80 active:scale-95"
        >
          <span className="grid size-12 place-items-center rounded-2xl bg-primary/20 text-accent">
            <QrCode className="size-6" strokeWidth={2} />
          </span>
          <span className="text-[12px] font-medium text-foreground">Scan QR</span>
        </button>

        <button
          type="button"
          onClick={() => alert("Mencari orang di sekitar...")}
          className="flex flex-col items-center gap-2 rounded-2xl bg-card p-3 transition-colors hover:bg-card/80 active:scale-95"
        >
          <span className="grid size-12 place-items-center rounded-2xl bg-primary/20 text-accent">
            <MapPin className="size-6" strokeWidth={2} />
          </span>
          <span className="text-[12px] font-medium text-foreground">Orang Sekitar</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("chat")}
          className="flex flex-col items-center gap-2 rounded-2xl bg-card p-3 transition-colors hover:bg-card/80 active:scale-95"
        >
          <span className="grid size-12 place-items-center rounded-2xl bg-primary/20 text-accent">
            <Users className="size-6" strokeWidth={2} />
          </span>
          <span className="text-[12px] font-medium text-foreground">Grup</span>
        </button>
      </div>

      {/* Saran Teman Section */}
      <div className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-[18px] font-bold text-foreground">Saran Teman</h2>
          <button
            type="button"
            onClick={() => alert("Menampilkan semua saran teman...")}
            className="flex items-center text-[12px] font-semibold text-accent hover:underline"
          >
            <span>Lihat Semua</span>
            <ChevronRight className="size-4" />
          </button>
        </div>

        <div className="mt-3 space-y-3">
          {filteredUsers.length === 0 ? (
            <div className="py-12 text-center text-sm text-muted-foreground">
              Belum ada pengguna lain yang terdaftar. Ajak teman Anda bergabung ke DARKVALE ID!
            </div>
          ) : (
            filteredUsers.map((user) => {
              const isAdded = addedIds.includes(user.id);
              return (
                <div
                  key={user.id}
                  className="flex items-center justify-between rounded-2xl bg-card p-3 transition-colors hover:bg-card/80"
                >
                  <div
                    onClick={() => setViewedUserId(user.id)}
                    className="flex flex-1 cursor-pointer items-center gap-3 overflow-hidden"
                  >
                    <div className="relative">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="size-12 rounded-full object-cover"
                      />
                      {user.online && (
                        <span className="absolute right-0 bottom-0 size-3 rounded-full border-2 border-background bg-online" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-[15px] font-semibold text-foreground">
                        {user.name}
                      </h3>
                      <p className="truncate text-[12px] text-muted-foreground">{user.username}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAdd(user)}
                    disabled={isAdded}
                    className={`glow-pill-active inline-flex h-9 items-center justify-center rounded-full px-5 text-[13px] font-semibold transition-all ${
                      isAdded
                        ? "bg-muted text-muted-foreground cursor-default"
                        : "bg-primary text-primary-foreground hover:opacity-90 active:scale-95"
                    }`}
                  >
                    {isAdded ? (
                      <span className="flex items-center gap-1">
                        <Check className="size-3.5" /> Ditambahkan
                      </span>
                    ) : (
                      "Tambah"
                    )}
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
