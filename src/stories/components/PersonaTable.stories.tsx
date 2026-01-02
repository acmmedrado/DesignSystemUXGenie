import type { Meta, StoryObj } from "@storybook/react";

import { PersonaTable } from "@/design-system/components/PersonaTable";

const meta: Meta<typeof PersonaTable> = {
  title: "Components/PersonaTable",
  component: PersonaTable,
};

export default meta;

type Story = StoryObj<typeof PersonaTable>;

export const Empty: Story = {
  render: () => <PersonaTable data={[]} />,
};
