import type { Meta, StoryObj } from "@storybook/react";

import { ChatSendButton } from "@/design-system/atoms/ChatSendButton";

const meta: Meta<typeof ChatSendButton> = {
  title: "Atoms/ChatSendButton",
  component: ChatSendButton,
};

export default meta;

type Story = StoryObj<typeof ChatSendButton>;

export const Default: Story = {
  render: () => <ChatSendButton />,
};
