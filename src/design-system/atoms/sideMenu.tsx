import { Category2, Document, Folder2, Setting3 } from "iconsax-reactjs";
import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import { Input } from "@/design-system/atoms/input";
import { cn } from "@/lib/utils";
import {
  fetchAllPersonas,
  type PersonaListRecord,
} from "@/services/persona";

type MenuItem = {
  id: number;
  name: string;
  Icon: typeof Folder2;
  path?: string;
};

type PersonaEntry = {
  id: string;
  title: string;
  subtitle: string;
  path: string;
  searchText: string;
};

const menuItems: MenuItem[] = [
  { id: 1, name: "Projetos", Icon: Folder2, path: "/projetos" },
  { id: 2, name: "Artefatos", Icon: Category2 },
  { id: 3, name: "Documentos", Icon: Document },
  { id: 4, name: "Configurações", Icon: Setting3 },
];

const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

function buildPersonaEntries(persona: PersonaListRecord): PersonaEntry[] {
  const name = persona.name || "Persona sem nome";
  const baseSearch = normalize(
    `${name} ${persona.characteristic ?? ""} ${persona.info ?? ""}`
  );

  const toEntry = (
    suffix: "persona" | "chat" | "journey",
    subtitle: string,
    path: string
  ): PersonaEntry => ({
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

export function SideMenu() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeItem, setActiveItem] = useState<string>(menuItems[0]?.name ?? "");
  const [search, setSearch] = useState("");

  const { data: personas = [], isLoading, isError } = useQuery<PersonaListRecord[]>(
    {
      queryKey: ["getAllPersonas"],
      queryFn: fetchAllPersonas,
      staleTime: 5 * 60 * 1000,
    }
  );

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

  useEffect(() => {
    const current = menuItems.find((item) =>
      item.path ? location.pathname.startsWith(item.path) : false
    );

    if (current) {
      setActiveItem(current.name);
      return;
    }

    if (location.pathname.startsWith("/persona")) {
      setActiveItem("Artefatos");
    }
  }, [location.pathname]);

  const handleItemClick = (item: MenuItem) => {
    if (item.path) {
      navigate(item.path);
      return;
    }

    setActiveItem(item.name);
  };

  const handlePersonaClick = (path: string) => {
    navigate(path);
  };

  return (
    <div className="flex h-full w-[300px] flex-col bg-white border-r border-[var(--light-silver)]">
      <div className="flex flex-col items-center justify-start gap-6 py-10">
        {menuItems.map((item) => {
          const isActive = item.name === activeItem;
          const color = isActive ? "var(--verdigris)" : "var(--independence)";

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleItemClick(item)}
              className="relative flex flex-col items-center gap-2"
            >
              {isActive && (
                <span className="absolute -left-4 top-1/2 h-[64px] w-1 -translate-y-1/2 rounded-r-full bg-[var(--verdigris)]" />
              )}
              <item.Icon size="24" color={color} variant="Linear" />
              <span style={{ color }} className="typo-body-2">
                {item.name}
              </span>
            </button>
          );
        })}
      </div>

      <div className="px-4 pb-4">
        <label className="flex flex-col gap-2 text-left" htmlFor="side-menu-search">
          <span className="typo-overline text-[var(--manatee)] uppercase tracking-[0.1em]">
            Explorar personas
          </span>
          <Input
            id="side-menu-search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar persona, chat ou jornada"
            aria-label="Buscar persona, chat ou jornada"
          />
        </label>
      </div>

      <div className="flex-1 overflow-y-auto px-2 pb-6">
        {isLoading ? (
          <div className="px-2 py-4 text-sm text-[var(--manatee)]">
            Carregando personas...
          </div>
        ) : isError ? (
          <div className="px-2 py-4 text-sm text-[var(--poppy, #f25f4c)]">
            Não foi possível carregar as personas.
          </div>
        ) : filteredEntries.length === 0 ? (
          <div className="px-2 py-4 text-sm text-[var(--manatee)]">
            Nenhum resultado encontrado.
          </div>
        ) : (
          <ul className="flex flex-col gap-2">
            {filteredEntries.map((entry) => {
              const isCurrent = location.pathname === entry.path;

              return (
                <li key={entry.id}>
                  <button
                    type="button"
                    onClick={() => handlePersonaClick(entry.path)}
                    className={cn(
                      "w-full rounded-xl border px-3 py-2 text-left transition",
                      isCurrent
                        ? "border-[var(--verdigris)] bg-[var(--verdigris)]/10"
                        : "border-transparent hover:border-[var(--light-silver)] hover:bg-[var(--ghost-white)]"
                    )}
                    aria-current={isCurrent ? "page" : undefined}
                  >
                    <span className="typo-overline text-[var(--manatee)]">
                      {entry.subtitle}
                    </span>
                    <span className="mt-1 block typo-body-2 text-[var(--dark-charcoal)] line-clamp-2">
                      {entry.title}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
