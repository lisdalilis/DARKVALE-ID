import { Loader2 } from "lucide-react";

export function SplashScreen() {
  return (
    <div className="relative flex min-h-dvh w-full flex-col items-center justify-center bg-black px-4 text-center overflow-hidden animate-fadeIn">
      {/* Soft purple glow background */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/30 via-transparent to-transparent opacity-60 blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center max-w-[280px]">
        {/* Original Logo Image */}
        <div className="relative mb-6">
          <div className="absolute inset-0 rounded-3xl bg-accent/30 blur-xl animate-pulse" />
          <img
            src="/assets/aistudio/file_00000000c74882079c16961a97bdbad8_a4a94aeb.png"
            alt="DARKVALE ID Logo"
            className="relative size-36 rounded-3xl object-cover shadow-2xl border border-accent/40"
          />
        </div>

        <h1 className="font-display text-3xl font-extrabold italic tracking-tight text-foreground">
          DARKVALE <span className="text-accent">ID</span>
        </h1>
        <p className="mt-1 text-[13px] text-muted-foreground tracking-wide">
          Chat • Connect • Make Friends
        </p>

        <div className="mt-10 flex items-center gap-2 text-muted-foreground text-xs">
          <Loader2 className="size-4 animate-spin text-accent" />
          <span>Memuat aplikasi...</span>
        </div>
      </div>
    </div>
  );
}
