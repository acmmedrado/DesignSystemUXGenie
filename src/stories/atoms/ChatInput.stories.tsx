import type { Meta, StoryObj } from "@storybook/react";

import { ChatInput } from "@/design-system/atoms/ChatInput";

const meta: Meta<typeof ChatInput> = {
  title: "Atoms/ChatInput",
  component: ChatInput,
};

export default meta;

type Story = StoryObj<typeof ChatInput>;

export const Default: Story = {
  args: {
    placeholder: "Digite sua mensagem",
  },
};
