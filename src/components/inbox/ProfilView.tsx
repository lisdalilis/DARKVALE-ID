import { useState } from "react";
import {
  User,
  Lock,
  Bell,
  Eye,
  Globe,
  HelpCircle,
  Info,
  LogOut,
  ChevronRight,
  Edit3,
  Trash2,
  ShieldAlert,
  X,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export function ProfilView() {
  const { currentUser, updateCurrentUser, logout, deleteAccount } = useApp();
  const [showEditProfileModal, setShowEditProfileModal] = useState(false);
  const [name, setName] = useState(currentUser.name);
  const [bio, setBio] = useState(currentUser.bio);
  const [avatar, setAvatar] = useState(currentUser.avatar);
  const [isUpdating, setIsUpdating] = useState(false);

  const [activeModal, setActiveModal] = useState<string | null>(null);

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    setIsUpdating(true);
    try {
      await updateCurrentUser({ name, bio, avatar });
      setShowEditProfileModal(false);
      alert("Profil berhasil diperbarui!");
    } catch (err) {
      console.error(err);
    } finally {
      setIsUpdating(false);
    }
  }

  return (
    <div className="flex flex-1 flex-col px-5 pb-24 pt-4">
      <h1 className="font-display text-[26px] font-bold tracking-tight text-foreground">
        Pengaturan
      </h1>

      {/* Profile Card */}
      <div className="mt-4 flex items-center justify-between rounded-2xl bg-card p-4">
        <div className="flex items-center gap-4 overflow-hidden">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="size-16 shrink-0 rounded-full object-cover"
          />
          <div className="min-w-0 flex-1">
            <h2 className="text-[17px] font-bold text-foreground truncate">{currentUser.name}</h2>
            <p className="text-[13px] text-accent font-medium truncate">{currentUser.username}</p>
            <p className="mt-1 text-[12px] text-muted-foreground truncate">{currentUser.bio}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowEditProfileModal(true)}
          className="grid size-10 shrink-0 place-items-center rounded-full bg-primary/20 text-accent hover:bg-primary/30"
        >
          <Edit3 className="size-4" />
        </button>
      </div>

      {/* Settings Menu List */}
      <div className="mt-6 space-y-1">
        {[
          { label: "Akun & Keamanan", icon: User, action: () => setActiveModal("akun") },
          { label: "Privasi", icon: Lock, action: () => setActiveModal("privasi") },
          { label: "Notifikasi", icon: Bell, action: () => setActiveModal("notifikasi") },
          { label: "Tampilan", icon: Eye, action: () => setActiveModal("tampilan") },
          {
            label: "Bahasa",
            icon: Globe,
            value: "Indonesia",
            action: () => alert("Bahasa aplikasi: Bahasa Indonesia"),
          },
          { label: "Bantuan", icon: HelpCircle, action: () => setActiveModal("bantuan") },
          { label: "Tentang Aplikasi", icon: Info, action: () => setActiveModal("tentang") },
          {
            label: "Hapus Akun",
            icon: Trash2,
            action: () => {
              if (confirm("Apakah Anda yakin ingin menghapus akun secara permanen?")) {
                deleteAccount();
              }
            },
          },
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

      {/* Edit Profile Modal */}
      {showEditProfileModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-card p-6 border border-border shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[20px] font-bold text-foreground">Edit Profil</h2>
              <button
                type="button"
                onClick={() => setShowEditProfileModal(false)}
                className="grid size-8 place-items-center rounded-full bg-muted text-muted-foreground hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="mt-4 space-y-4">
              <div>
                <label className="text-[13px] font-medium text-muted-foreground">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-border bg-background px-4 text-foreground focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[13px] font-medium text-muted-foreground">Bio</label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={3}
                  className="mt-1.5 w-full rounded-xl border border-border bg-background p-3 text-foreground focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[13px] font-medium text-muted-foreground">
                  URL Foto Profil
                </label>
                <input
                  type="url"
                  value={avatar}
                  onChange={(e) => setAvatar(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-border bg-background px-4 text-foreground focus:border-accent focus:outline-none"
                />
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowEditProfileModal(false)}
                  className="flex-1 h-11 rounded-full border border-border bg-background font-semibold text-foreground hover:bg-muted"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isUpdating}
                  className="flex-1 h-11 rounded-full bg-primary font-semibold text-primary-foreground shadow-lg hover:opacity-90 disabled:opacity-50"
                >
                  {isUpdating ? "Menyimpan..." : "Simpan Perubahan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Info Modals */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-3xl bg-card p-6 border border-border shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display text-[18px] font-bold text-foreground capitalize">
                Pengaturan {activeModal}
              </h3>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="grid size-8 place-items-center rounded-full bg-muted text-muted-foreground hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            </div>
            <p className="text-sm text-muted-foreground">
              {activeModal === "akun" &&
                "Akun Anda terhubung secara aman dengan Firebase Authentication."}
              {activeModal === "privasi" &&
                "Privasi akun Anda diatur dengan zero-trust Firestore Security Rules."}
              {activeModal === "notifikasi" &&
                "Notifikasi pesan dan pertemanan aktif secara real-time."}
              {activeModal === "tampilan" &&
                "DARKVALE ID menggunakan tema gelap eksklusif dan neon ungu."}
              {activeModal === "bantuan" &&
                "Hubungi tim support DARKVALE ID jika membutuhkan bantuan."}
              {activeModal === "tentang" &&
                "DARKVALE ID v2.4.0 — Aplikasi Chat & Sosial Media Modern."}
            </p>
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              className="mt-6 w-full h-10 rounded-full bg-primary font-semibold text-primary-foreground text-sm"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
