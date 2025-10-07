import { Send2 } from "iconsax-reactjs";
import type { ButtonHTMLAttributes } from "react";

type ChatSendButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  isSending?: boolean;
};

export function ChatSendButton({
  isSending,
  className = "",
  ...props
}: ChatSendButtonProps) {
  return (
    <button
      type="submit"
      disabled={isSending}
      {...props}
      className={`chat-send-button ${className}`}
    >
      <Send2 color="white" className="size-5" />
    </button>
  );
}
