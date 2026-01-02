import type { Meta, StoryObj } from "@storybook/react";

import { Notifications } from "@/pages/Home/components/notifications";

const meta: Meta<typeof Notifications> = {
  title: "Pages/Notifications",
  component: Notifications,
};

export default meta;

type Story = StoryObj<typeof Notifications>;

export const Default: Story = {
  render: () => <Notifications />,
};
