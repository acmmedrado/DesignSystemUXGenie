import { useEffect, type ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { FormProvider, useForm } from "react-hook-form";

import { ConfirmExitDialog } from "@/design-system/components/modals/ConfirmExitDialog";
import { ConfirmDeleteDialog } from "@/design-system/components/modals/ConfirmDeleteDialog";
import { CreatePersonaDialog } from "@/design-system/components/create-persona/CreatePersonaDialog";
import { LoadingOverlay } from "@/design-system/components/loadingOverlay";
import ComportamentalTendencyChart from "@/design-system/components/comportamentalTendencyChart";
import { StartCreatingCta } from "@/design-system/components/buttons/StartCreatingCta";
import { CreateProjectDialog } from "@/design-system/components/create-project/CreateProjectDialog";
import { CreatePersonaMultiStepDialog } from "@/design-system/components/CreatePersonaMultiStepDialog";
import { PersonaAtribbutesCard } from "@/design-system/components/personaAtribbutesCard";
import { PlatformEvaluationDialog } from "@/design-system/components/platform-evaluation/PlatformEvaluationDialog";
import { ProjectTable } from "@/design-system/components/ProjectTable";
import { PersonaTable } from "@/design-system/components/PersonaTable";
import { PersonaInfoCard } from "@/design-system/components/personaInfoCard";
import { ArtifactsTable } from "@/design-system/components/ArtifactsTable";
import { Chat } from "@/design-system/components/chat/Chat";
import { ChatMessage } from "@/design-system/components/chat/ChatMessage";
import { ChatList } from "@/design-system/components/chat/ChatList";
import { PersonaMotivationStep } from "@/design-system/components/create-persona/CreatePersonaSteps/PersonaMotivationStep";
import { PersonaBehaviorStep } from "@/design-system/components/create-persona/CreatePersonaSteps/PersonaBehaviorStep";
import { PersonaDataStep } from "@/design-system/components/create-persona/CreatePersonaSteps/PersonaDataStep";
import { PersonaFrustrationStep } from "@/design-system/components/create-persona/CreatePersonaSteps/PersonaFrustrationStep";
import { PersonaObjectiveStep } from "@/design-system/components/create-persona/CreatePersonaSteps/PersonaObjectiveStep";
import { ProjectContextStep } from "@/design-system/components/create-project/steps/ProjectContextStep";
import { ProjectBasicsStep } from "@/design-system/components/create-project/steps/ProjectBasicsStep";
import { ProjectConfigurationStep } from "@/design-system/components/create-project/steps/ProjectConfigurationStep";
import { ProjectCategoryStep } from "@/design-system/components/create-project/steps/ProjectCategoryStep";
import type { CreatePersonaFormData } from "@/design-system/components/create-persona/CreatePersonaSteps/CreatePersonaSchema";
import type { CreateProjectFormData } from "@/design-system/components/create-project/CreateProjectSchema";
import { useMultiStepDialog } from "@/contexts/MultiStepDialogContext";
import { usePlatformEvaluationDialog } from "@/contexts/PlatformEvaluationDialogContext";
import { useProjectDialog } from "@/contexts/ProjectDialogContext";

const meta: Meta = {
  title: "Design System/Components",
};

export default meta;

type Story = StoryObj;

const chartData = {
  usabilidade: 8,
  planejamento: 6,
  impulsividade: 4,
  estimulo_visual: 7,
  valor_financeiro: 5,
  autonomia_digital: 6,
  recompensa_rapida: 4,
  influencia_digital: 7,
  relevancia_conteudo: 8,
};

const chatMessages = [
  {
    id: "1",
    sender: "Persona",
    text: "Olá! Posso ajudar com suas dúvidas?",
    time: "09:10",
    isOwn: false,
  },
  {
    id: "2",
    sender: "Você",
    text: "Quais são suas expectativas?",
    time: "09:11",
    isOwn: true,
  },
];

function CreatePersonaFormWrapper({ children }: { children: ReactNode }) {
  const form = useForm<CreatePersonaFormData>({
    defaultValues: {
      name: "Ana Lima",
      age: 32,
      gender: "female",
      occupation: "Product Manager",
      behavior: "Analítica e colaborativa",
      motivation: "Entregar soluções úteis",
      frustration: "Processos burocráticos",
      objective: "Melhorar a jornada do cliente",
    },
  });

  return <FormProvider {...form}>{children}</FormProvider>;
}

function CreateProjectFormWrapper({ children }: { children: ReactNode }) {
  const form = useForm<CreateProjectFormData>({
    defaultValues: {
      category: { type: "Discovery" },
      basic_info: {
        name: "Pesquisa de onboarding",
        description: "Descubra pontos de fricção no cadastro.",
      },
      context: {
        external_files: [],
        prototype_link: "https://example.com",
        allow_external_sources: true,
      },
      settings: {
        creation_style: {
          concise: true,
          exploratory: false,
        },
        language: "Português",
      },
    },
  });

  return <FormProvider {...form}>{children}</FormProvider>;
}

function OpenCreateProjectDialog() {
  const { openDialog } = useProjectDialog();

  useEffect(() => {
    openDialog();
  }, [openDialog]);

  return <CreateProjectDialog />;
}

function OpenCreatePersonaDialog() {
  const { openDialog } = useMultiStepDialog();

  useEffect(() => {
    openDialog({ projectId: "project-1" });
  }, [openDialog]);

  return <CreatePersonaDialog />;
}

function OpenCreatePersonaMultiStepDialog() {
  const { openDialog } = useMultiStepDialog();

  useEffect(() => {
    openDialog({ projectId: "project-1" });
  }, [openDialog]);

  return <CreatePersonaMultiStepDialog />;
}

function OpenPlatformEvaluationDialog() {
  const { openDialog } = usePlatformEvaluationDialog();

  useEffect(() => {
    openDialog();
  }, [openDialog]);

  return <PlatformEvaluationDialog />;
}

export const ConfirmExit: Story = {
  render: () => (
    <ConfirmExitDialog
      open
      onOpenChange={() => undefined}
      onConfirm={() => undefined}
      onCancel={() => undefined}
    />
  ),
};

export const ConfirmDelete: Story = {
  render: () => (
    <ConfirmDeleteDialog
      open
      onOpenChange={() => undefined}
      onConfirm={() => undefined}
      onCancel={() => undefined}
    />
  ),
};

export const PersonaDialog: Story = {
  render: () => <OpenCreatePersonaDialog />,
};

export const PersonaMultiStepDialog: Story = {
  render: () => <OpenCreatePersonaMultiStepDialog />,
};

export const ProjectDialog: Story = {
  render: () => <OpenCreateProjectDialog />,
};

export const PlatformEvaluation: Story = {
  render: () => <OpenPlatformEvaluationDialog />,
};

export const Overlay: Story = {
  render: () => <LoadingOverlay text="Processando personas" />,
};

export const ComportamentalChart: Story = {
  render: () => (
    <div className="h-[360px] max-w-[520px]">
      <ComportamentalTendencyChart data={chartData} />
    </div>
  ),
};

export const StartCta: Story = {
  render: () => <StartCreatingCta />,
};

export const PersonaAttributes: Story = {
  render: () => (
    <div className="max-w-sm">
      <PersonaAtribbutesCard atribbuteName="Empatia" progressLevel={72} />
    </div>
  ),
};

export const PersonaInfo: Story = {
  render: () => (
    <PersonaInfoCard
      title="Objetivo principal"
      text="Concluir o cadastro rapidamente."
    />
  ),
};

export const ProjectTableStory: Story = {
  render: () => (
    <ProjectTable data={[]} onCreateProject={() => undefined} />
  ),
};

export const PersonaTableStory: Story = {
  render: () => <PersonaTable data={[]} />,
};

export const ArtifactsTableStory: Story = {
  render: () => <ArtifactsTable data={[]} onOpen={() => undefined} />,
};

export const ChatStory: Story = {
  render: () => <Chat messages={chatMessages} />, 
};

export const ChatMessageStory: Story = {
  render: () => (
    <ChatMessage
      id="msg-1"
      sender="Persona"
      text="Vou contar mais detalhes sobre minha rotina."
      time="09:15"
      isOwn={false}
    />
  ),
};

export const ChatListStory: Story = {
  render: () => <ChatList messages={chatMessages} />,
};

export const PersonaDataStepStory: Story = {
  render: () => (
    <CreatePersonaFormWrapper>
      <PersonaDataStep />
    </CreatePersonaFormWrapper>
  ),
};

export const PersonaBehaviorStepStory: Story = {
  render: () => (
    <CreatePersonaFormWrapper>
      <PersonaBehaviorStep />
    </CreatePersonaFormWrapper>
  ),
};

export const PersonaMotivationStepStory: Story = {
  render: () => (
    <CreatePersonaFormWrapper>
      <PersonaMotivationStep />
    </CreatePersonaFormWrapper>
  ),
};

export const PersonaFrustrationStepStory: Story = {
  render: () => (
    <CreatePersonaFormWrapper>
      <PersonaFrustrationStep />
    </CreatePersonaFormWrapper>
  ),
};

export const PersonaObjectiveStepStory: Story = {
  render: () => (
    <CreatePersonaFormWrapper>
      <PersonaObjectiveStep />
    </CreatePersonaFormWrapper>
  ),
};

export const ProjectCategoryStepStory: Story = {
  render: () => (
    <CreateProjectFormWrapper>
      <ProjectCategoryStep />
    </CreateProjectFormWrapper>
  ),
};

export const ProjectBasicsStepStory: Story = {
  render: () => (
    <CreateProjectFormWrapper>
      <ProjectBasicsStep />
    </CreateProjectFormWrapper>
  ),
};

export const ProjectContextStepStory: Story = {
  render: () => (
    <CreateProjectFormWrapper>
      <ProjectContextStep />
    </CreateProjectFormWrapper>
  ),
};

export const ProjectConfigurationStepStory: Story = {
  render: () => (
    <CreateProjectFormWrapper>
      <ProjectConfigurationStep />
    </CreateProjectFormWrapper>
  ),
};
