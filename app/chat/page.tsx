import type { Metadata } from "next";
import ChatWindow from "@/components/chat/ChatWindow";

export const metadata: Metadata = {
  title: "Chat — Velora",
  description: "Talk with Velora, the cinematic AI assistant made by Rishikesh.",
};

export default function ChatPage() {
  return (
    <div className="vl-chat-page">
      <div className="vl-container">
        <ChatWindow />
      </div>
    </div>
  );
}
