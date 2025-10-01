import { Button }  from "@/design-system/atoms/button";
import { Layout } from "./Layout";
import { Broom, Send2 } from "iconsax-reactjs";
import PersonaProfileImage from "@/assets/persona-profile-image.svg";
import { Suggestions } from "./components/suggestions";
import { Input }  from "@/design-system/atoms/input";
import { Controller, useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { httpClient } from "@/services/httpClient";
import { isAxiosError } from "axios";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import type { PersonaResponse } from "@/design-system/components/CreatePersonaMultiStepDialog";

type Interaction = {
  id?: string;
  prompt: string;
  response: string;
};

type ChatResponse = {
  response: string;
};

export const ChatInputSchema = z.object({
  prompt: z.string().min(1, "A mensagem não pode estar vazia."),
});

export function Chat() {
  const { personaId } = useParams<{ personaId: string }>();

  const [interactions, setInteractions] = useState<Interaction[]>([]);

  const form = useForm({
    resolver: zodResolver(ChatInputSchema),
    defaultValues: { prompt: "" },
  });

  const { setValue } = form;

  const {
    data: persona,
    isLoading: isLoadingPersona,
    isError,
  } = useQuery<PersonaResponse>({
    queryKey: ["persona", personaId],
    queryFn: async () => {
      const { data } = await httpClient.get(`/persona/${personaId}`);
      return data;
    },
    enabled: !!personaId,
  });

  const { data: initialInteractions, isLoading: isLoadingInteractions } =
    useQuery<Interaction[]>({
      queryKey: ["interactions", personaId],
      queryFn: async () => {
        const { data } = await httpClient.get(
          `/persona/chat/${personaId}/interactions`
        );
        return data;
      },
      enabled: !!personaId,
    });

  useEffect(() => {
    if (initialInteractions) {
      setInteractions(initialInteractions);
    }
  }, [initialInteractions]);

  const { mutate: sendPrompt, isPending: isSendingMessage } = useMutation({
    mutationFn: async (prompt: string): Promise<ChatResponse> => {
      const { data } = await httpClient.post(`/persona/chat/${personaId}`, {
        prompt,
      });
      return data;
    },
    onSuccess: (data, prompt) => {
      const newInteraction: Interaction = {
        prompt: prompt,
        response: data.response,
      };
      setInteractions((prevState) => [...prevState, newInteraction]);
      form.reset();
    },
    onError: (error) => {
      if (isAxiosError(error))
        console.error(
          "Erro na API:",
          JSON.stringify(error.response?.data, null, 2)
        );
    },
  });

  const handleSubmit = form.handleSubmit((formData) => {
    sendPrompt(formData.prompt);
  });

  const handleSuggestionClick = (suggestionText: string) => {
    setValue("prompt", suggestionText, { shouldValidate: true });
  };

  const handleClearChat = () => {
    setInteractions([]);
  };

  if (isLoadingPersona || isLoadingInteractions) {
    return (
      <Layout>
        <div>Carregando dados do chat...</div>
      </Layout>
    );
  }

  if (isError || !persona) {
    return (
      <Layout>
        <div>Erro ao carregar dados da persona.</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="size-full flex flex-col items-center justify-between">
        {interactions.length === 0 ? (
          <div className="flex flex-col items-center max-w-[801px]">
            <img
              src={PersonaProfileImage}
              className="mb-7"
              alt={`Perfil de ${persona.name}`}
            />
            <span className="typo-h4 text-[var(--dark-charcoal)]">
              {persona.name}
            </span>
            <span className="typo-body-1 text-[var(--dark-charcoal)] text-center">
              {persona.characteristic}
            </span>
            <div className="w-[253px] h-[2px] my-3 bg-[linear-gradient(90deg,_#9124FF_4.27%,_#FF6682_63.34%,_#F2E461_113.12%)]" />
            <span className="typo-body-2 text-[var(--dark-charcoal)] text-center w-[482px] mb-7">
              {persona.info}
            </span>
            <Suggestions onSuggestionClick={handleSuggestionClick} />
          </div>
        ) : (
          <div className="flex flex-col gap-4 overflow-y-auto pr-3 custom-scrollbar w-full max-w-[801px]">
            {interactions.map((interaction, index) => (
              <div
                key={interaction.id || index}
                className="bg-white rounded-[12px]"
              >
                <div className="m-1 p-4 rounded-t-[12px] bg-[var(--ghost-white)] text-[var(--dark-charcoal)] typo-body-2">
                  {interaction.prompt}
                </div>
                <div className="p-4 text-[var(--dark-charcoal)] typo-body-2">
                  {interaction.response}
                </div>
              </div>
            ))}
            {isSendingMessage && (
              <div className="text-center p-4">
                <i>A persona está digitando...</i>
              </div>
            )}
          </div>
        )}
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-[801px] flex flex-col items-center gap-5 mt-4"
        >
          <div
            onClick={handleClearChat}
            className="flex flex-row items-center gap-[8px] self-end cursor-pointer"
          >
            <Broom color="#000" className="size-6" />
            <span className="text-black typo-body-2">Limpar diálogo</span>
          </div>
          <div className="relative w-full">
            <Controller
              control={form.control}
              name="prompt"
              render={({ field }) => (
                <Input
                  {...field}
                  placeholder="Converse com a persona..."
                  className="bg-white py-4 rounded-[33px] pr-4 pl-[22px] text-[var(--dark-charcoal)] border border-[var(--platinum)]"
                  disabled={isSendingMessage}
                />
              )}
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-3">
              <Button
                type="submit"
                variant={"icon-rounded"}
                className="bg-[var(--verdigris)] size-9"
                disabled={isSendingMessage}
              >
                <Send2 color="white" className="size-5" />
              </Button>
            </div>
          </div>
          <span className="typo-label text-[var(--philippine-grey)]">
            O UXGenie pode cometer erros. Considere verificar informações
            importantes.
          </span>
        </form>
      </div>
    </Layout>
  );
}
