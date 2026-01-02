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
    <div className="grid max-w-xl gap-4 sm:grid-cols-2">
      <div className="rounded-[12px] bg-white p-4 shadow-sm">
        <PersonaAtribbutesCard atribbuteName="Empatia" progressLevel={72} />
      </div>
      <div className="rounded-[12px] bg-white p-4 shadow-sm">
        <PersonaAtribbutesCard atribbuteName="Curiosidade" progressLevel={35} />
      </div>
    </div>
  ),
};

export const Clickable: Story = {
  render: () => (
    <div className="max-w-sm rounded-[12px] bg-white p-4 shadow-sm">
      <PersonaAtribbutesCard
        atribbuteName="Colaboração"
        progressLevel={88}
        onClick={() => alert("Atributo selecionado")}
      />
    </div>
  ),
};
