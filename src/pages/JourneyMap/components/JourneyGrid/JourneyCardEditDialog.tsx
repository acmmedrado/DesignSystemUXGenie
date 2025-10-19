import { useEffect, useMemo, useState, type FormEvent } from "react";

import { Button } from "@/design-system/atoms/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/design-system/atoms/dialog";
import { ChatInput } from "@/design-system/atoms/ChatInput";
import { ChatSendButton } from "@/design-system/atoms/ChatSendButton";
import type {
  JourneyEmotion,
  JourneyOpportunity,
  JourneyStage,
} from "@/services/journey";

type JourneyOpportunityItem = JourneyOpportunity["opportunities"][number];

type BaseSelection = {
  phaseIndex: number;
  cardIndex: number;
};

type StageSelection = BaseSelection & {
  type: "stage";
  data: JourneyStage;
};

type PainSelection = BaseSelection & {
  type: "pain";
  itemIndex: number;
  data: string;
};

type OpportunitySelection = BaseSelection & {
  type: "opportunity";
  itemIndex: number;
  data: JourneyOpportunityItem;
};

type EmotionSelection = BaseSelection & {
  type: "emotion";
  data: JourneyEmotion;
};

export type JourneyCardSelection =
  | StageSelection
  | PainSelection
  | OpportunitySelection
  | EmotionSelection;

export type JourneyCardEditPayload =
  | { type: "stage" } & BaseSelection & { value: JourneyStage }
  | { type: "pain" } & BaseSelection & { itemIndex: number; value: string }
  | { type: "opportunity" } & BaseSelection & {
      itemIndex: number;
      value: JourneyOpportunityItem;
    }
  | { type: "emotion" } & BaseSelection & { value: JourneyEmotion };

type JourneyCardEditDialogProps = {
  selection: JourneyCardSelection | null;
  onClose: () => void;
  onSave: (payload: JourneyCardEditPayload) => void;
};

const dialogTitleByType: Record<JourneyCardSelection["type"], string> = {
  stage: "Editar estágio",
  pain: "Editar ponto de dor",
  opportunity: "Editar oportunidade",
  emotion: "Editar sentimento",
};

const dialogDescriptionByType: Record<JourneyCardSelection["type"], string> = {
  stage: "Atualize os detalhes exibidos para este estágio da jornada.",
  pain: "Refine o texto apresentado como ponto de dor desta fase.",
  opportunity: "Ajuste a oportunidade mostrada para a fase selecionada.",
  emotion: "Personalize o sentimento e o relato associados a este momento.",
};

