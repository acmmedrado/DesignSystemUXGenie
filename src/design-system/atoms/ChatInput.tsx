import { forwardRef } from "react";
import type { InputHTMLAttributes } from "react";

type ChatInputProps = InputHTMLAttributes<HTMLInputElement>;

export const ChatInput = forwardRef<HTMLInputElement, ChatInputProps>(
  ({ className = "", ...props }, ref) => (
    <input ref={ref} className={`chat-input ${className}`} {...props} />
  )
);

ChatInput.displayName = "ChatInput";
