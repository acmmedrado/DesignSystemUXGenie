import type { Meta, StoryObj } from "@storybook/react";

import { StartCreatingCta } from "@/design-system/components/buttons/StartCreatingCta";

const meta: Meta<typeof StartCreatingCta> = {
  title: "Components/StartCreatingCta",
  component: StartCreatingCta,
};

export default meta;

type Story = StoryObj<typeof StartCreatingCta>;

export const Default: Story = {
  render: () => <StartCreatingCta />,
};
