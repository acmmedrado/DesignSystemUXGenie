import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SearchNormal } from "iconsax-reactjs";
import { PersonaList } from "../../../components/personaList";
import { useMultiStepDialog } from "@/contexts/MultiStepDialogContext";

type GetAllPersonasResponse = {
  id: string;
  name: string;
  info: string;
  mainObjective: string;
  updatedAt: string;
};

type PersonasSectionProps = {
  personas: GetAllPersonasResponse[];
  className?: string;
};

export function PersonasSection({ personas, className }: PersonasSectionProps) {
  const { openDialog } = useMultiStepDialog();

  return (
    <div className={`bg-white flex flex-col flex-1 rounded-[8px] p-3 gap-3 min-w-0 ${className || ""}`}>
      {personas.length !== 0 && (
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between w-full min-w-0">
          <div className="flex flex-row items-center gap-3">
            <span className="typo-h6 text-[var(--dark-charcoal)]">
              Estudos de discovery
            </span>
            <Badge className="bg-[var(--tiffany-blue)]">{personas.length}</Badge>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto min-w-0">
            <div className="relative flex-1 sm:flex-none min-w-0">
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <SearchNormal size="16" color="var(--dark-charcoal)" />
              </div>
              <Input placeholder="Pesquisar" className="w-full sm:max-w-[339px] pr-10" />
            </div>

            <Button
              variant="bg-gradient-light-rounded"
              onClick={openDialog}
              className="whitespace-nowrap"
            >
              Novo estudo
            </Button>
          </div>
        </div>
      )}

      <div className="flex-1 min-w-0">
        <PersonaList data={personas} />
      </div>
    </div>
  );
}
