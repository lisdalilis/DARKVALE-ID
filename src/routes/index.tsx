import { useMemo, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search, X, Plus, Trash2 } from "lucide-react";
import { filterChats, type ChatFilter } from "@/data/mockInbox";
import { InboxHeader } from "@/components/inbox/InboxHeader";
import { DiscoverBanner } from "@/components/inbox/DiscoverBanner";
import { OnlineStatusRow } from "@/components/inbox/OnlineStatusRow";
import { ChatList } from "@/components/inbox/ChatList";
import { BottomNav } from "@/components/inbox/BottomNav";
import { SplashScreen } from "@/components/inbox/SplashScreen";
import { ChatRoom } from "@/components/inbox/ChatRoom";
import { TemukanView } from "@/components/inbox/TemukanView";
import { GrupView } from "@/components/inbox/GrupView";
import { NotifikasiView } from "@/components/inbox/NotifikasiView";
import { ProfilView } from "@/components/inbox/ProfilView";
import { UserProfileView } from "@/components/inbox/UserProfileView";
import { AuthScreen } from "@/components/auth/AuthScreen";
import { AppProvider, useApp } from "@/context/AppContext";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DARKVALE ID — Chat & Temukan Teman" },
      { name: "description", content: "Chat • Connect • Make Friends di DARKVALE ID" },
      { property: "og:title", content: "DARKVALE ID — Chat & Temukan Teman" },
      { property: "og:description", content: "Chat • Connect • Make Friends di DARKVALE ID" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AppIndexPage,
});

function AppIndexPage() {
  return (
    <AppProvider>
      <MainContainer />
    </AppProvider>
  );
}

