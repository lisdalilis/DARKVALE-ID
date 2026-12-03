import { describe, expect, it } from "vitest";
import { CHAT_ITEMS, filterChats, type ChatItem } from "@/data/mockInbox";

describe("DARKVALE ID inbox filters", () => {
  it("starts with empty chat items as requested", () => {
    expect(CHAT_ITEMS).toHaveLength(0);
  });

  it("filters chats correctly with sample items", () => {
    const sampleChats: ChatItem[] = [
      {
        id: "1",
        name: "Alpha",
        isGroup: false,
        online: true,
        lastMessage: "Hello",
        time: "10.00",
        unreadCount: 0,
      },
      {
        id: "2",
        name: "Beta Group",
        isGroup: true,
        online: false,
        lastMessage: "Meeting",
        time: "11.00",
        unreadCount: 1,
      },
    ];

    expect(filterChats(sampleChats, "Semua", "")).toHaveLength(2);
    expect(filterChats(sampleChats, "Chat", "")).toHaveLength(1);
    expect(filterChats(sampleChats, "Grup", "")).toHaveLength(1);
    expect(filterChats(sampleChats, "Aktif", "")).toHaveLength(1);
    expect(filterChats(sampleChats, "Semua", "alpha")).toHaveLength(1);
  });
});
