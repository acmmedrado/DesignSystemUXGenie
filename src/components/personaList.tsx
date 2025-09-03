import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import PeopleGroup from "@/assets/people-group.svg";
import {
  ArrowCircleRight,
  DocumentDownload,
  Trash,
  UserOctagon,
} from "iconsax-reactjs";
import { useMultiStepDialog } from "@/contexts/MultiStepDialogContext";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { httpClient } from "@/services/httpClient";
import { isAxiosError } from "axios";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

/* Tipos */
type GetAllPersonasResponse = {
  id: string;
  name: string;
  info: string;
  mainObjective: string;
  updatedAt: Date | string;
};

interface PersonaListProps {
  data: GetAllPersonasResponse[];
}

/* Empty state “limpo” (sem cartão) – o cartão fica por conta do pai, se quiser */
function EmptyState({ onActionClick }: { onActionClick: () => void }) {
  return (
    <div className="h-full min-h-0 flex flex-col items-center justify-center gap-9 p-10 text-center">
      <img className="relative left-4" src={PeopleGroup} alt="" />
      <div className="max-w-[560px] mx-auto">
        <p className="typo-body-1 text-[var(--ink-900,#1c1c1c)]">
          Seu espaço de descobertas está esperando por você
        </p>
        <p className="typo-label text-[var(--ink-900,#1c1c1c)] opacity-80">
          Crie estudos personalizados para entender melhor seus usuários, testar
          hipóteses e construir experiências mais relevantes.
        </p>
      </div>
      <Button
        className="btn btn--degrade btn--round"
        onClick={onActionClick}
        aria-label="Começar novo estudo"
      >
        Começar novo estudo
      </Button>
    </div>
  );
}

/* Colunas – sem hooks dentro das células */
function buildColumns(meta: {
  onDelete: (id: string) => Promise<void>;
  onNavigate: (to: string) => void;
}): ColumnDef<GetAllPersonasResponse>[] {
  return [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          className="check"
          checked={table.getIsAllPageRowsSelected()}
          onCheckedChange={(v) => table.toggleAllPageRowsSelected(!!v)}
          aria-label="Selecionar todas as linhas"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          className="check"
          checked={row.getIsSelected()}
          onCheckedChange={(v) => row.toggleSelected(!!v)}
          aria-label="Selecionar linha"
        />
      ),
      enableSorting: false,
      enableHiding: false,
      size: 48,
    },
    {
      header: "Tipo",
      cell: () => (
        <Badge className="badge badge--purple uppercase gap-2">
          <UserOctagon color="currentColor" variant="Bulk" className="!size-[18px]" />
          Persona
        </Badge>
      ),
      size: 140,
    },
    {
      accessorKey: "name",
      header: "Nome da persona",
      cell: ({ row }) => (
        <div className="typo-subtitle-1 text-[var(--ink-900,#1c1c1c)]">
          {row.getValue("name")}
        </div>
      ),
      size: 260,
    },
    {
      accessorKey: "info",
      header: "Descritivo da persona",
      cell: ({ row }) => {
        const fullInfo = String(row.getValue("info") ?? "");
        return (
          <p
            className="typo-label text-[var(--ink-900,#1c1c1c)] opacity-80 truncate"
            title={fullInfo}
          >
            {fullInfo}
          </p>
        );
      },
    },
    {
      accessorKey: "mainObjective",
      header: "Intenção de uso",
      cell: ({ row }) => (
        <p className="typo-label text-[var(--ink-900,#1c1c1c)] opacity-80 truncate">
          {String(row.getValue("mainObjective") ?? "")}
        </p>
      ),
      size: 220,
    },
    {
      accessorKey: "updatedAt",
      header: "Última alteração",
      cell: ({ row }) => {
        const raw = row.getValue("updatedAt") as string | Date;
        const date =
          typeof raw === "string" || raw instanceof Date ? new Date(raw) : null;

        const timeAgo = date
          ? formatDistanceToNow(date, { addSuffix: true, locale: ptBR })
          : "—";

        return (
          <p className="typo-caption text-[var(--ink-900,#1c1c1c)]">{timeAgo}</p>
        );
      },
      size: 160,
    },
    {
      id: "actions",
      header: "Ações",
      cell: ({ row }) => {
        const persona = row.original;
        return (
          <div className="flex items-center gap-2">
            <Button
              className="btn btn--icon-only btn--round btn--outline"
              onClick={() => meta.onDelete(persona.id)}
              aria-label={`Excluir ${persona.name}`}
              title="Excluir"
            >
              <Trash className="!size-5" />
            </Button>

            <Button
              className="btn btn--icon-only btn--round btn--outline"
              onClick={() => alert(`Iniciando download: ${persona.name}`)}
              aria-label={`Baixar ${persona.name}`}
              title="Baixar"
            >
              <DocumentDownload className="!size-5" />
            </Button>

            <Button
              className="btn btn--icon-only btn--round btn--outline"
              onClick={() => meta.onNavigate(`/persona/${persona.id}`)}
              aria-label={`Abrir ${persona.name}`}
              title="Abrir"
            >
              <ArrowCircleRight className="!size-5" />
            </Button>
          </div>
        );
      },
      size: 160,
    },
  ];
}

/* Componente principal – sem cartão; usa apenas o espaço do main */
export function PersonaList({ data }: PersonaListProps) {
  const { openDialog } = useMultiStepDialog();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { mutateAsync: deletePersona } = useMutation({
    mutationFn: async (id: string) => {
      const { data } = await httpClient.delete(`/persona/${id}`);
      return data;
    },
    onSuccess: () => {
      toast.info("Sucesso!", { description: "A persona foi deletada." });
      queryClient.invalidateQueries({ queryKey: ["getAllPersonas"] });
    },
    onError: (error) => {
      if (isAxiosError(error)) {
        // eslint-disable-next-line no-console
        console.log(JSON.stringify(error.response?.data, null, 2));
      }
      toast.error("Erro ao deletar persona. Tente novamente.");
    },
  });

  async function handleDeletePersona(id: string) {
    await deletePersona(id);
  }

  const columns = buildColumns({
    onDelete: handleDeletePersona,
    onNavigate: navigate,
  });

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (!data || data.length === 0) {
    return <EmptyState onActionClick={openDialog} />;
  }

  return (
    <Table className="table-fixed min-w-full">
      <TableHeader className="sticky top-0 z-10 bg-[var(--surface-2,#f8fafc)]">
        {table.getHeaderGroups().map((headerGroup) => (
          <TableRow key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <TableHead
                key={header.id}
                className="typo-caption uppercase tracking-[.02em] text-[var(--ink-700,#435565)]"
              >
                {header.isPlaceholder
                  ? null
                  : flexRender(header.column.columnDef.header, header.getContext())}
              </TableHead>
            ))}
          </TableRow>
        ))}
      </TableHeader>

      <TableBody>
        {table.getRowModel().rows?.length ? (
          table.getRowModel().rows.map((row) => (
            <TableRow
              key={row.id}
              data-state={row.getIsSelected() && "selected"}
              className="bg-[var(--surface,#fff)] even:bg-[var(--surface-2,#f8fafc)] h-16"
            >
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id} className="text-[var(--ink-900,#1c1c1c)]">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell
              colSpan={columns.length}
              className="h-24 text-center text-[var(--ink-700,#435565)]"
            >
              Nenhum resultado encontrado.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