function MainContainer() {
  const {
    showSplash,
    authLoading,
    isLoggedIn,
    activeTab,
    setActiveTab,
    selectedChatId,
    setSelectedChatId,
    viewedUserId,
    chats,
    friendRequests,
    stories,
    createStory,
    deleteStory,
    currentUser,
  } = useApp();

  const searchInputRef = useRef<HTMLInputElement>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<ChatFilter>("Semua");
  const [selectedStoryId, setSelectedStoryId] = useState<string | null>(null);
  const [showAddStoryModal, setShowAddStoryModal] = useState(false);
  const [storyCaption, setStoryCaption] = useState("");
  const [storyMediaUrl, setStoryMediaUrl] = useState("");
  const [isSubmittingStory, setIsSubmittingStory] = useState(false);

  const visibleChats = useMemo(
    () => filterChats(chats, activeFilter, searchQuery),
    [chats, activeFilter, searchQuery],
  );

  const mappedStatuses = useMemo(() => {
    return stories.map((s) => ({
      id: s.id,
      name: s.userName,
      avatar: s.userAvatar,
      online: true,
      mediaUrl: s.mediaUrl,
      caption: s.caption,
      userId: s.userId,
    }));
  }, [stories]);

  const activeStory = useMemo(() => {
    return stories.find((s) => s.id === selectedStoryId);
  }, [stories, selectedStoryId]);

  async function handleCreateStory(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmittingStory(true);
    try {
      await createStory(storyMediaUrl, storyCaption);
      setShowAddStoryModal(false);
      setStoryCaption("");
      setStoryMediaUrl("");
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmittingStory(false);
    }
  }

  if (showSplash || authLoading) {
    return <SplashScreen />;
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-dvh w-full bg-background text-foreground">
        <div className="mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-background sm:border-x sm:border-border/50">
          <AuthScreen />
        </div>
      </div>
    );
  }

  if (selectedChatId) {
    return (
      <div className="min-h-dvh w-full bg-background text-foreground">
        <div className="mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-background sm:border-x sm:border-border/50">
          <ChatRoom />
        </div>
      </div>
    );
  }

  if (viewedUserId) {
    return (
      <div className="min-h-dvh w-full bg-background text-foreground">
        <div className="mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-background sm:border-x sm:border-border/50">
          <UserProfileView />
        </div>
      </div>
    );
  }

  function handleFocusSearch() {
    setActiveTab("beranda");
    requestAnimationFrame(() => searchInputRef.current?.focus());
  }

  function handleSelectChat(chatId: string) {
    setSelectedChatId(chatId);
  }

  return (
    <div className="min-h-dvh w-full bg-background text-foreground">
      <div className="mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-background sm:border-x sm:border-border/50 relative">
        <InboxHeader onSearchClick={handleFocusSearch} onMoreClick={() => setActiveTab("profil")} />

        {activeTab === "beranda" ? (
          <main className="flex flex-1 flex-col pb-24">
            <div className="px-5">
              <label className="flex h-11 items-center gap-3 rounded-full border border-border bg-card px-4 text-[14px] text-muted-foreground transition-colors focus-within:border-accent/70">
                <Search className="size-4 shrink-0" strokeWidth={2} />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Cari chat atau teman..."
                  aria-label="Cari chat atau teman"
                  className="w-full bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Hapus pencarian"
                    className="grid size-6 shrink-0 place-items-center rounded-full text-muted-foreground hover:text-foreground"
                  >
                    <X className="size-3.5" />
                  </button>
                )}
              </label>
            </div>

            <DiscoverBanner onFindFriends={() => setActiveTab("temukan")} />

            <OnlineStatusRow
              statuses={mappedStatuses}
              selectedStatusId={selectedStoryId}
              onSelectStatus={(status) => setSelectedStoryId(status.id)}
              onAddStatus={() => setShowAddStoryModal(true)}
            />

            <ChatList
              chats={visibleChats}
              activeFilter={activeFilter}
              selectedChatId={selectedChatId}
              onFilterChange={setActiveFilter}
              onSelectChat={handleSelectChat}
              onFindFriends={() => setActiveTab("temukan")}
            />
          </main>
        ) : activeTab === "temukan" ? (
          <TemukanView />
        ) : activeTab === "chat" ? (
          <GrupView />
        ) : activeTab === "notifikasi" ? (
          <NotifikasiView />
        ) : activeTab === "profil" ? (
          <ProfilView />
        ) : null}

        <BottomNav
          activeTab={activeTab}
          notificationCount={friendRequests.length}
          onTabChange={setActiveTab}
        />

        {/* Add Story Modal */}
        {showAddStoryModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
            <div className="w-full max-w-md rounded-3xl bg-card p-6 border border-border shadow-2xl">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-[20px] font-bold text-foreground">
                  Buat Status Baru
                </h2>
                <button
                  type="button"
                  onClick={() => setShowAddStoryModal(false)}
                  className="grid size-8 place-items-center rounded-full bg-muted text-muted-foreground hover:text-foreground"
                >
                  <X className="size-4" />
                </button>
              </div>

              <form onSubmit={handleCreateStory} className="mt-4 space-y-4">
                <div>
                  <label className="text-[13px] font-medium text-muted-foreground">
                    Keterangan / Caption
                  </label>
                  <input
                    type="text"
                    required
                    value={storyCaption}
                    onChange={(e) => setStoryCaption(e.target.value)}
                    placeholder="Bagaimana hari Anda?"
                    className="mt-1.5 h-11 w-full rounded-xl border border-border bg-background px-4 text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-[13px] font-medium text-muted-foreground">
                    URL Gambar/Media (Opsional)
                  </label>
                  <input
                    type="url"
                    value={storyMediaUrl}
                    onChange={(e) => setStoryMediaUrl(e.target.value)}
                    placeholder="https://example.com/image.jpg"
                    className="mt-1.5 h-11 w-full rounded-xl border border-border bg-background px-4 text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
                  />
                </div>

                <div className="pt-2 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setShowAddStoryModal(false)}
                    className="flex-1 h-11 rounded-full border border-border bg-background font-semibold text-foreground hover:bg-muted"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmittingStory || !storyCaption.trim()}
                    className="flex-1 h-11 rounded-full bg-primary font-semibold text-primary-foreground shadow-lg hover:opacity-90 disabled:opacity-50"
                  >
                    {isSubmittingStory ? "Memposting..." : "Bagikan Status"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* View Story Modal */}
        {activeStory && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md">
            <div className="relative w-full max-w-sm rounded-3xl bg-card border border-border overflow-hidden shadow-2xl flex flex-col max-h-[80vh]">
              <div className="flex items-center justify-between p-4 border-b border-border">
                <div className="flex items-center gap-3">
                  <img
                    src={activeStory.userAvatar}
                    alt={activeStory.userName}
                    className="size-10 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      {activeStory.userName}
                    </h3>
                    <p className="text-[11px] text-muted-foreground">Status Terbaru</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedStoryId(null)}
                  className="grid size-8 place-items-center rounded-full bg-muted text-muted-foreground hover:text-foreground"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="flex-1 p-6 flex flex-col items-center justify-center text-center overflow-y-auto">
                <img
                  src={activeStory.mediaUrl}
                  alt="Story media"
                  className="max-h-64 w-full rounded-2xl object-cover mb-4 border border-border"
                />
                <p className="text-base text-foreground font-medium">{activeStory.caption}</p>
              </div>

              {activeStory.userId === currentUser.id && (
                <div className="p-4 border-t border-border flex justify-end">
                  <button
                    type="button"
                    onClick={async () => {
                      await deleteStory(activeStory.id);
                      setSelectedStoryId(null);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-destructive/25 px-4 py-2 text-xs font-semibold text-destructive hover:bg-destructive/30"
                  >
                    <Trash2 className="size-3.5" /> Hapus Status
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
