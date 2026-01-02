import type { Meta, StoryObj } from "@storybook/react";

import { PublicFooter } from "@/components/PublicFooter";

const meta: Meta<typeof PublicFooter> = {
  title: "App/PublicFooter",
  component: PublicFooter,
};

export default meta;

type Story = StoryObj<typeof PublicFooter>;

export const Default: Story = {
  render: () => <PublicFooter />,
};
