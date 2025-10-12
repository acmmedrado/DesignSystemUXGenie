import type { PersonaResponse } from "@/design-system/components/CreatePersonaMultiStepDialog";
import { httpClient } from "./httpClient";

export async function fetchPersonaById(personaId: string): Promise<PersonaResponse> {
  const { data } = await httpClient.get<PersonaResponse>(`/persona/${personaId}`);
  return data;
}
