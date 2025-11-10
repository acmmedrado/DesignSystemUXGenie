import { isAxiosError } from "axios";

export interface ParsedApiError {
  title: string;
  description?: string;
}

interface ApiErrorResponse {
  message?: unknown;
  errors?: unknown;
}

interface ParseApiErrorOptions {
  fallbackMessage: string;
  unexpectedMessage?: string;
}

function extractMessages(value: unknown): string[] {
  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed ? [trimmed] : [];
  }

  if (Array.isArray(value)) {
    return value.flatMap((item) => extractMessages(item));
  }

  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    const prioritizedKeys = ["message", "messages", "details", "errors"];
    const collected = prioritizedKeys.flatMap((key) =>
      key in record ? extractMessages(record[key]) : []
    );

    if (collected.length > 0) {
      return collected;
    }

    return Object.values(record).flatMap((item) => extractMessages(item));
  }

  return [];
}

export function parseApiError(
  error: unknown,
  options: ParseApiErrorOptions
): ParsedApiError {
  const fallbackMessage = options.fallbackMessage.trim();
  const unexpectedMessage = options.unexpectedMessage?.trim();

  if (!isAxiosError(error)) {
    return {
      title: unexpectedMessage ?? fallbackMessage,
    };
  }

  const rawData = error.response?.data;

  if (typeof rawData === "string") {
    const title = rawData.trim();
    if (title) {
      return { title };
    }
  }

  const data = rawData as ApiErrorResponse | undefined;
  const messageValue = data?.message;
  const title =
    (typeof messageValue === "string" && messageValue.trim()) ||
    fallbackMessage;

  const errorDetails = data?.errors;
  const messages = extractMessages(errorDetails);
  const uniqueMessages = Array.from(new Set(messages.filter(Boolean)));

  if (uniqueMessages.length === 0) {
    return { title };
  }

  return {
    title,
    description: uniqueMessages.join("\n"),
  };
}
