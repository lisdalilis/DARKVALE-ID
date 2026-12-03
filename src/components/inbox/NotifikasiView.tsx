import { Crown, Check, X } from "lucide-react";
import { useApp } from "@/context/AppContext";

export function NotifikasiView() {
  const { friendRequests, acceptRequest, rejectRequest } = useApp();

  return (
    <div className="flex flex-1 flex-col px-5 pb-24 pt-4">
      <h1 className="font-display text-[26px] font-bold tracking-tight text-foreground">
        Permintaan Pertemanan
      </h1>
      <p className="mt-1 text-[13px] text-muted-foreground">
        Kelola permintaan pertemanan masuk di DARKVALE ID.
      </p>

      {/* Friend Requests List */}
      <div className="mt-4 space-y-3">
        {friendRequests.length === 0 ? (
          <div className="py-12 text-center text-sm text-muted-foreground">
            Tidak ada permintaan pertemanan baru saat ini.
          </div>
        ) : (
          friendRequests.map((req) => (
            <div key={req.id} className="rounded-2xl bg-card p-4 transition-colors">
              <div className="flex items-center gap-3">
                <img
                  src={req.avatar}
                  alt={req.name}
                  className="size-12 rounded-full object-cover"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="text-[15px] font-semibold text-foreground">{req.name}</h3>
                  <p className="text-[12px] text-muted-foreground">{req.message}</p>
                </div>
              </div>

              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => acceptRequest(req.id, req.senderId)}
                  className="glow-pill-active flex-1 inline-flex h-9 items-center justify-center gap-1 rounded-full bg-primary text-[13px] font-semibold text-primary-foreground transition-all hover:opacity-95 active:scale-95"
                >
                  <Check className="size-4" /> Terima
                </button>
                <button
                  type="button"
                  onClick={() => rejectRequest(req.id)}
                  className="flex-1 inline-flex h-9 items-center justify-center gap-1 rounded-full border border-border bg-background text-[13px] font-semibold text-foreground transition-all hover:bg-destructive/20 hover:text-destructive active:scale-95"
                >
                  <X className="size-4" /> Tolak
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Premium Upgrade Banner */}
      <div className="mt-8 rounded-[22px] bg-discover-banner p-5 text-center shadow-lg relative overflow-hidden">
        <div className="absolute -right-4 -bottom-4 opacity-15">
          <Crown className="size-36 text-primary-foreground" />
        </div>
        <div className="relative z-10 flex flex-col items-center">
          <div className="grid size-12 place-items-center rounded-2xl bg-accent text-accent-foreground shadow-md mb-3">
            <Crown className="size-7" strokeWidth={2} />
          </div>
          <h2 className="font-display text-[20px] font-extrabold text-primary-foreground">
            DARKVALE ID <span className="text-accent">Premium</span>
          </h2>
          <p className="mt-1 text-[13px] text-primary-foreground/90 max-w-[260px]">
            Nikmati fitur lebih lengkap dengan versi Premium!
          </p>
          <button
            type="button"
            onClick={() => alert("Mengalihkan ke halaman Upgrade Premium...")}
            className="mt-4 inline-flex h-10 w-full items-center justify-center rounded-full bg-background text-[13px] font-semibold text-foreground shadow-md transition-transform hover:bg-card active:scale-95"
          >
            Upgrade Sekarang
          </button>
        </div>
      </div>
    </div>
  );
}
