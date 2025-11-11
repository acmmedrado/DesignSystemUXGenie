import { Layout } from "./Layout";
import { Broom } from "iconsax-reactjs";
import PersonaProfileImage from "@/assets/persona-profile-image.svg";
import { Suggestions } from "./components/suggestions";
import { Controller, useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { httpClient } from "@/services/httpClient";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { PersonaResponse } from "@/design-system/components/CreatePersonaMultiStepDialog";
import { fetchPersonaById } from "@/services/persona";
import { ChatInput } from "@/design-system/atoms/ChatInput";
import { ChatSendButton } from "@/design-system/atoms/ChatSendButton";
import { ChatList } from "@/design-system/components/chat/ChatList";
import type { ChatMessageType } from "@/design-system/components/chat/ChatMessage";
import { toast } from "sonner";
import { parseApiError } from "@/lib/parse-api-error";
import IcoArrowLeft from "@/design-system/icons/IcoArrowLeft";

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
  const navigate = useNavigate();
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
    queryFn: async () => fetchPersonaById(personaId!),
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
    if (initialInteractions) setInteractions(initialInteractions);
  }, [initialInteractions]);

  const { mutate: sendPrompt, isPending: isSendingMessage } = useMutation({
    mutationFn: async (prompt: string): Promise<ChatResponse> => {
      const { data } = await httpClient.post(`/persona/chat/${personaId}`, {
        prompt,
      });
      return data;
    },
    onSuccess: (data, prompt) => {
      const newInteraction: Interaction = { prompt, response: data.response };
      setInteractions((prev) => [...prev, newInteraction]);
      form.reset();
    },
    onError: (error) => {
      console.error("Failed to send chat prompt.", error);
      const { title, description } = parseApiError(error, {
        fallbackMessage: "Não foi possível enviar sua mensagem.",
        unexpectedMessage: "Não foi possível enviar sua mensagem. Tente novamente.",
      });

      toast.error(title, description ? { description } : undefined);
    },
  });

  const handleSubmit = form.handleSubmit((formData) =>
    sendPrompt(formData.prompt)
  );
  const handleSuggestionClick = (text: string) =>
    setValue("prompt", text, { shouldValidate: true });
  const handleClearChat = () => setInteractions([]);

  const handleBackToPersona = () => {
    if (personaId) {
      navigate(`/persona/${personaId}`);
      return;
    }

    navigate("/projetos");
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

  const messages: ChatMessageType[] = interactions.flatMap(
    (interaction, index) => [
      {
        id: `${index}-user`,
        sender: "Você",
        text: interaction.prompt,
        time: "12:00",
        isOwn: true,
      },
      {
        id: `${index}-persona`,
        sender: persona.name,
        text: interaction.response,
        time: "12:00",
        isOwn: false,
      },
    ]
  );

  return (
    <Layout>
      <div className="flex flex-col h-full w-full items-center">
        <div className="flex flex-col flex-1 w-full max-w-[801px] overflow-hidden">
          <div className="flex justify-start pb-3">
            <button
              type="button"
              className="btn btn--square btn--degrade btn--outline btn--icon-left"
              onClick={handleBackToPersona}
            >
              <span className="btn__icon">
                <IcoArrowLeft size={20} color="currentColor" />
              </span>
              <span className="btn__label">Voltar para persona</span>
            </button>
          </div>

          {/* área rolável com o header da persona fixo */}
          <div className="flex-1 overflow-y-auto custom-scrollbar px-2">
            <div className="w-full max-w-[801px] mx-auto pb-4">
              {/* cabeçalho fixo dentro do scroll */}
              <div className="personaHeader flex flex-col items-center text-center bg-[var(--ghost-white)] pt-4 pb-4">
                <span className="typo-h4 text-[var(--dark-charcoal)]">
                  {persona.name}
                </span>
                <span className="typo-body-1 text-[var(--dark-charcoal)] mt-1">
                  {persona.characteristic}
                </span>
                <div className="w-[200px] h-[2px] my-2 bg-[linear-gradient(90deg,_#9124FF_4.27%,_#FF6682_63.34%,_#F2E461_113.12%)]" />
                <span className="typo-body-2 text-[var(--dark-charcoal)] max-w-[480px] mb-2">
                  {persona.info}
                </span>

                {interactions.length === 0 && (
                  <Suggestions onSuggestionClick={handleSuggestionClick} />
                )}
              </div>

              {/* lista de mensagens */}
              {interactions.length > 0 && <ChatList messages={messages} />}
              {isSendingMessage && (
                <div className="text-center p-4">
                  <i>A persona está digitando...</i>
                </div>
              )}
            </div>
          </div>

          {/* área fixa inferior */}
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-[801px] flex flex-col items-center gap-5 mt-4 sticky bottom-0 bg-[var(--ghost-white)] pt-4 pb-6"
          >
            <div
              onClick={handleClearChat}
              className="flex flex-row items-center gap-[8px] self-end cursor-pointer"
            >
              <Broom color="#323333" className="size-6" />
              <span className="text-black typo-body-2">Limpar diálogo</span>
            </div>

            <div className="relative w-full">
              <Controller
                control={form.control}
                name="prompt"
                render={({ field }) => (
                  <ChatInput
                    {...field}
                    placeholder="Converse com a persona..."
                    disabled={isSendingMessage}
                  />
                )}
              />
              <div className="absolute inset-y-0 right-3 flex items-center">
                <ChatSendButton isSending={isSendingMessage} />
              </div>
            </div>

            <span className="typo-label text-[var(--philippine-grey)]">
              O UXGenie pode cometer erros. Considere verificar informações
              importantes.
            </span>
          </form>
        </div>
      </div>
    </Layout>
  );
}
