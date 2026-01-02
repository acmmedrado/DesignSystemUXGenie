import type { Meta, StoryObj } from "@storybook/react";

import { EmotionCard } from "@/pages/JourneyMap/components/JourneyGrid/cards/EmotionCard";

const meta: Meta<typeof EmotionCard> = {
  title: "Pages/EmotionCard",
  component: EmotionCard,
};

export default meta;

type Story = StoryObj<typeof EmotionCard>;

export const Default: Story = {
  args: {
    start: 0.2,
    mid: 0.45,
    end: 0.7,
    title: "Confiança",
    quote: "Me sinto segura ao avançar.",
  },
};
