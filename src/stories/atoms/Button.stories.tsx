import type { Meta, StoryObj } from "@storybook/react";

import { Button } from "@/design-system/atoms/button";
import IcoArrowRight from "@/design-system/icons/IcoArrowRight";

const meta: Meta<typeof Button> = {
  title: "Atoms/Button",
  component: Button,
};

export default meta;

type Story = StoryObj<typeof Button>;

const icon = <IcoArrowRight className="!size-5" />;

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button className="btn btn--round btn--md btn--degrade">Degradê</Button>
      <Button className="btn btn--round btn--md btn--degrade btn--outline">
        Degradê outline
      </Button>
      <Button className="btn btn--round btn--md btn--teal">Teal</Button>
      <Button className="btn btn--round btn--md btn--white">White</Button>
      <Button className="btn btn--round btn--md btn--degrade-teal">
        Degradê teal
      </Button>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Button className="btn btn--round btn--sm btn--degrade">Small</Button>
      <Button className="btn btn--round btn--md btn--degrade">Medium</Button>
      <Button className="btn btn--round btn--lg btn--degrade">Large</Button>
      <Button className="btn btn--square btn--md btn--icon-only btn--degrade">
        <span className="btn__icon">{icon}</span>
      </Button>
    </div>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button className="btn btn--round btn--md btn--degrade btn--icon-left">
        <span className="btn__icon">{icon}</span>
        Continuar
      </Button>
      <Button className="btn btn--round btn--md btn--teal btn--icon-right">
        <span className="btn__icon">{icon}</span>
        Avançar
      </Button>
    </div>
  ),
};

export const DisabledAndLoading: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button className="btn btn--round btn--md btn--degrade" disabled>
        Desabilitado
      </Button>
      <Button
        className="btn btn--round btn--md btn--teal is-loading"
        aria-busy="true"
      >
        Carregando
      </Button>
    </div>
  ),
};
