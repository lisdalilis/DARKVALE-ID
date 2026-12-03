import { useMemo, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { ONLINE_STATUSES, filterChats, type ChatFilter } from "@/data/mockInbox";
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
  } = useApp();

  const searchInputRef = useRef<HTMLInputElement>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<ChatFilter>("Semua");
  const [selectedStatusId, setSelectedStatusId] = useState<string | null>(null);

  const visibleChats = useMemo(
    () => filterChats(chats, activeFilter, searchQuery),
    [chats, activeFilter, searchQuery],
  );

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
      <div className="mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-background sm:border-x sm:border-border/50">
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
              statuses={ONLINE_STATUSES}
              selectedStatusId={selectedStatusId}
              onSelectStatus={(status) =>
                setSelectedStatusId((current) => (current === status.id ? null : status.id))
              }
              onAddStatus={() => setSelectedStatusId("statusmu")}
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
      </div>
    </div>
  );
}
