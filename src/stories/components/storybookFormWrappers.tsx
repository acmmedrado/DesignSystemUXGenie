import { FormProvider, useForm } from "react-hook-form";

import type { CreatePersonaFormData } from "@/design-system/components/create-persona/CreatePersonaSteps/CreatePersonaSchema";
import type { CreateProjectFormData } from "@/design-system/components/create-project/CreateProjectSchema";

export function CreatePersonaFormWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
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

export function CreateProjectFormWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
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
