import type { Meta, StoryObj } from "@storybook/react";

import { Button } from "@/design-system/atoms/button";

const meta: Meta<typeof Button> = {
  title: "Atoms/Button",
  component: Button,
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  render: () => (
    <Button className="btn btn--round btn--md btn--degrade">Primário</Button>
  ),
};

export const Secondary: Story = {
  render: () => (
    <Button className="btn btn--round btn--md btn--white">Secundário</Button>
  ),
};
