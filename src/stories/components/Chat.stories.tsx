import type { Meta, StoryObj } from "@storybook/react";

import { Chat } from "@/design-system/components/chat/Chat";

const meta: Meta<typeof Chat> = {
  title: "Components/Chat",
  component: Chat,
};

export default meta;

type Story = StoryObj<typeof Chat>;

export const Default: Story = {
  args: {
    messages: [
      {
        id: "1",
        sender: "Persona",
        text: "Olá! Posso ajudar com suas dúvidas?",
        time: "09:10",
        isOwn: false,
      },
      {
        id: "2",
        sender: "Você",
        text: "Quais são suas expectativas?",
        time: "09:11",
        isOwn: true,
      },
    ],
  },
};
