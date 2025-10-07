import { ChatInput } from "@/design-system/atoms/ChatInput";
import { ChatSendButton } from "@/design-system/atoms/ChatSendButton";
import { ChatList } from "./ChatList";
import styles from "./Chat.module.css";

export type ChatMessageType = {
  id: string;
  sender: string;
  text: string;
  time: string;
  isOwn: boolean;
};

type ChatProps = {
  messages: ChatMessageType[];
  onSend?: (text: string) => void;
};

export function Chat({ messages, onSend }: ChatProps) {
  return (
    <div className={styles.chatRoot}>
      <div className={styles.chatScrollArea}>
        <ChatList messages={messages} />
      </div>

      <div className={styles.inputWrapper}>
        <ChatInput placeholder="Converse com a persona..." />
        <ChatSendButton onClick={() => onSend?.("mensagem")} />
      </div>
    </div>
  );
}
