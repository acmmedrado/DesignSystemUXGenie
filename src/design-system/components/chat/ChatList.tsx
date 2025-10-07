import { useEffect, useRef } from "react";
import { ChatMessage } from "./ChatMessage";
import styles from "./Chat.module.css";
import type { ChatMessageType } from "./Chat";

type ChatListProps = {
  messages: ChatMessageType[];
};

export function ChatList({ messages }: ChatListProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Scroll automático pro final
  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  return (
    <div className={styles.messagesWrapper} ref={scrollRef}>
      {messages.map((message) => (
        <ChatMessage key={message.id} {...message} />
      ))}
    </div>
  );
}
