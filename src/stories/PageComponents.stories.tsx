import type { Meta, StoryObj } from "@storybook/react";

import { ForgotPasswordHeroSection } from "@/pages/ForgotPassword/components/ForgotPasswordHeroSection";
import { VerifyEmailHeroSection } from "@/pages/VerifyEmail/components/VerifyEmailHeroSection";
import { RegistrationHeroSection } from "@/pages/Cadastro/components/RegistrationHeroSection";
import { JourneyHeader } from "@/pages/JourneyMap/components/JourneyHeader";
import { LabelCell } from "@/pages/JourneyMap/components/JourneyGrid/cells/LabelCell";
import { OpportunityCell } from "@/pages/JourneyMap/components/JourneyGrid/cells/OpportunityCell";
import { SentimentCell } from "@/pages/JourneyMap/components/JourneyGrid/cells/SentimentCell";
import { PainCell } from "@/pages/JourneyMap/components/JourneyGrid/cells/PainCell";
import { StageCell } from "@/pages/JourneyMap/components/JourneyGrid/cells/StageCell";
import { PhaseCardCell } from "@/pages/JourneyMap/components/JourneyGrid/cells/PhaseCardCell";
import { JourneyGrid } from "@/pages/JourneyMap/components/JourneyGrid/JourneyGrid";
import {
  JourneyCardEditDialog,
  type JourneyCardSelection,
} from "@/pages/JourneyMap/components/JourneyGrid/JourneyCardEditDialog";
import { StageInfoCard } from "@/pages/JourneyMap/components/JourneyGrid/cards/StageInfoCard";
import { OpportunityCard } from "@/pages/JourneyMap/components/JourneyGrid/cards/OpportunityCard";
import { PainPointsCard } from "@/pages/JourneyMap/components/JourneyGrid/cards/PainPointsCard";
import { OpportunityItemCard } from "@/pages/JourneyMap/components/JourneyGrid/cards/OpportunityItemCard";
import { EmotionCard } from "@/pages/JourneyMap/components/JourneyGrid/cards/EmotionCard";
import {
  PersonaFieldEditDialog,
  type PersonaFieldSelection,
} from "@/pages/Persona/components/PersonaFieldEditDialog";
import { ProjectsListSection } from "@/pages/Projects/components/ProjectsListSection";
import { ResetPasswordHeroSection } from "@/pages/ResetPassword/components/ResetPasswordHeroSection";
import { LoginHeroSection } from "@/pages/Login/components/LoginHeroSection";
import { Suggestions } from "@/pages/Chat/components/suggestions";
import { InfoCardList } from "@/pages/Home/components/infoCardList";
import { PersonasSection } from "@/pages/Home/components/personaSection";
import { LandingSection } from "@/pages/Home/components/landingSection";
import { AboutDeveloperSection } from "@/pages/Home/components/aboutDeveloperSection";
import { HeroSection } from "@/pages/Home/components/heroSection";
import { ProjectHeader } from "@/pages/Home/components/projectHeader";
import { HowItWorksSection } from "@/pages/Home/components/howItWorksSection";
import { HeroIntro } from "@/pages/Home/components/HeroIntro";
import { HomeMenu } from "@/pages/Home/components/homeMenu";
import { InfoCard } from "@/pages/Home/components/infoCard";
import { ExternalSources } from "@/pages/Home/components/externalSources";
import { Notifications } from "@/pages/Home/components/notifications";
import { HowItWorksSectionMobile } from "@/pages/Home/components/howItWorksSectionMobile";
import { LandingNavigation } from "@/pages/Home/components/landingNavigation";
import { HeroStatsCard } from "@/pages/Home/components/HeroStatsCard";

const meta: Meta = {
  title: "Pages/Components",
};

export default meta;

type Story = StoryObj;

const journeyStageData = [
  [
    {
      stage: "Descoberta",
      subtitle: "Pesquisa inicial",
      description: "Entender necessidades e objetivos do usuário.",
    },
  ],
];

const journeyPainData = [
  [
    {
      items: ["Longo tempo de espera", "Dificuldade de navegação"],
    },
  ],
];

const journeyOpportunityData = [
  [
    {
      opportunities: [
        { tag: "Fluxo", text: "Simplificar o onboarding" },
        { tag: "Suporte", text: "Adicionar ajuda contextual" },
      ],
    },
  ],
];

const journeyEmotionData = [
  [
    {
      delta: 3,
      title: "Confiança",
      quote: "Me sinto segura ao avançar no processo.",
    },
  ],
];

