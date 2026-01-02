import type { Meta, StoryObj } from "@storybook/react";

import { HeroIntro } from "@/pages/Home/components/HeroIntro";

const meta: Meta<typeof HeroIntro> = {
  title: "Pages/HeroIntro",
  component: HeroIntro,
};

export default meta;

type Story = StoryObj<typeof HeroIntro>;

export const Default: Story = {
  render: () => <HeroIntro />,
};
