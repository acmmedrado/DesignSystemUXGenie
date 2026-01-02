import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";

import { SwitchSmall } from "@/design-system/atoms/SwitchSmall";

const meta: Meta<typeof SwitchSmall> = {
  title: "Atoms/SwitchSmall",
  component: SwitchSmall,
};

export default meta;

type Story = StoryObj<typeof SwitchSmall>;

export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <span className="typo-body-2 text-[var(--dark-charcoal)]">Ativo</span>
        <SwitchSmall checked />
      </div>
      <div className="flex items-center gap-3">
        <span className="typo-body-2 text-[var(--dark-charcoal)]">Inativo</span>
        <SwitchSmall checked={false} />
      </div>
      <div className="flex items-center gap-3">
        <span className="typo-body-2 text-[var(--dark-charcoal)]">
          Desabilitado
        </span>
        <SwitchSmall checked disabled />
      </div>
    </div>
  ),
};

export const Interactive: Story = {
  render: () => {
    const [checked, setChecked] = useState(false);

    return (
      <div className="flex items-center gap-3">
        <span className="typo-body-2 text-[var(--dark-charcoal)]">
          {checked ? "Ligado" : "Desligado"}
        </span>
        <SwitchSmall checked={checked} onCheckedChange={setChecked} />
      </div>
    );
  },
};
