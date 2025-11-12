import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import { AppLayout } from "@/layouts/AppLayout";
import { Input } from "@/design-system/atoms/input";
import { cn } from "@/lib/utils";
import {
  fetchAllPersonas,
  type PersonaListRecord,
} from "@/services/persona";

const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

function buildPersonaEntries(persona: PersonaListRecord) {
  const name = persona.name || "Persona sem nome";
  const baseSearch = normalize(
    `${name} ${persona.characteristic ?? ""} ${persona.info ?? ""}`
  );

  const toEntry = (
    suffix: "persona" | "chat" | "journey",
    subtitle: string,
    path: string
  ) => ({
    id: `${persona.id}-${suffix}`,
    title: name,
    subtitle,
    path,
    searchText: `${baseSearch} ${suffix}`,
  });

  return [
    toEntry("persona", "Persona", `/persona/${persona.id}`),
    toEntry("chat", "Chat", `/persona/chat/${persona.id}`),
    toEntry("journey", "Jornada", `/persona/${persona.id}/journey`),
  ];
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
              <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {filteredEntries.map((entry) => (
                  <li key={entry.id}>
                    <button
                      type="button"
                      onClick={() => handleNavigate(entry.path)}
                      className={cn(
                        "flex w-full flex-col gap-2 rounded-xl border border-transparent bg-white px-4 py-3 text-left transition",
                        "hover:border-[var(--light-silver)] hover:bg-[var(--ghost-white)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--verdigris)]"
                      )}
                    >
                      <span className="typo-overline text-[var(--manatee)]">
                        {entry.subtitle}
                      </span>
                      <span className="typo-body-2 text-[var(--dark-charcoal)] line-clamp-2">
                        {entry.title}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>
    </AppLayout>
  );
}
