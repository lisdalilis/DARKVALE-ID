import { useState } from "react";
import { Mail, Lock, User, ArrowRight, Loader2, AlertCircle } from "lucide-react";
import { useApp } from "@/context/AppContext";

export function AuthScreen() {
  const { login, register, authLoading, authError } = useApp();
  const [isLoginMode, setIsLoginMode] = useState(true);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLocalError(null);

    if (!email.trim() || !password.trim()) {
      setLocalError("Email dan password wajib diisi.");
      return;
    }

    if (!isLoginMode) {
      if (!name.trim() || !username.trim()) {
        setLocalError("Nama lengkap dan username wajib diisi.");
        return;
      }
      if (password.length < 6) {
        setLocalError("Password minimal 6 karakter.");
        return;
      }
      const res = await register(email, password, name, username);
      if (!res.success && res.error) {
        setLocalError(res.error);
      }
    } else {
      const res = await login(email, password);
      if (!res.success && res.error) {
        setLocalError(res.error);
      }
    }
  }

  return (
    <div className="relative flex min-h-dvh w-full flex-col justify-center px-6 py-10 bg-background text-foreground overflow-hidden">
      <div className="absolute inset-0 bg-discover-banner opacity-25 blur-3xl pointer-events-none" />

      <div className="relative z-10 mx-auto w-full max-w-[380px]">
        {/* Header with Original Logo */}
        <div className="text-center mb-6">
          <div className="relative inline-block mb-3">
            <div className="absolute inset-0 rounded-2xl bg-accent/30 blur-lg" />
            <img
              src="/assets/aistudio/file_00000000c74882079c16961a97bdbad8_a4a94aeb.png"
              alt="DARKVALE ID Logo"
              className="relative size-20 rounded-2xl object-cover shadow-xl border border-accent/40 mx-auto"
            />
          </div>
          <h1 className="font-display text-2xl font-extrabold italic tracking-tight text-foreground">
            DARKVALE <span className="text-accent">ID</span>
          </h1>
          <p className="mt-0.5 text-xs text-muted-foreground">Chat • Connect • Make Friends</p>
        </div>

        {/* Form Container */}
        <div className="rounded-3xl bg-card/95 border border-border/80 p-6 shadow-xl backdrop-blur-md">
          <div className="flex rounded-full bg-background p-1 mb-5 border border-border/60">
            <button
              type="button"
              onClick={() => {
                setIsLoginMode(true);
                setLocalError(null);
              }}
              className={`flex-1 py-2 text-[13px] font-semibold rounded-full transition-all ${
                isLoginMode
                  ? "bg-primary text-primary-foreground glow-pill-active"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Masuk
            </button>
            <button
              type="button"
              onClick={() => {
                setIsLoginMode(false);
                setLocalError(null);
              }}
              className={`flex-1 py-2 text-[13px] font-semibold rounded-full transition-all ${
                !isLoginMode
                  ? "bg-primary text-primary-foreground glow-pill-active"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Daftar
            </button>
          </div>

          {(localError || authError) && (
            <div className="mb-4 flex items-center gap-2 rounded-xl bg-destructive/15 border border-destructive/30 p-3 text-[12px] text-destructive">
              <AlertCircle className="size-4 shrink-0" />
              <span>{localError || authError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLoginMode && (
              <>
                <div>
                  <label className="block text-[12px] font-medium text-muted-foreground mb-1.5">
                    Nama Lengkap
                  </label>
                  <div className="flex h-11 items-center gap-3 rounded-xl border border-border bg-background px-3 text-[14px] focus-within:border-accent">
                    <User className="size-4 text-muted-foreground shrink-0" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Rara Ayu"
                      className="w-full bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[12px] font-medium text-muted-foreground mb-1.5">
                    Username
                  </label>
                  <div className="flex h-11 items-center gap-3 rounded-xl border border-border bg-background px-3 text-[14px] focus-within:border-accent">
                    <span className="text-muted-foreground">@</span>
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value.replace("@", ""))}
                      placeholder="rara_ayu"
                      className="w-full bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-[12px] font-medium text-muted-foreground mb-1.5">
                Email
              </label>
              <div className="flex h-11 items-center gap-3 rounded-xl border border-border bg-background px-3 text-[14px] focus-within:border-accent">
                <Mail className="size-4 text-muted-foreground shrink-0" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  required
                  className="w-full bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[12px] font-medium text-muted-foreground mb-1.5">
                Password
              </label>
              <div className="flex h-11 items-center gap-3 rounded-xl border border-border bg-background px-3 text-[14px] focus-within:border-accent">
                <Lock className="size-4 text-muted-foreground shrink-0" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="glow-pill-active mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary text-[14px] font-semibold text-primary-foreground transition-transform hover:opacity-95 active:scale-95 disabled:opacity-50"
            >
              {authLoading ? (
                <Loader2 className="size-5 animate-spin" />
              ) : (
                <>
                  <span>{isLoginMode ? "Masuk ke DARKVALE ID" : "Daftar Akun Baru"}</span>
                  <ArrowRight className="size-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
