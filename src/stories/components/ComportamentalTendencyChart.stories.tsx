import type { Meta, StoryObj } from "@storybook/react";

import ComportamentalTendencyChart from "@/design-system/components/comportamentalTendencyChart";

const meta: Meta<typeof ComportamentalTendencyChart> = {
  title: "Components/ComportamentalTendencyChart",
  component: ComportamentalTendencyChart,
};

export default meta;

type Story = StoryObj<typeof ComportamentalTendencyChart>;

export const Default: Story = {
  render: () => (
    <div className="h-[360px] max-w-[520px]">
      <ComportamentalTendencyChart
        data={{
          usabilidade: 8,
          planejamento: 6,
          impulsividade: 4,
          estimulo_visual: 7,
          valor_financeiro: 5,
          autonomia_digital: 6,
          recompensa_rapida: 4,
          influencia_digital: 7,
          relevancia_conteudo: 8,
        }}
      />
    </div>
  ),
};
