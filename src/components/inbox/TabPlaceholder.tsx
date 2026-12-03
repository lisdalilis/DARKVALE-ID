import { Bell, Compass, MessageSquare, User } from "lucide-react";
import type { NavTabId } from "@/data/mockInbox";

interface TabPlaceholderProps {
  tab: Exclude<NavTabId, "beranda">;
  onBackToInbox: () => void;
}

const TAB_COPY: Record<
  Exclude<NavTabId, "beranda">,
  { title: string; subtitle: string; icon: typeof Compass }
> = {
  temukan: {
    title: "Temukan Teman",
    subtitle: "Jelajahi pengguna aktif di sekitarmu dan perluas koneksi di DARKVALE ID.",
    icon: Compass,
  },
  chat: {
    title: "Ruang Obrolan",
    subtitle: "Semua percakapan pribadi dan grupmu tampil ringkas di halaman Beranda.",
    icon: MessageSquare,
  },
  notifikasi: {
    title: "Notifikasi",
    subtitle: "Kamu punya 8 aktivitas terbaru dari teman dan grup DARKVALE ID.",
    icon: Bell,
  },
  profil: {
    title: "Profil DARKVALE ID",
    subtitle: "Kelola identitas, status aktif, dan preferensi tampilan akunmu di sini.",
    icon: User,
  },
};

export function TabPlaceholder({ tab, onBackToInbox }: TabPlaceholderProps) {
  const { title, subtitle, icon: Icon } = TAB_COPY[tab];

  return (
    <section className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
      <div className="glow-pill-active grid size-16 place-items-center rounded-full bg-primary/20 text-accent">
        <Icon className="size-7" strokeWidth={2} />
      </div>
      <h2 className="font-display mt-5 text-[24px] font-bold tracking-tight text-foreground">
        {title}
      </h2>
      <p className="mt-2 max-w-[260px] text-[13px] leading-relaxed text-muted-foreground">
        {subtitle}
      </p>
      <button
        type="button"
        onClick={onBackToInbox}
        className="glow-pill-active mt-6 inline-flex h-10 items-center justify-center rounded-full bg-primary px-6 text-[13px] font-semibold text-primary-foreground transition-transform hover:opacity-95 active:scale-95"
      >
        Kembali ke Inbox
      </button>
    </section>
  );
}
