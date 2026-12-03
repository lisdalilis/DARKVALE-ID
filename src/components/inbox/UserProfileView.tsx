import { ArrowLeft, Ban, Check, MessageSquare, ShieldAlert, UserPlus } from "lucide-react";
import { useApp } from "@/context/AppContext";

export function UserProfileView() {
  const { viewedUserId, setViewedUserId, suggestedUsers, startChatWithUser, blockUser } = useApp();

  const user = suggestedUsers.find((u) => u.id === viewedUserId) || suggestedUsers[0];

  function handleMessage() {
    startChatWithUser(user);
  }

  function handleBlock() {
    if (window.confirm(`Blokir ${user.name}?`)) {
      blockUser(user.id);
      setViewedUserId(null);
    }
  }

  return (
    <div className="flex min-h-dvh w-full flex-col bg-background text-foreground pb-24">
      {/* Header Back */}
      <header className="sticky top-0 z-20 flex items-center px-4 py-3 bg-background/95 backdrop-blur-md">
        <button
          type="button"
          onClick={() => setViewedUserId(null)}
          aria-label="Kembali"
          className="grid size-10 place-items-center rounded-full text-foreground hover:bg-card active:scale-95"
        >
          <ArrowLeft className="size-5" strokeWidth={2.2} />
        </button>
      </header>

      {/* Profile Details */}
      <div className="px-5 text-center">
        <div className="relative mx-auto size-24">
          <img
            src={user.avatar}
            alt={user.name}
            className="size-24 rounded-full object-cover ring-4 ring-primary/30"
          />
        </div>
        <h1 className="font-display mt-3 text-[22px] font-bold text-foreground flex items-center justify-center gap-1.5">
          <span>{user.name}</span>
          <span className="grid size-4 place-items-center rounded-full bg-primary text-primary-foreground">
            <Check className="size-2.5" strokeWidth={3} />
          </span>
        </h1>
        <p className="text-[13px] text-accent">{user.username}</p>
        <p className="mt-2 text-[13px] text-muted-foreground">{user.bio}</p>

        {/* Stats Row */}
        <div className="mt-6 flex justify-center gap-8 border-y border-border/60 py-4">
          <div>
            <div className="font-display text-[18px] font-bold text-foreground">
              {user.friendsCount}
            </div>
            <div className="text-[11px] text-muted-foreground">Teman</div>
          </div>
          <div>
            <div className="font-display text-[18px] font-bold text-foreground">
              {user.followers}
            </div>
            <div className="text-[11px] text-muted-foreground">Pengikut</div>
          </div>
          <div>
            <div className="font-display text-[18px] font-bold text-foreground">
              {user.following}
            </div>
            <div className="text-[11px] text-muted-foreground">Mengikuti</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 space-y-2.5">
          <button
            type="button"
            onClick={() => alert("Permintaan pertemanan terkirim")}
            className="glow-pill-active flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary text-[14px] font-semibold text-primary-foreground transition-transform hover:opacity-95 active:scale-95"
          >
            <UserPlus className="size-4" /> Tambah Teman
          </button>
          <button
            type="button"
            onClick={handleMessage}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-full border border-border bg-card text-[14px] font-semibold text-foreground transition-colors hover:bg-card/80 active:scale-95"
          >
            <MessageSquare className="size-4" /> Kirim Pesan
          </button>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleBlock}
              className="flex h-10 items-center justify-center gap-1.5 rounded-full border border-border bg-card text-[13px] font-medium text-destructive transition-colors hover:bg-destructive/10"
            >
              <Ban className="size-4" /> Blokir
            </button>
            <button
              type="button"
              onClick={() => alert("Pengguna dilaporkan")}
              className="flex h-10 items-center justify-center gap-1.5 rounded-full border border-border bg-card text-[13px] font-medium text-destructive transition-colors hover:bg-destructive/10"
            >
              <ShieldAlert className="size-4" /> Laporkan
            </button>
          </div>
        </div>

        {/* Posts Tabs & Grid */}
        <div className="mt-8">
          <div className="flex border-b border-border/60 text-[14px] font-semibold text-muted-foreground">
            <button type="button" className="flex-1 pb-3 text-accent border-b-2 border-accent">
              Postingan
            </button>
            <button type="button" className="flex-1 pb-3 hover:text-foreground">
              Foto
            </button>
            <button type="button" className="flex-1 pb-3 hover:text-foreground">
              Tentang
            </button>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            {user.posts.map((postImg, idx) => (
              <div
                key={idx}
                className="aspect-square overflow-hidden rounded-xl bg-card border border-border/40"
              >
                <img
                  src={postImg}
                  alt={`Post ${idx}`}
                  className="size-full object-cover transition-transform hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
