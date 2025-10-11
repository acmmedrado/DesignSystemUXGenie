import { httpClient } from "./httpClient";

export type JourneyStage = {
  stage: string;
  subtitle: string;
  description: string;
};

export type JourneyPainPoints = {
  items: string[];
};

export type JourneyOpportunity = {
  opportunities: {
    tag: string;
    text: string;
  }[];
};

export type JourneyEmotion = {
  delta: number;
  title: string;
  quote: string;
};

export type JourneyRecord = {
  id: string;
  personaId: string;
  stageData: JourneyStage[][];
  painData: JourneyPainPoints[][];
  opportunityData: JourneyOpportunity[][];
  emotionData?: JourneyEmotion[][];
  context?: string;
  createdAt: string;
};

export async function createJourney(personaId: string): Promise<JourneyRecord> {
  const { data } = await httpClient.post<JourneyRecord>(
    `/persona/${personaId}/journey`,
    {}
  );

  return data;
}

export async function fetchJourney(personaId: string): Promise<JourneyRecord[]> {
  const { data } = await httpClient.get<JourneyRecord[]>(
    `/persona/${personaId}/journey`
  );

  return data;
}
