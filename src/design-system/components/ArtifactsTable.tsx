import { useMemo, useState, type Dispatch, type SetStateAction } from "react";
import {
  type ColumnDef,
  type RowSelectionState,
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
} from "@/design-system/atoms/table";
import { Checkbox } from "@/design-system/atoms/checkbox";
import { Button } from "@/design-system/atoms/button";
import { Pagination } from "@/design-system/atoms/pagination";
import IcoArrowCircleRight from "@/design-system/icons/IcoArrowCircleRight";
import IcoUserOctagon from "@/design-system/icons/IcoUserOctagon";
import IcoDocument from "@/design-system/icons/IcoDocument";

import { cn } from "@/lib/utils";

export type ArtifactRow = {
  id: string;
  name: string;
  type: "persona" | "chat" | "journey";
  description?: string | null;
  updatedAt?: Date | string | null;
  path: string;
};

export type ArtifactTableProps = {
  data: ArtifactRow[];
  onOpen: (path: string) => void;
};

function formatDateLabel(value?: Date | string | null): string | null {
  if (!value) {
    return null;
  }

  const asDate = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(asDate.getTime())) {
    return null;
  }

  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(asDate);
}

function TypeChip({ type }: { type: ArtifactRow["type"] }) {
  const iconProps = { className: "!size-[18px] mr-2" } as const;

  if (type === "chat") {
    return (
      <span className="tbl-chip">
        <IcoDocument {...iconProps} />
        Chat
      </span>
    );
  }

  if (type === "journey") {
    return (
      <span className="tbl-chip">
        <IcoDocument {...iconProps} />
        Jornada
      </span>
    );
  }

  return (
    <span className="tbl-chip">
      <IcoUserOctagon {...iconProps} />
      Persona
    </span>
  );
}

