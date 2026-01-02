import type { Meta, StoryObj } from "@storybook/react";

import { InfoCard } from "@/pages/Home/components/infoCard";

const meta: Meta<typeof InfoCard> = {
  title: "Pages/InfoCard",
  component: InfoCard,
};

export default meta;

type Story = StoryObj<typeof InfoCard>;

export const Default: Story = {
  args: {
    title: "Templates",
    description: "Modelos prontos para planejar estudos.",
    to: "/templates",
  },
};
