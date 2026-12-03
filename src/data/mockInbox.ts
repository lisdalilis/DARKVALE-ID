export type ChatFilter = "Semua" | "Chat" | "Grup" | "Aktif";
export type NavTabId = "beranda" | "temukan" | "chat" | "notifikasi" | "profil";

export interface OnlineStatus {
  id: string;
  name: string;
  avatar: string;
  online: boolean;
}

export interface ChatItem {
  id: string;
  name: string;
  avatar?: string;
  isGroup: boolean;
  verified?: boolean;
  online: boolean;
  lastMessage: string;
  time: string;
  unreadCount: number;
}

export const FILTER_CHIPS: readonly ChatFilter[] = ["Semua", "Chat", "Grup", "Aktif"];

export const ONLINE_STATUSES: readonly OnlineStatus[] = [];

export const CHAT_ITEMS: readonly ChatItem[] = [];

export function filterChats(
  chats: readonly ChatItem[],
  activeFilter: ChatFilter,
  query: string,
): ChatItem[] {
  const normalized = query.trim().toLowerCase();
  return chats.filter((chat) => {
    if (activeFilter === "Chat" && chat.isGroup) return false;
    if (activeFilter === "Grup" && !chat.isGroup) return false;
    if (activeFilter === "Aktif" && !chat.online) return false;
    if (!normalized) return true;
    return (
      chat.name.toLowerCase().includes(normalized) ||
      chat.lastMessage.toLowerCase().includes(normalized)
    );
  });
}
