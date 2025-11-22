import { httpClient } from "./httpClient";

export interface ParticipantProfilePayload {
  area_atuacao: string;
  tempo_experiencia: string;
  frequencia_jornadas: string;
  tempo_tarefa: string;
  num_interacoes: string;
  session_hash: string;
  locale: string;
  metadata?: {
    canal?: string;
    coorte?: string;
    [key: string]: unknown;
  };
}

export interface ScaleAnswerPayload {
  construct: string;
  item_code: string;
  question_key: string;
  question_label: string;
  score: number;
}

export interface OpenAnswerPayload {
  question_key: string;
  question_label: string;
  response: string;
}

export interface JourneyEvaluationPayload {
  user_id: string;
  form_version: string;
  participant_profile: ParticipantProfilePayload;
  scale_answers: ScaleAnswerPayload[];
  open_answers: OpenAnswerPayload[];
}

export async function submitJourneyEvaluation(payload: JourneyEvaluationPayload) {
  const { data } = await httpClient.post("/journey-evaluations", payload);
  return data;
}
