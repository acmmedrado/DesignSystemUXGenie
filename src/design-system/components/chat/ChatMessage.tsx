import styles from "./Chat.module.css";
import clsx from "clsx";

export type ChatMessageType = {
  id: string;
  sender: string;
  text: string;
  time: string;
  isOwn: boolean;
};

export function ChatMessage({ sender, text, time, isOwn }: ChatMessageType) {
  // se o sender estiver vazio, mostra "Persona"
  const displayName = !isOwn ? sender || "Persona" : null;

  return (
    <div
      className={clsx(
        styles.messageWrapper,
        isOwn ? styles.sent : styles.received
      )}
    >
      <div className={styles.messageBubble}>
        {/* nome dentro da bolha apenas nas respostas */}
        {!isOwn && displayName && (
          <span className={styles.sender}>{displayName}</span>
        )}

        <p className={styles.text}>{text}</p>
        <span className={styles.time}>{time}</span>
      </div>
    </div>
  );
}
