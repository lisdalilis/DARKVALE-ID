import { User, Lock, Bell, Eye, Globe, HelpCircle, Info, LogOut, ChevronRight } from "lucide-react";
import { useApp } from "@/context/AppContext";

export function ProfilView() {
  const { currentUser, logout } = useApp();

  return (
    <div className="flex flex-1 flex-col px-5 pb-24 pt-4">
      <h1 className="font-display text-[26px] font-bold tracking-tight text-foreground">
        Pengaturan
      </h1>

      {/* Profile Card */}
      <div className="mt-4 flex items-center gap-4 rounded-2xl bg-card p-4">
        <img
          src={currentUser.avatar}
          alt={currentUser.name}
          className="size-16 rounded-full object-cover"
        />
        <div className="min-w-0 flex-1">
          <h2 className="text-[17px] font-bold text-foreground truncate">{currentUser.name}</h2>
          <p className="text-[13px] text-accent font-medium truncate">{currentUser.username}</p>
          <p className="mt-1 text-[12px] text-muted-foreground truncate">{currentUser.bio}</p>
        </div>
      </div>

      {/* Settings Menu List */}
      <div className="mt-6 space-y-1">
        {[
          { label: "Akun", icon: User, action: () => alert("Pengaturan Akun") },
          { label: "Privasi", icon: Lock, action: () => alert("Pengaturan Privasi") },
          { label: "Notifikasi", icon: Bell, action: () => alert("Pengaturan Notifikasi") },
          { label: "Tampilan", icon: Eye, action: () => alert("Pengaturan Tampilan Dark Mode") },
          {
            label: "Bahasa",
            icon: Globe,
            value: "Indonesia",
            action: () => alert("Pilihan Bahasa"),
          },
          { label: "Bantuan", icon: HelpCircle, action: () => alert("Pusat Bantuan DARKVALE ID") },
          { label: "Tentang Aplikasi", icon: Info, action: () => alert("DARKVALE ID v2.4.0") },
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <button
              key={idx}
              type="button"
              onClick={item.action}
              className="flex w-full items-center justify-between rounded-xl p-3 text-left transition-colors hover:bg-card/70"
            >
              <div className="flex items-center gap-3.5">
                <span className="grid size-9 place-items-center rounded-xl bg-primary/20 text-accent">
                  <Icon className="size-4" strokeWidth={2} />
                </span>
                <span className="text-[14px] font-medium text-foreground">{item.label}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                {item.value && <span className="text-[13px]">{item.value}</span>}
                <ChevronRight className="size-4" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Logout Button */}
      <div className="mt-8">
        <button
          type="button"
          onClick={logout}
          className="flex w-full items-center justify-center gap-2 rounded-full border border-border bg-card py-3 text-[14px] font-semibold text-destructive transition-colors hover:bg-destructive/10 active:scale-95"
        >
          <LogOut className="size-4" /> Keluar
        </button>
      </div>
    </div>
  );
}
