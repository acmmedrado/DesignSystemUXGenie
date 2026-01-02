import type { Meta, StoryObj } from "@storybook/react";

import { ChatList } from "@/design-system/components/chat/ChatList";

const meta: Meta<typeof ChatList> = {
  title: "Components/ChatList",
  component: ChatList,
};

export default meta;

type Story = StoryObj<typeof ChatList>;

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
