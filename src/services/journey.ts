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
  /**
   * The backend might return this collection either as `emotionData` or `sentimentData`.
   * We normalise the response so the rest of the app can rely on `emotionData` only.
   */
  emotionData?: JourneyEmotion[][];
  sentimentData?: JourneyEmotion[][];
  context?: string;
  createdAt: string;
};

function normalizeJourneyRecord(record: JourneyRecord): JourneyRecord {
  if (record.emotionData && record.emotionData.length > 0) {
    return record;
  }

  if (record.sentimentData && record.sentimentData.length > 0) {
    return {
      ...record,
      emotionData: record.sentimentData,
    };
  }

  return record;
}

export async function createJourney(personaId: string): Promise<JourneyRecord> {
  const { data } = await httpClient.post<JourneyRecord>(
    `/persona/${personaId}/journey`,
    {}
  );

  return normalizeJourneyRecord(data);
}

export async function fetchJourney(personaId: string): Promise<JourneyRecord[]> {
  const { data } = await httpClient.get<JourneyRecord[]>(
    `/persona/${personaId}/journey`
  );

  return data.map(normalizeJourneyRecord);
}
