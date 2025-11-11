import { useState } from "react";
import PersonaTable, { type PersonaRow } from "@/design-system/components/PersonaTable";
import { Button } from "@/design-system/atoms/button";
import { Badge } from "@/design-system/atoms/badge";
import TextFieldSearch from "@/design-system/atoms/TextFieldSearch";
import { useMultiStepDialog } from "@/contexts/MultiStepDialogContext";
import { useProjectDialog } from "@/contexts/ProjectDialogContext";

type Props = {
  personas: PersonaRow[];
  className?: string;
  projectId?: string;
};

function PersonasSection({ personas, className = "", projectId }: Props) {
  const [query, setQuery] = useState("");
  const { openDialog } = useMultiStepDialog();
  const { openDialog: openProjectDialog } = useProjectDialog();

  const handleStartStudy = () => {
    if (projectId) {
      openDialog({ projectId });
      return;
    }

    openProjectDialog();
  };

  return (
    <section className={`bg-white flex flex-col rounded-[8px] p-3 gap-3 min-w-0 ${className}`}>
      {/* header */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between w-full min-w-0">
        <div className="flex items-center gap-3 min-w-0">
          <span className="typo-h6 text-[var(--dark-charcoal)]">Estudos de discovery</span>
        </div>

        {/* busca + botão */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto min-w-0">
          <TextFieldSearch
            value={query}
            onValueChange={setQuery}
            onEnter={(v) => setQuery(v.trim())}
            placeholder="Pesquisar"
            className="flex-1 min-w-0"
          />

          <button
            type="button"
            className="btn btn--square btn--degrade"
            onClick={handleStartStudy}
          >
            <span className="btn__label">Começar novo estudo</span>
          </button>
        </div>
      </div>

      <PersonaTable data={personas} query={query} projectId={projectId} />
    </section>
  );
}

export { PersonasSection };
