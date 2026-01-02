import type { Meta, StoryObj } from "@storybook/react";

import { Textarea } from "@/design-system/atoms/textarea";

const meta: Meta<typeof Textarea> = {
  title: "Atoms/Textarea",
  component: Textarea,
};

export default meta;

type Story = StoryObj<typeof Textarea>;

export const Default: Story = {
  args: {
    placeholder: "Conte mais detalhes",
  },
};
