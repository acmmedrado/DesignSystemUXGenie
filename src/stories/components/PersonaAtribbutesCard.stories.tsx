import type { Meta, StoryObj } from "@storybook/react";

import { PersonaAtribbutesCard } from "@/design-system/components/personaAtribbutesCard";

const meta: Meta<typeof PersonaAtribbutesCard> = {
  title: "Components/PersonaAtribbutesCard",
  component: PersonaAtribbutesCard,
};

export default meta;

type Story = StoryObj<typeof PersonaAtribbutesCard>;

export const Default: Story = {
  render: () => (
    <div className="max-w-sm">
      <PersonaAtribbutesCard atribbuteName="Empatia" progressLevel={72} />
    </div>
  ),
};
