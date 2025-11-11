// src/components/PersonaTable.tsx
import React, { useMemo } from "react";
import {
  type ColumnDef,
  type RowSelectionState,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";

// DS: imports diretos (sem barrel)
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/design-system/atoms/table";
import { Checkbox } from "@/design-system/atoms/checkbox";
import { Button } from "@/design-system/atoms/button";

// Ícones do Design System (locais)
import IcoArrowRight from "@/design-system/icons/IcoArrowCircleRight";
import IcoDownload from "@/design-system/icons/IcoDocumentDownload";
import IcoTrash from "@/design-system/icons/IcoTrash";
import IcoUserOctagon from "@/design-system/icons/IcoUserOctagon";

import PeopleGroup from "@/assets/people-group.svg";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { httpClient } from "@/services/httpClient";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useMultiStepDialog } from "@/contexts/MultiStepDialogContext";
import { useProjectDialog } from "@/contexts/ProjectDialogContext";

import { Pagination } from "@/design-system/atoms/pagination";

// ✅ novo: modal de confirmação de exclusão
import { ConfirmDeleteDialog } from "@/design-system/components/modals/ConfirmDeleteDialog";
import { parseApiError } from "@/lib/parse-api-error";

export type PersonaRow = {
  id: string;
  name: string;
  info: string;
  mainObjective: string;
  updatedAt: Date | string;
};

type ColMeta = { headerClassName?: string; cellClassName?: string };

// props
type Props = { data: PersonaRow[]; query?: string; projectId?: string };

/* Botão de ícone local (consome qualquer ícone TSX do DS) */
type IconCmp = React.ComponentType<
  React.SVGProps<SVGSVGElement> & {
    className?: string;
    size?: number | string;
    color?: string;
    strokeWidth?: number;
  }
>;

function IconButton({
  Icon,
  title,
  onClick,
}: {
  Icon: IconCmp;
  title: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className="btn btn--teal btn--square btn--icon-only"
      onClick={onClick}
      title={title}
      aria-label={title}
    >
      <Icon className="!size-5 text-white" />
    </button>
  );
}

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
      <Button className="btn btn--degrade btn--round" onClick={onActionClick}>
        Começar novo estudo
      </Button>
    </div>
  );
}

