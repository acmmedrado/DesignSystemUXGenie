import type { Meta, StoryObj } from "@storybook/react";

import { PublicFooter } from "@/components/PublicFooter";

const meta: Meta = {
  title: "App/Components",
};

export default meta;

type Story = StoryObj;

export const Footer: Story = {
  render: () => <PublicFooter />,
};
