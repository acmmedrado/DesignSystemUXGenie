import type { Meta, StoryObj } from "@storybook/react";

import { PersonaInfoCard } from "@/design-system/components/personaInfoCard";

const meta: Meta<typeof PersonaInfoCard> = {
  title: "Components/PersonaInfoCard",
  component: PersonaInfoCard,
};

export default meta;

type Story = StoryObj<typeof PersonaInfoCard>;

export const Default: Story = {
  args: {
    title: "Objetivo principal",
    text: "Concluir o cadastro rapidamente.",
  },
};
