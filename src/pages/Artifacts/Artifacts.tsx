import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import { AppLayout } from "@/layouts/AppLayout";
import { Input } from "@/design-system/atoms/input";
import {
  ArtifactsTable,
  type ArtifactRow,
} from "@/design-system/components/ArtifactsTable";
import {
  fetchAllPersonas,
  type PersonaListRecord,
} from "@/services/persona";

const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

type ArtifactRowWithSearch = ArtifactRow & { searchText: string };

function buildPersonaEntries(persona: PersonaListRecord): ArtifactRowWithSearch[] {
  const name = persona.name?.trim() || "Persona sem nome";
  const updatedAt = persona.updatedAt ?? persona.createdAt ?? null;
  const personaDescription =
    persona.info?.trim() || persona.characteristic?.trim() || null;
  const baseSearch = normalize(
    `${name} ${persona.characteristic ?? ""} ${persona.info ?? ""}`
  );

  const entries: ArtifactRowWithSearch[] = [
    {
      id: `${persona.id}-persona`,
      name,
      type: "persona",
      description: personaDescription,
      updatedAt,
      path: `/persona/${persona.id}`,
      searchText: `${baseSearch} persona perfil`,
    },
    {
      id: `${persona.id}-chat`,
      name,
      type: "chat",
      description: `Converse com ${name} e registre insights.`,
      updatedAt,
      path: `/persona/chat/${persona.id}`,
      searchText: `${baseSearch} chat conversa entrevista`,
    },
    {
      id: `${persona.id}-journey`,
      name,
      type: "journey",
      description: `Visualize o mapa de jornada de ${name}.`,
      updatedAt,
      path: `/persona/${persona.id}/journey`,
      searchText: `${baseSearch} journey jornada mapa experiencia`,
    },
  ];

  return entries;
}

export function Artifacts() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const {
    data: personas = [],
    isLoading,
    isError,
  } = useQuery<PersonaListRecord[]>({
    queryKey: ["getAllPersonas"],
    queryFn: fetchAllPersonas,
    staleTime: 5 * 60 * 1000,
  });

  const personaEntries = useMemo(() => {
    return personas.flatMap((persona) => buildPersonaEntries(persona));
  }, [personas]);

  const filteredEntries = useMemo(() => {
    const normalizedQuery = normalize(search);

    if (!normalizedQuery) {
      return personaEntries;
    }

    return personaEntries.filter((entry) =>
      entry.searchText.includes(normalizedQuery)
    );
  }, [personaEntries, search]);

  const tableRows = useMemo(() => {
    return filteredEntries.map(({ searchText, ...row }) => row);
  }, [filteredEntries]);

  const handleNavigate = (path: string) => {
    navigate(path);
  };

  return (
    <AppLayout>
      <div className="flex flex-col gap-8 pb-6">
        <header className="flex flex-col gap-4">
          <div>
            <span className="typo-overline text-[var(--verdigris)] uppercase tracking-[0.1em]">
              Artefatos
            </span>
            <h1 className="typo-h5 text-[var(--independence)]">
              Explore todas as personas e jornadas criadas
            </h1>
          </div>
          <p className="max-w-3xl text-sm text-[var(--manatee)]">
            Utilize a busca para acessar rapidamente as personas cadastradas,
            seus chats dedicados e os mapas de jornada correspondentes.
          </p>
        </header>

        <section className="flex flex-col gap-6">
          <label className="flex flex-col gap-2 text-left" htmlFor="artifacts-search">
            <span className="typo-overline text-[var(--manatee)] uppercase tracking-[0.1em]">
              Explorar personas
            </span>
            <Input
              id="artifacts-search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar persona, chat ou jornada"
              aria-label="Buscar persona, chat ou jornada"
            />
          </label>

          <div className="flex flex-col gap-4">
            {isLoading ? (
              <div className="rounded-xl border border-dashed border-[var(--light-silver)] bg-white px-4 py-6 text-sm text-[var(--manatee)]">
                Carregando personas...
              </div>
            ) : isError ? (
              <div className="rounded-xl border border-[var(--poppy, #f25f4c)] bg-white px-4 py-6 text-sm text-[var(--poppy, #f25f4c)]">
                Não foi possível carregar as personas. Tente novamente mais tarde.
              </div>
            ) : filteredEntries.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[var(--light-silver)] bg-white px-4 py-6 text-sm text-[var(--manatee)]">
                Nenhum resultado encontrado.
              </div>
            ) : (
              <ArtifactsTable data={tableRows} onOpen={handleNavigate} />
            )}
          </div>
        </section>
      </div>
    </AppLayout>
  );
}
