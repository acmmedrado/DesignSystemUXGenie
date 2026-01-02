import type { Meta, StoryObj } from "@storybook/react";

import { PersonasSection } from "@/pages/Home/components/personaSection";

const meta: Meta<typeof PersonasSection> = {
  title: "Pages/PersonasSection",
  component: PersonasSection,
};

export default meta;

type Story = StoryObj<typeof PersonasSection>;

export const Default: Story = {
  render: () => <PersonasSection personas={[]} />,
};
