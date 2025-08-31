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
import { Checkbox } from "./ui/checkbox";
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
import { useNavigate } from "react-router";

type GetAllPersonasResponse = {
  id: string;
  name: string;
  info: string;
  mainObjective: string;
  updatedAt: Date;
};

interface PersonaListProps {
  data: GetAllPersonasResponse[];
}

function EmptyState({ onActionClick }: { onActionClick: () => void }) {
  return (
    <div className="bg-white flex flex-col flex-1 rounded-[8px] [@media_(max-height:768px)]:min-h-[500px] items-center justify-center gap-[36px] min-h-[700px]">
      <img className="relative left-4" src={PeopleGroup} />
      <div className="flex flex-col gap-1">
        <p className="typo-body-1 text-[var(--dark-charcoal)] text-center">
          Seu espaço de descobertas está esperando por você
        </p>
        <p className="typo-label text-[var(--dark-charcoal)] w-[433px] text-center">
          Crie estudos personalizados para entender melhor seus usuários, testar
          hipóteses e construir experiências mais relevantes.
        </p>
      </div>
      <Button variant={"bg-gradient-full-rounded"} onClick={onActionClick}>
        Começar novo estudo
      </Button>
    </div>
  );
}

export const columns: ColumnDef<GetAllPersonasResponse>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        className="data-[state=checked]:border-blue-600 data-[state=checked]:bg-blue-600 data-[state=checked]:text-white dark:data-[state=checked]:border-blue-700 dark:data-[state=checked]:bg-blue-700"
        checked={table.getIsAllPageRowsSelected()}
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Selecionar todas as linhas"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        className="data-[state=checked]:border-blue-600 data-[state=checked]:bg-blue-600 data-[state=checked]:text-white dark:data-[state=checked]:border-blue-700 dark:data-[state=checked]:bg-blue-700"
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Selecionar linha"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },

  {
    header: "Tipo",
    cell: ({ row }) => {
      const type = row.getValue("type") as string;

      return (
        <Badge className="bg-[var(--purple)] uppercase">
          <UserOctagon color="white" variant="Bulk" className="!size-[18px]" />
          Persona
        </Badge>
      );
    },
  },

  {
    accessorKey: "name",
    header: "Nome da persona",
    cell: ({ row }) => (
      <div className="typo-subtitle-1 text-[var(--dark-charcoal)]">
        {row.getValue("name")}
      </div>
    ),
  },

  {
    accessorKey: "info",
    header: "Descritivo da persona",
    cell: ({ row }) => {
      const fullInfo = row.getValue("info") as string;
      return (
        <p
          className="typo-label text-[var(--dark-charcoal)] truncate"
          title={fullInfo}
        >
          {fullInfo}
        </p>
      );
    },
  },

  {
    accessorKey: "mainObjective",
    header: "Intenção de Uso",
    cell: ({ row }) => (
      <p className="typo-label text-[var(--dark-charcoal)] truncate">
        {row.getValue("mainObjective")}
      </p>
    ),
  },

  {
    accessorKey: "updatedAt",
    header: "Última Alteração",
    cell: ({ row }) => {
      const date = row.getValue("updatedAt") as string;

      const timeAgo = formatDistanceToNow(new Date(date), {
        addSuffix: true,
        locale: ptBR,
      });

      return (
        <p className="typo-caption text-[var(--dark-charcoal)]">{timeAgo}</p>
      );
    },
  },

  {
    id: "actions",
    header: "Ações",
    cell: ({ row }) => {
      const persona = row.original;

      const navigate = useNavigate();

      const queryClient = useQueryClient();

      const { mutateAsync: deletePersona } = useMutation({
        mutationFn: async (id: string) => {
          const { data } = await httpClient.delete(`/persona/${id}`);
          return data;
        },
        onSuccess: () => {
          toast.info("Sucesso!", {
            description: "A persona foi deletada.",
          });
          queryClient.invalidateQueries({ queryKey: ["getAllPersonas"] });
        },
        onError: (error) => {
          if (isAxiosError(error)) {
            console.log(JSON.stringify(error.response?.data, null, 2));
          }
          alert("Erro ao deletar persona. Tente novamente.");
        },
      });

      async function handleDeletePersona(id: string) {
        await deletePersona(id);
      }

      return (
        <div className="flex items-center gap-2">
          <Button
            variant="icon-light-rounded"
            onClick={() => handleDeletePersona(persona.id)}
          >
            <Trash color="#fff" variant="Outline" className="!size-5" />
          </Button>
          <Button
            variant="icon-light-rounded"
            onClick={() => alert(`Iniciando: ${persona.name}`)}
          >
            <DocumentDownload
              color="#fff"
              variant="Outline"
              className="!size-5"
            />
          </Button>
          <Button
            variant="icon-light-rounded"
            onClick={() => navigate(`/persona/${persona.id}`)}
          >
            <ArrowCircleRight
              color="#fff"
              variant="Outline"
              className="!size-5"
            />
          </Button>
        </div>
      );
    },
  },
];

export function PersonaList({ data }: PersonaListProps) {
  const { openDialog } = useMultiStepDialog();

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (!data || data.length === 0) {
    return <EmptyState onActionClick={openDialog} />;
  }

  return (
    <div className="w-full bg-[var(--ghost-white)] rounded-[8px] border border-[var(--ghost-white)]">
      <Table className="table-fixed">
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id} className="bg-[var(--ghost-white)]">
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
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
                className="bg-white even:bg-[var(--ghost-white)] h-16"
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center">
                Nenhum resultado encontrado.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
