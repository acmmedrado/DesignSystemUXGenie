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
  updatedAt: Date;
};

type PersonasSectionProps = {
  personas: GetAllPersonasResponse[];
};

export function PersonasSection({ personas }: PersonasSectionProps) {
  const { openDialog } = useMultiStepDialog();
  return (
    <div className="bg-white flex flex-col flex-1 rounded-[8px] p-3 gap-3">
      {personas.length !== 0 && (
        <div className="flex flex-row items-center justify-between w-full">
          <div className="flex flex-row items-center gap-3">
            <span className="typo-h6 text-[var(--dark-charcoal)]">
              Estudos de discovery
            </span>
            <Badge className="bg-[var(--tiffany-blue)]">
              {personas.length}
            </Badge>
          </div>
          <div className="flex flex-row items-center gap-3">
            <div className="relative">
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <SearchNormal size="16" color="var(--dark-charcoal)" />
              </div>
              <Input placeholder="Pesquisar" className="w-[339px] pr-10" />
            </div>

            <Button variant={"bg-gradient-light-rounded"} onClick={openDialog}>
              Novo estudo
            </Button>
          </div>
        </div>
      )}
      <div className="flex-1">
        <PersonaList data={personas} />
      </div>
    </div>
  );
}