function MobileList({
  rows,
  rowSelection,
  setRowSelection,
  onOpen,
}: {
  rows: ArtifactRow[];
  rowSelection: RowSelectionState;
  setRowSelection: Dispatch<SetStateAction<RowSelectionState>>;
  onOpen: (path: string) => void;
}) {
  return (
    <div className="flex flex-col gap-3 tbl--persona is-mobile">
      {rows.map((artifact) => {
        const checked = !!rowSelection[artifact.id];
        const description = artifact.description ?? "Sem descrição disponível";
        const updatedAt = formatDateLabel(artifact.updatedAt);

        return (
          <div key={artifact.id} className="rounded-[8px] bg-white p-3">
            <div className="flex items-center gap-2">
              <label
                htmlFor={`artifact-${artifact.id}`}
                className="flex items-center gap-2 cursor-pointer"
              >
                <Checkbox
                  id={`artifact-${artifact.id}`}
                  className="check"
                  checked={checked}
                  onCheckedChange={(value) =>
                    setRowSelection((prev) => {
                      const next = { ...prev };
                      if (value === true) {
                        next[artifact.id] = true;
                      } else {
                        delete next[artifact.id];
                      }
                      return next;
                    })
                  }
                  aria-label={`Selecionar ${artifact.name}`}
                  sizePx={18}
                  radiusPx={7}
                />
                <TypeChip type={artifact.type} />
                <div
                  className="typo-subtitle-1 ml-2 break-words clamp-name"
                  title={artifact.name}
                >
                  {artifact.name}
                </div>
              </label>
            </div>

            <div className="mt-3">
              <div className="typo-overline opacity-70">Descrição</div>
              <div
                className="typo-label break-words clamp-info"
                title={description}
              >
                {description}
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3">
              <div>
                <div className="typo-overline opacity-70">Atualizado em</div>
                <div className="typo-label" title={updatedAt ?? "Sem registro"}>
                  {updatedAt ?? "--"}
                </div>
              </div>
            </div>

            <div className="mt-3 flex justify-end">
              <Button
                className="btn btn--teal btn--square"
                onClick={() => onOpen(artifact.path)}
              >
                <span className="btn__label">Abrir</span>
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function ArtifactsTable({ data, onOpen }: ArtifactTableProps) {
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const columns = useMemo<ColumnDef<ArtifactRow>[]>(
    () => [
      {
        id: "select",
        header: ({ table }) => (
          <Checkbox
            className="check"
            checked={
              table.getIsAllPageRowsSelected()
                ? true
                : table.getIsSomePageRowsSelected()
                ? "indeterminate"
                : false
            }
            onCheckedChange={(value) =>
              table.toggleAllPageRowsSelected(!!value)
            }
            aria-label="Selecionar todos"
            sizePx={18}
            radiusPx={7}
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            className="check"
            checked={row.getIsSelected()}
            onCheckedChange={(value) => row.toggleSelected(!!value)}
            aria-label={`Selecionar ${row.original.name}`}
            sizePx={18}
            radiusPx={7}
          />
        ),
        enableSorting: false,
        enableHiding: false,
        meta: {
          headerClassName: "w-[72px]", // align with other tables
          cellClassName: "w-[72px]",
        },
      },
      {
        accessorKey: "name",
        header: "Nome",
        cell: ({ getValue }) => (
          <span className="typo-label text-[var(--ink-900,#1c1c1c)]">
            {getValue<string>()}
          </span>
        ),
        meta: {
          headerClassName: "text-left",
          cellClassName: "align-top",
        },
      },
      {
        accessorKey: "type",
        header: "Tipo",
        cell: ({ row }) => <TypeChip type={row.original.type} />,
        meta: {
          headerClassName: "w-[160px]",
          cellClassName: "w-[160px] align-top",
        },
      },
      {
        accessorKey: "description",
        header: "Descrição",
        cell: ({ getValue }) => {
          const description = getValue<string | null | undefined>();
          return (
            <span className="typo-body-2 text-[var(--manatee,#8A8A9E)]">
              {description && description.trim().length > 0
                ? description
                : "Sem descrição disponível"}
            </span>
          );
        },
        meta: {
          headerClassName: "min-w-[240px]",
          cellClassName: "align-top",
        },
      },
      {
        accessorKey: "updatedAt",
        header: "Atualizado em",
        cell: ({ getValue }) => {
          const label = formatDateLabel(getValue<Date | string | null | undefined>());
          return <span className="typo-body-2">{label ?? "--"}</span>;
        },
        meta: {
          headerClassName: "w-[160px] text-left",
          cellClassName: "w-[160px] align-top",
        },
      },
      {
        id: "actions",
        header: "",
        cell: ({ row }) => (
          <div className="flex justify-end">
            <button
              type="button"
              className={cn(
                "btn btn--teal btn--square btn--icon-only",
                "ml-auto"
              )}
              onClick={() => onOpen(row.original.path)}
              aria-label={`Abrir ${row.original.name}`}
            >
              <IcoArrowCircleRight className="!size-5 text-white" />
            </button>
          </div>
        ),
        enableSorting: false,
        meta: {
          headerClassName: "w-[96px]",
          cellClassName: "w-[96px] align-top",
        },
      },
    ],
    [onOpen]
  );

  const table = useReactTable({
    data,
    columns,
    state: {
      rowSelection,
    },
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
  });

  const totalItems = data.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const clampedPage = Math.min(page, totalPages);
  const startIndex = (clampedPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const allRows = table.getRowModel().rows;
  const pageRows = allRows.slice(startIndex, endIndex);
  const pageData = pageRows.map((row) => row.original);

  const handlePageChange = (nextPage: number) => {
    const safePage = Math.max(1, Math.min(nextPage, totalPages));
    setRowSelection({});
    setPage(safePage);
  };

  return (
    <div className="w-full">
      <div className="md:hidden rounded-[12px] bg-white overflow-hidden">
        <div className="p-3">
          <MobileList
            rows={pageData}
            rowSelection={rowSelection}
            setRowSelection={setRowSelection}
            onOpen={onOpen}
          />
        </div>
        <div className="flex items-center justify-end px-3 py-3 bg-[var(--tbl-head-bg,#F7F7F8)]">
          <Pagination
            currentPage={clampedPage}
            totalItems={totalItems}
            pageSize={pageSize}
            onPageChange={handlePageChange}
            maxButtons={3}
            size="sm"
          />
        </div>
      </div>

      <div className="hidden md:block rounded-[12px] bg-white overflow-hidden">
        <Table className="table-fixed w-full tbl--persona">
          <TableHeader className="bg-[var(--tbl-head-bg,#F7F7F8)]">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className={
                      (header.column.columnDef.meta as
                        | { headerClassName?: string }
                        | undefined)?.headerClassName
                    }
                  >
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
            {pageRows.length ? (
              pageRows.map((row) => (
                <TableRow key={row.id} className="tbl-row tbl-row--zebra">
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className={
                        (cell.column.columnDef.meta as
                          | { cellClassName?: string }
                          | undefined)?.cellClassName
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
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  Nenhum artefato encontrado.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        <div className="flex items-center justify-end px-4 py-4 bg-[var(--tbl-head-bg,#F7F7F8)]">
          <Pagination
            currentPage={clampedPage}
            totalItems={totalItems}
            pageSize={pageSize}
            onPageChange={handlePageChange}
            maxButtons={5}
          />
        </div>
      </div>
    </div>
  );
}