export function JourneyCardEditDialog({
  selection,
  onClose,
  onSave,
}: JourneyCardEditDialogProps) {
  const [stageName, setStageName] = useState("");
  const [stageSubtitle, setStageSubtitle] = useState("");
  const [stageDescription, setStageDescription] = useState("");

  const [painText, setPainText] = useState("");

  const [opportunityText, setOpportunityText] = useState("");

  const [emotionTitle, setEmotionTitle] = useState("");
  const [emotionQuote, setEmotionQuote] = useState("");

  const isSubmitDisabled = useMemo(() => {
    if (!selection) return true;

    switch (selection.type) {
      case "stage":
        return (
          stageName.trim().length === 0 || stageDescription.trim().length === 0
        );
      case "pain":
        return painText.trim().length === 0;
      case "opportunity":
        return opportunityText.trim().length === 0;
      case "emotion":
        return (
          emotionTitle.trim().length === 0 ||
          emotionQuote.trim().length === 0
        );
    }
  }, [
    emotionQuote,
    emotionTitle,
    opportunityText,
    painText,
    selection,
    stageDescription,
    stageName,
  ]);

  useEffect(() => {
    if (!selection) return;

    switch (selection.type) {
      case "stage":
        setStageName(selection.data.stage);
        setStageSubtitle(selection.data.subtitle);
        setStageDescription(selection.data.description);
        break;
      case "pain":
        setPainText(selection.data);
        break;
      case "opportunity":
        setOpportunityText(selection.data.text);
        break;
      case "emotion":
        setEmotionTitle(selection.data.title);
        setEmotionQuote(selection.data.quote);
        break;
    }
  }, [selection]);

  const dialogTitle = useMemo(() => {
    if (!selection) return "";
    return dialogTitleByType[selection.type];
  }, [selection]);

  const dialogDescription = useMemo(() => {
    if (!selection) return "";
    return dialogDescriptionByType[selection.type];
  }, [selection]);

  if (!selection) {
    return null;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    switch (selection.type) {
      case "stage":
        onSave({
          type: "stage",
          phaseIndex: selection.phaseIndex,
          cardIndex: selection.cardIndex,
          value: {
            ...selection.data,
            stage: stageName,
            subtitle: stageSubtitle,
            description: stageDescription,
          },
        });
        break;
      case "pain":
        onSave({
          type: "pain",
          phaseIndex: selection.phaseIndex,
          cardIndex: selection.cardIndex,
          itemIndex: selection.itemIndex,
          value: painText,
        });
        break;
      case "opportunity":
        onSave({
          type: "opportunity",
          phaseIndex: selection.phaseIndex,
          cardIndex: selection.cardIndex,
          itemIndex: selection.itemIndex,
          value: {
            ...selection.data,
            text: opportunityText,
          },
        });
        break;
      case "emotion":
        onSave({
          type: "emotion",
          phaseIndex: selection.phaseIndex,
          cardIndex: selection.cardIndex,
          value: {
            ...selection.data,
            title: emotionTitle,
            quote: emotionQuote,
          },
        });
        break;
    }
  }

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>{dialogTitle}</DialogTitle>
          <DialogDescription>{dialogDescription}</DialogDescription>
        </DialogHeader>

        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          {selection.type === "stage" ? (
            <>
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="journey-stage-title"
                  className="text-sm font-medium text-[var(--Base-Black,#323333)]"
                >
                  Nome do estágio
                </label>
                <div className="relative w-full">
                  <ChatInput
                    id="journey-stage-title"
                    value={stageName}
                    onChange={(event) => setStageName(event.target.value)}
                    autoFocus
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="journey-stage-subtitle"
                  className="text-sm font-medium text-[var(--Base-Black,#323333)]"
                >
                  Subtítulo
                </label>
                <div className="relative w-full">
                  <ChatInput
                    id="journey-stage-subtitle"
                    value={stageSubtitle}
                    onChange={(event) => setStageSubtitle(event.target.value)}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="journey-stage-description"
                  className="text-sm font-medium text-[var(--Base-Black,#323333)]"
                >
                  Descrição
                </label>
                <div className="relative w-full">
                  <textarea
                    id="journey-stage-description"
                    value={stageDescription}
                    onChange={(event) =>
                      setStageDescription(event.target.value)
                    }
                    className="chat-input min-h-[140px] pr-16"
                  />
                  <div className="absolute inset-y-0 right-3 flex items-center">
                    <ChatSendButton
                      type="submit"
                      disabled={isSubmitDisabled}
                      aria-label="Salvar alterações do estágio"
                    />
                  </div>
                </div>
              </div>
            </>
          ) : null}

          {selection.type === "pain" ? (
            <div className="flex flex-col gap-2">
              <label
                htmlFor="journey-pain-text"
                className="text-sm font-medium text-[var(--Base-Black,#323333)]"
              >
                Texto
              </label>
              <div className="relative w-full">
                <textarea
                  id="journey-pain-text"
                  value={painText}
                  onChange={(event) => setPainText(event.target.value)}
                  className="chat-input min-h-[120px] pr-16"
                  autoFocus
                />
                <div className="absolute inset-y-0 right-3 flex items-center">
                  <ChatSendButton
                    type="submit"
                    disabled={isSubmitDisabled}
                    aria-label="Salvar ponto de dor"
                  />
                </div>
              </div>
            </div>
          ) : null}

          {selection.type === "opportunity" ? (
            <div className="flex flex-col gap-2">
              <label
                htmlFor="journey-opportunity-text"
                className="text-sm font-medium text-[var(--Base-Black,#323333)]"
              >
                Texto
              </label>
              <div className="relative w-full">
                <textarea
                  id="journey-opportunity-text"
                  value={opportunityText}
                  onChange={(event) => setOpportunityText(event.target.value)}
                  className="chat-input min-h-[120px] pr-16"
                  autoFocus
                />
                <div className="absolute inset-y-0 right-3 flex items-center">
                  <ChatSendButton
                    type="submit"
                    disabled={isSubmitDisabled}
                    aria-label="Salvar oportunidade"
                  />
                </div>
              </div>
            </div>
          ) : null}

          {selection.type === "emotion" ? (
            <>
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="journey-emotion-title"
                  className="text-sm font-medium text-[var(--Base-Black,#323333)]"
                >
                  Título
                </label>
                <div className="relative w-full">
                  <ChatInput
                    id="journey-emotion-title"
                    value={emotionTitle}
                    onChange={(event) => setEmotionTitle(event.target.value)}
                    autoFocus
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="journey-emotion-quote"
                  className="text-sm font-medium text-[var(--Base-Black,#323333)]"
                >
                  Relato
                </label>
                <div className="relative w-full">
                  <textarea
                    id="journey-emotion-quote"
                    value={emotionQuote}
                    onChange={(event) => setEmotionQuote(event.target.value)}
                    className="chat-input min-h-[140px] pr-16"
                  />
                  <div className="absolute inset-y-0 right-3 flex items-center">
                    <ChatSendButton
                      type="submit"
                      disabled={isSubmitDisabled}
                      aria-label="Salvar sentimento"
                    />
                  </div>
                </div>
              </div>
            </>
          ) : null}
        </form>

        <div className="mt-3 flex justify-end">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
