import type { Meta, StoryObj } from "@storybook/react";

import { Badge } from "@/design-system/atoms/badge";

const meta: Meta<typeof Badge> = {
  title: "Atoms/Badge",
  component: Badge,
};

export default meta;

type Story = StoryObj<typeof Badge>;

export const Default: Story = {
  render: () => <Badge>Beta</Badge>,
};

export const Outline: Story = {
  render: () => <Badge variant="outline">Novo</Badge>,
};
