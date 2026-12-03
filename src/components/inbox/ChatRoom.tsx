import { useState, useRef, useEffect, useMemo } from "react";
import { ArrowLeft, Check, CheckCheck, Paperclip, Phone, Send, Smile, Video } from "lucide-react";
import { useApp } from "@/context/AppContext";
import avatarRara from "@/assets/avatar-rara.png";

export function ChatRoom() {
  const { selectedChatId, setSelectedChatId, chats, messagesMap, sendMessage } = useApp();
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeChat = chats.find((c) => c.id === selectedChatId) || chats[0];
  const messages = useMemo(() => {
    return (selectedChatId ? messagesMap[selectedChatId] : null) || messagesMap["chat-rara"] || [];
  }, [messagesMap, selectedChatId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!inputText.trim() || !selectedChatId) return;
    sendMessage(selectedChatId, inputText);
    setInputText("");
  }

  function handleAddEmoji(emoji: string) {
    setInputText((prev) => prev + emoji);
  }

  return (
    <div className="flex min-h-dvh w-full flex-col bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-border/60 bg-background/95 px-4 py-3 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSelectedChatId(null)}
            aria-label="Kembali ke inbox"
            className="grid size-10 place-items-center rounded-full text-foreground hover:bg-card active:scale-95"
          >
            <ArrowLeft className="size-5" strokeWidth={2.2} />
          </button>
          <div className="relative">
            <img
              src={activeChat?.avatar || avatarRara}
              alt={activeChat?.name || "Chat"}
              className="size-10 rounded-full object-cover"
            />
            {activeChat?.online && (
              <span className="absolute right-0 bottom-0 size-3 rounded-full border-2 border-background bg-online" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-[15px] font-semibold">
              <span>{activeChat?.name || "Rara Ayu"}</span>
              {activeChat?.verified && (
                <span className="grid size-3.5 place-items-center rounded-full bg-primary text-primary-foreground">
                  <Check className="size-2.5" strokeWidth={3} />
                </span>
              )}
            </div>
            <p className="text-[12px] text-muted-foreground">
              {activeChat?.online ? "Online" : "Offline"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => alert("Memulai panggilan suara...")}
            aria-label="Panggilan suara"
            className="grid size-10 place-items-center rounded-full text-foreground hover:bg-card active:scale-95"
          >
            <Phone className="size-[18px]" strokeWidth={2} />
          </button>
          <button
            type="button"
            onClick={() => alert("Memulai panggilan video...")}
            aria-label="Panggilan video"
            className="grid size-10 place-items-center rounded-full text-foreground hover:bg-card active:scale-95"
          >
            <Video className="size-5" strokeWidth={2} />
          </button>
        </div>
      </header>

      {/* Messages Stream */}
      <main className="flex-1 overflow-y-auto px-4 py-4 pb-20 space-y-3">
        {messages.map((msg) => {
          const isMe = msg.senderId === "me";
          return (
            <div key={msg.id} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-[14px] leading-relaxed shadow-sm ${
                  isMe
                    ? "bg-primary text-primary-foreground rounded-br-xs"
                    : "bg-card text-card-foreground rounded-bl-xs border border-border/50"
                }`}
              >
                <p className="whitespace-pre-wrap">{msg.text}</p>
                <div
                  className={`mt-1 flex items-center justify-end gap-1 text-[10px] ${
                    isMe ? "text-primary-foreground/80" : "text-muted-foreground"
                  }`}
                >
                  <span>{msg.time}</span>
                  {isMe && <CheckCheck className="size-3.5 text-accent" strokeWidth={2.2} />}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </main>

      {/* Input Footer */}
      <footer className="sticky bottom-0 z-20 border-t border-border/60 bg-background/95 px-4 py-3 backdrop-blur-md">
        <form onSubmit={handleSend} className="flex items-center gap-2">
          <div className="relative flex flex-1 items-center rounded-full border border-border bg-card px-4 py-2 text-[14px] focus-within:border-accent">
            <button
              type="button"
              onClick={() => handleAddEmoji(" 😊")}
              aria-label="Tambah emoji"
              className="mr-2 text-muted-foreground hover:text-foreground"
            >
              <Smile className="size-5" strokeWidth={2} />
            </button>
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ketik pesan..."
              className="w-full bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
            <button
              type="button"
              onClick={() => alert("Lampirkan file/foto...")}
              aria-label="Lampirkan file"
              className="ml-2 text-muted-foreground hover:text-foreground"
            >
              <Paperclip className="size-5" strokeWidth={2} />
            </button>
          </div>
          <button
            type="submit"
            disabled={!inputText.trim()}
            aria-label="Kirim pesan"
            className="glow-pill-active grid size-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-transform hover:opacity-95 active:scale-95 disabled:opacity-50"
          >
            <Send className="size-5" strokeWidth={2} />
          </button>
        </form>
      </footer>
    </div>
  );
}
