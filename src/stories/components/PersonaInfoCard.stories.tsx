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

export const Clickable: Story = {
  args: {
    title: "Motivação",
    text: "Aprender a usar a plataforma com confiança.",
    onClick: () => alert("Card clicado"),
  },
};

export const LongContent: Story = {
  args: {
    title: "Contexto",
    text: "Usuária com pouco tempo disponível, precisa de um fluxo simples e direto para finalizar as tarefas diárias sem distrações.",
  },
};
