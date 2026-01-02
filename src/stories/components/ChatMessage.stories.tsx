import type { Meta, StoryObj } from "@storybook/react";

import { ChatMessage } from "@/design-system/components/chat/ChatMessage";

const meta: Meta<typeof ChatMessage> = {
  title: "Components/ChatMessage",
  component: ChatMessage,
};

export default meta;

type Story = StoryObj<typeof ChatMessage>;

export const Default: Story = {
  args: {
    id: "msg-1",
    sender: "Persona",
    text: "Vou contar mais detalhes sobre minha rotina.",
    time: "09:15",
    isOwn: false,
  },
};