const journeySelection: JourneyCardSelection = {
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

const personaSelection: PersonaFieldSelection = {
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

export const ForgotPasswordHero: Story = {
  render: () => <ForgotPasswordHeroSection />,
};

export const VerifyEmailHero: Story = {
  render: () => <VerifyEmailHeroSection />,
};

export const RegistrationHero: Story = {
  render: () => <RegistrationHeroSection />,
};

export const JourneyHeaderStory: Story = {
  render: () => <JourneyHeader />,
};

export const LabelCellStory: Story = {
  render: () => <LabelCell label="Estágios" variant="header" isFirst />, 
};

export const OpportunityCellStory: Story = {
  render: () => (
    <OpportunityCell cards={journeyOpportunityData[0]} onItemClick={() => undefined} />
  ),
};

export const SentimentCellStory: Story = {
  render: () => (
    <SentimentCell cards={journeyEmotionData[0]} onCardClick={() => undefined} />
  ),
};

export const PainCellStory: Story = {
  render: () => <PainCell cards={journeyPainData[0]} onItemClick={() => undefined} />,
};

export const StageCellStory: Story = {
  render: () => (
    <StageCell cards={journeyStageData[0]} onCardClick={() => undefined} />
  ),
};

export const PhaseCardCellStory: Story = {
  render: () => (
    <PhaseCardCell
      icon={({ width = 18, height = 18 }) => (
        <span style={{ width, height, display: "inline-flex" }}>🚀</span>
      )}
      content="Fase 1"
    />
  ),
};

export const JourneyGridStory: Story = {
  render: () => (
    <JourneyGrid
      stageData={journeyStageData}
      painData={journeyPainData}
      opportunityData={journeyOpportunityData}
      emotionData={journeyEmotionData}
    />
  ),
};

export const JourneyCardEditDialogStory: Story = {
  render: () => (
    <JourneyCardEditDialog
      selection={journeySelection}
      onClose={() => undefined}
      onSave={() => undefined}
    />
  ),
};

export const StageInfoCardStory: Story = {
  render: () => (
    <StageInfoCard
      stage="Descoberta"
      subtitle="Pesquisa inicial"
      description="Entender necessidades do usuário."
    />
  ),
};

export const OpportunityCardStory: Story = {
  render: () => (
    <OpportunityCard
      opportunities={journeyOpportunityData[0][0].opportunities}
    />
  ),
};

export const PainPointsCardStory: Story = {
  render: () => (
    <PainPointsCard items={journeyPainData[0][0].items} />
  ),
};

export const OpportunityItemCardStory: Story = {
  render: () => (
    <OpportunityItemCard text="Simplificar o onboarding" />
  ),
};

export const EmotionCardStory: Story = {
  render: () => (
    <EmotionCard
      start={0.2}
      mid={0.45}
      end={0.7}
      title="Confiança"
      quote="Me sinto segura ao avançar."
    />
  ),
};

export const PersonaFieldEditDialogStory: Story = {
  render: () => (
    <PersonaFieldEditDialog
      selection={personaSelection}
      onClose={() => undefined}
      onSave={() => undefined}
    />
  ),
};

export const ProjectsListSectionStory: Story = {
  render: () => (
    <ProjectsListSection
      projects={[]}
      isLoading={false}
      isError={false}
      onCreateProject={() => undefined}
    />
  ),
};

export const ResetPasswordHero: Story = {
  render: () => <ResetPasswordHeroSection />,
};

export const LoginHero: Story = {
  render: () => <LoginHeroSection />,
};

export const SuggestionsStory: Story = {
  render: () => <Suggestions onSuggestionClick={() => undefined} />,
};

export const InfoCardListStory: Story = {
  render: () => <InfoCardList />,
};

export const PersonasSectionStory: Story = {
  render: () => <PersonasSection personas={[]} />,
};

export const LandingSectionStory: Story = {
  render: () => <LandingSection />,
};

export const AboutDeveloperSectionStory: Story = {
  render: () => <AboutDeveloperSection />,
};

export const HeroSectionStory: Story = {
  render: () => <HeroSection />,
};

export const ProjectHeaderStory: Story = {
  render: () => <ProjectHeader />,
};

export const HowItWorksSectionStory: Story = {
  render: () => <HowItWorksSection />,
};

export const HeroIntroStory: Story = {
  render: () => <HeroIntro />,
};

export const HomeMenuStory: Story = {
  render: () => <HomeMenu />,
};

export const InfoCardStory: Story = {
  render: () => (
    <InfoCard
      title="Templates"
      description="Modelos prontos para planejar estudos."
      to="/templates"
    />
  ),
};

export const ExternalSourcesStory: Story = {
  render: () => <ExternalSources />,
};

export const NotificationsStory: Story = {
  render: () => <Notifications />,
};

export const HowItWorksSectionMobileStory: Story = {
  render: () => <HowItWorksSectionMobile />,
};

export const LandingNavigationStory: Story = {
  render: () => <LandingNavigation />,
};

export const HeroStatsCardStory: Story = {
  render: () => <HeroStatsCard />,
};
