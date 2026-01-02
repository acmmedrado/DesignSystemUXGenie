import type {
  JourneyCardSelection,
} from "@/pages/JourneyMap/components/JourneyGrid/JourneyCardEditDialog";
import type { PersonaFieldSelection } from "@/pages/Persona/components/PersonaFieldEditDialog";

export const journeyStageData = [
  [
    {
      stage: "Descoberta",
      subtitle: "Pesquisa inicial",
      description: "Entender necessidades e objetivos do usuário.",
    },
  ],
];

export const journeyPainData = [
  [
    {
      items: ["Longo tempo de espera", "Dificuldade de navegação"],
    },
  ],
];

export const journeyOpportunityData = [
  [
    {
      opportunities: [
        { tag: "Fluxo", text: "Simplificar o onboarding" },
        { tag: "Suporte", text: "Adicionar ajuda contextual" },
      ],
    },
  ],
];

export const journeyEmotionData = [
  [
    {
      delta: 3,
      title: "Confiança",
      quote: "Me sinto segura ao avançar no processo.",
    },
  ],
];

export const journeySelection: JourneyCardSelection = {
  type: "stage",
  phaseIndex: 0,
  cardIndex: 0,
  data: {
    stage: "Descoberta",
    subtitle: "Pesquisa inicial",
    description: "Entender necessidades e objetivos do usuário.",
  },
  anchorRect: {
    top: 120,
    left: 120,
    width: 320,
    height: 80,
  },
};

export const personaSelection: PersonaFieldSelection = {
  path: ["info"],
  label: "Resumo",
  value: "Profissional curiosa e orientada a resultados.",
  anchorRect: {
    top: 120,
    left: 120,
    width: 320,
    height: 80,
  },
};