/* --------- MOBILE (xs/sm): cartões --------- */
function MobileList({
  rows,
  rowSelection,
  setRowSelection,
  onDelete,
  onOpen,
}: {
  rows: PersonaRow[];
  rowSelection: RowSelectionState;
  setRowSelection: React.Dispatch<React.SetStateAction<RowSelectionState>>;
  onDelete: (id: string, name: string) => void; // 👈 inclui nome
  onOpen: (id: string) => void;
}) {
  return (
    <div className="flex flex-col gap-3 tbl--persona is-mobile">
      {rows.map((p) => {
        const fullInfo = p.info ?? "";
        const fullObjective = p.mainObjective ?? "";
        const checked = !!rowSelection[p.id];

        return (
          <div key={p.id} className="rounded-[8px] bg-white p-3">
            <div className="flex items-center gap-2">
              <label
                htmlFor={`mrow-${p.id}`}
                className="flex items-center gap-2 cursor-pointer"
              >
                <Checkbox
                  id={`mrow-${p.id}`}
                  className="check"
                  checked={checked}
                  onCheckedChange={(v) =>
                    setRowSelection((prev) => {
                      const next = { ...prev };
                      if (v === true) next[p.id] = true;
                      else delete next[p.id];
                      return next;
                    })
                  }
                  aria-label={`Selecionar ${p.name}`}
                  sizePx={18}
                  radiusPx={7}
                />
                <span className="tbl-chip shrink-0">
                  <IcoUserOctagon className="!size-[18px] mr-2" />
                  Persona
                </span>
                <div
                  className="typo-subtitle-1 ml-2 break-words clamp-name"
                  title={p.name}
                >
                  {p.name}
                </div>
              </label>
            </div>

            {p.mainObjective && (
              <div className="mt-3">
                <div className="typo-overline opacity-70">Intenção de uso</div>
                <div
                  className="typo-label break-words clamp-objective"
                  title={fullObjective}
                >
                  {p.mainObjective}
                </div>
              </div>
            )}

            {fullInfo && (
              <div className="mt-2">
                <div className="typo-overline opacity-70">
                  Descritivo do estudo
                </div>
                <div
                  className="typo-label break-words clamp-info"
                  title={fullInfo}
                >
                  {fullInfo}
                </div>
              </div>
            )}

            <div className="mt-3 flex justify-end gap-2">
              <IconButton
                Icon={IcoTrash}
                title="Excluir"
                onClick={() => onDelete(p.id, p.name)}
              />
              <IconButton
                Icon={IcoDownload}
                title="Baixar"
                onClick={() => alert(`Baixar: ${p.name}`)}
              />
              <IconButton
                Icon={IcoArrowRight}
                title="Abrir"
                onClick={() => onOpen(p.id)}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* --------- DESKTOP (md+): tabela + paginação --------- */
export default function PersonaTable({ data, query = "", projectId }: Props) {
  const navigate = useNavigate();
  const { openDialog: openPersonaDialog } = useMultiStepDialog();
  const { openDialog: openProjectDialog } = useProjectDialog();
  const queryClient = useQueryClient();

  // alvo da exclusão (abre modal quando != null)
  const [deleteTarget, setDeleteTarget] = React.useState<{
    id: string;
    name: string;
  } | null>(null);

  const {
    mutateAsync: deletePersona,
    isPending: isDeleting,
  } = useMutation({
    mutationFn: async (id: string) =>
      (await httpClient.delete(`/persona/${id}`)).data,
    onSuccess: () => {
      toast.info("Sucesso!", { description: "A persona foi deletada." });
      queryClient.invalidateQueries({ queryKey: ["getAllPersonas"] });
    },
    onError: (error) => {
      console.error("Failed to delete persona.", error);
      const { title, description } = parseApiError(error, {
        fallbackMessage: "Erro ao deletar persona.",
        unexpectedMessage: "Erro ao deletar persona. Tente novamente.",
      });

      toast.error(title, description ? { description } : undefined);
    },
    onSettled: () => {
      setDeleteTarget(null);
    },
  });

  async function handleDeletePersona(id: string) {
    await deletePersona(id);
  }

  // filtro client-side (case/acentos-insensível)
  const norm = (s: string) =>
    (s || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();

  const q = norm(query.trim());
  const filteredData = useMemo(() => {
    if (!q) return data;
    return data.filter((p) => {
      const hay = norm(
        `${p.name ?? ""} ${p.mainObjective ?? ""} ${p.info ?? ""}`
      );
      return hay.includes(q);
    });
  }, [data, q]);

  // seleção de linhas (TanStack)
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});

  // paginação client-side
  const [page, setPage] = React.useState(1);
  const pageSize = 10;

  const totalItems = filteredData.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  React.useEffect(() => {
    setPage(1);
    setRowSelection({});
  }, [q]);

  React.useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [totalPages, page]);

  const pageData = useMemo(
    () => filteredData.slice((page - 1) * pageSize, page * pageSize),
    [filteredData, page, pageSize]
  );

  // colunas
  const columns = useMemo<ColumnDef<PersonaRow>[]>(
    () => [
      {
        id: "select",
        header: ({ table }) => {
          const isAll = table.getIsAllPageRowsSelected();
          const isSome = table.getIsSomePageRowsSelected();
          const headerState = isAll ? true : isSome ? "indeterminate" : false;

          return (
            <Checkbox
              className="check"
              checked={headerState}
              onCheckedChange={(v) => table.toggleAllPageRowsSelected(v === true)}
              aria-label="Selecionar todas as linhas"
              sizePx={18}
              radiusPx={7}
            />
          );
        },
        cell: ({ row }) => (
          <Checkbox
            className="check"
            checked={row.getIsSelected()}
            onCheckedChange={(v) => row.toggleSelected(v === true)}
            aria-label="Selecionar linha"
            sizePx={18}
            radiusPx={7}
          />
        ),
        meta: {
          headerClassName: "w-[44px]",
          cellClassName: "w-[44px]",
        } as ColMeta,
      },
      {
        header: "Tipo",
        cell: () => (
          <span className="tbl-chip">
            <IcoUserOctagon className="!size-[18px] mr-2" />
            Persona
          </span>
        ),
        meta: {
          headerClassName: "hidden xl:table-cell xl:w-[20%]",
          cellClassName: "hidden xl:table-cell xl:w-[20%]",
        } as ColMeta,
      },
      {
        accessorKey: "name",
        header: "Nome do estudo",
        cell: ({ row }) => (
          <div
            className="typo-subtitle-1 break-words clamp-name"
            title={row.getValue("name") as string}
          >
            {row.getValue("name") as string}
          </div>
        ),
        meta: {
          headerClassName: "w-[20%]",
          cellClassName: "w-[20%] pr-3",
        } as ColMeta,
      },
      {
        accessorKey: "info",
        header: "Descritivo do estudo",
        cell: ({ row }) => {
          const full = String(row.getValue("info") ?? "");
          return (
            <p className="typo-label break-words clamp-info" title={full}>
              {full}
            </p>
          );
        },
        meta: {
          headerClassName: "w-[25%]",
          cellClassName: "w-25%]",
        } as ColMeta,
      },
      {
        accessorKey: "mainObjective",
        header: "Intenção de uso",
        cell: ({ row }) => (
          <p
            className="typo-label opacity-80 break-words clamp-objective"
            title={String(row.getValue("mainObjective") ?? "")}
          >
            {String(row.getValue("mainObjective") ?? "")}
          </p>
        ),
        meta: {
          headerClassName: "w-[35%]",
          cellClassName: "w-[35%] pr-3",
        } as ColMeta,
      },
      {
        id: "actions",
        header: "Ações",
        cell: ({ row }) => {
          const p = row.original;
          return (
            <div className="flex items-center gap-2 justify-end">
              {/* ✅ Botão Excluir: abre o modal de confirmação */}
              <IconButton
                Icon={IcoTrash}
                title="Excluir"
                onClick={() => setDeleteTarget({ id: p.id, name: p.name })}
              />
              <IconButton
                Icon={IcoDownload}
                title="Baixar"
                onClick={() => alert(`Baixar: ${p.name}`)}
              />
              <IconButton
                Icon={IcoArrowRight}
                title="Abrir"
                onClick={() => navigate(`/persona/${p.id}`)}
              />
            </div>
          );
        },
        meta: {
          headerClassName: "text-right w-[180px]",
          cellClassName: "text-right w-[180px]",
        } as ColMeta,
      },
    ],
    [navigate]
  );

  const table = useReactTable({
    data: pageData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    state: { rowSelection },
    onRowSelectionChange: setRowSelection,
    enableRowSelection: true,
    enableMultiRowSelection: true,
    getRowId: (row) => row.id,
  });

  if (!filteredData || filteredData.length === 0) {
    const handleOpenDialog = () => {
      if (projectId) {
        openPersonaDialog({ projectId });
        return;
      }

      openProjectDialog();
    };

    return <EmptyState onActionClick={handleOpenDialog} />;
  }

  return (
    <div className="w-full">
      {/* MOBILE (cards) com faixa de paginação cinza */}
      <div className="md:hidden rounded-[12px] bg-white overflow-hidden">
        <div className="p-3">
          <MobileList
            rows={pageData}
            rowSelection={rowSelection}
            setRowSelection={setRowSelection}
            onDelete={(id, name) => setDeleteTarget({ id, name })}
            onOpen={(id) => navigate(`/persona/${id}`)}
          />
        </div>
        <div className="flex items-center justify-end px-3 py-3 bg-[var(--tbl-head-bg,#F7F7F8)]">
          <Pagination
            currentPage={page}
            totalItems={totalItems}
            pageSize={pageSize}
            onPageChange={(p) => {
              setRowSelection({});
              setPage(p);
            }}
            maxButtons={3}
            size="sm"
          />
        </div>
      </div>

      {/* DESKTOP: tabela em container e footer cinza colado */}
      <div className="hidden md:block rounded-[12px] bg-white overflow-hidden">
        <Table className="table-fixed w-full tbl--persona">
          <TableHeader className="bg-[var(--tbl-head-bg,#F7F7F8)]">
            {table.getHeaderGroups().map((hg) => (
              <TableRow key={hg.id}>
                {hg.headers.map((h) => (
                  <TableHead
                    key={h.id}
                    className={
                      (h.column.columnDef.meta as ColMeta | undefined)
                        ?.headerClassName
                    }
                  >
                    {h.isPlaceholder
                      ? null
                      : flexRender(h.column.columnDef.header, h.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id} className="tbl-row tbl-row--zebra">
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className={
                        (cell.column.columnDef.meta as ColMeta | undefined)
                          ?.cellClassName
                      }
                    >
                      <div className="whitespace-normal break-words">
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </div>
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow className="tbl-row">
                <TableCell
                  colSpan={table.getAllColumns().length}
                  className="h-24 text-center text-[var(--ink-700,#435565)]"
                >
                  Nenhum resultado encontrado.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        {/* faixa cinza do rodapé (igual topo) */}
        <div className="flex items-center justify-end px-4 py-3 bg-[var(--tbl-head-bg,#F7F7F8)]">
          <Pagination
            currentPage={page}
            totalItems={totalItems}
            pageSize={pageSize}
            onPageChange={(p) => {
              setRowSelection({});
              setPage(p);
            }}
            maxButtons={5}
            size="md"
          />
        </div>
      </div>

      {/* ✅ Modal de confirmação de exclusão */}
      <ConfirmDeleteDialog
        open={!!deleteTarget}
        onOpenChange={(o) => {
          if (!o) setDeleteTarget(null);
        }}
        onConfirm={() => deleteTarget && handleDeletePersona(deleteTarget.id)}
        onCancel={() => setDeleteTarget(null)}
        title={
          deleteTarget ? `Excluir “${deleteTarget.name}” definitivamente?` : ""
        }
        description="Esta ação não pode ser desfeita. Tem certeza de que deseja excluir?"
        confirmLabel={isDeleting ? "Excluindo…" : "Excluir"}
        cancelLabel="Cancelar"
        disabled={isDeleting}
      />
    </div>
  );
}
