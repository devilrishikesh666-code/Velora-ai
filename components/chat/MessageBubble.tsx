import type { ChatMessage } from "@/lib/types";
import Avatar from "@/components/ui/Avatar";
import MessageActions from "./MessageActions";

function timeLabel(createdAt: ChatMessage["createdAt"]): string {
  const d = new Date(createdAt as number);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

export default function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";
  const name = isUser ? "You" : "Velora";
  return (
    <div className={`vl-msg vl-msg--${isUser ? "user" : "assistant"}`}>
      <Avatar name={name} variant={isUser ? "user" : "assistant"} size={38} />
      <div className="vl-msg__body">
        <div className="vl-msg__meta"><span>{name}</span><time>{timeLabel(message.createdAt)}</time></div>
        <div className="vl-bubble">{message.content}</div>
        {!isUser ? <MessageActions text={message.content} /> : null}
      </div>
    </div>
  );
}
