import {
  useMemo,
  useState,
  type ComponentType,
  type Dispatch,
  type SetStateAction,
  type SVGProps,
} from "react";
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
import { Pagination } from "@/design-system/atoms/pagination";
import IcoArrowCircleRight from "@/design-system/icons/IcoArrowCircleRight";
import IcoUserOctagon from "@/design-system/icons/IcoUserOctagon";
import IcoDocument from "@/design-system/icons/IcoDocument";

type ColMeta = { headerClassName?: string; cellClassName?: string };

type IconCmp = ComponentType<
  SVGProps<SVGSVGElement> & {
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

  if (type === "persona") {
    return (
      <span className="tbl-chip">
        <IcoUserOctagon {...iconProps} />
        Persona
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
      <IcoDocument {...iconProps} />
      Chat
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
        const description =
          artifact.description ?? "Sem descrição disponível";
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
              <IconButton
                Icon={IcoArrowCircleRight}
                title="Abrir artefato"
                onClick={() => onOpen(artifact.path)}
              />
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

  const totalItems = data.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const clampedPage = Math.min(page, totalPages);

  const pageData = useMemo(() => {
    const startIndex = (clampedPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return data.slice(startIndex, endIndex);
  }, [clampedPage, data]);

  const columns = useMemo<ColumnDef<ArtifactRow>[]>(
    () => [
      {
        id: "select",
        header: ({ table }) => {
          const headerState = table.getIsAllRowsSelected()
            ? true
            : table.getIsSomeRowsSelected()
            ? "indeterminate"
            : false;

          return (
            <Checkbox
              className="check"
              checked={headerState}
              onCheckedChange={(value) =>
                table.toggleAllRowsSelected(value === true)
              }
              aria-label="Selecionar artefatos visíveis"
              sizePx={18}
              radiusPx={7}
            />
          );
        },
        cell: ({ row }) => (
          <Checkbox
            className="check"
            checked={row.getIsSelected()}
            onCheckedChange={(value) => row.toggleSelected(value === true)}
            aria-label={`Selecionar ${row.original.name}`}
            sizePx={18}
            radiusPx={7}
          />
        ),
        enableSorting: false,
        meta: {
          headerClassName: "w-[44px]",
          cellClassName: "w-[44px]",
        } as ColMeta,
      },
      {
        header: "Tipo",
        cell: ({ row }) => <TypeChip type={row.original.type} />,
        meta: {
          headerClassName: "hidden xl:table-cell xl:w-[20%]",
          cellClassName: "hidden xl:table-cell xl:w-[20%]",
        } as ColMeta,
      },
      {
        accessorKey: "name",
        header: "Nome do artefato",
        cell: ({ row }) => (
          <div
            className="typo-subtitle-1 break-words clamp-name"
            title={row.original.name}
          >
            {row.original.name}
          </div>
        ),
        meta: {
          headerClassName: "w-[25%]",
          cellClassName: "w-[25%] pr-3",
        } as ColMeta,
      },
      {
        accessorKey: "description",
        header: "Descrição",
        cell: ({ row }) => {
          const description =
            row.original.description ?? "Sem descrição disponível";
          return (
            <p className="typo-label break-words clamp-info" title={description}>
              {description}
            </p>
          );
        },
        meta: {
          headerClassName: "w-[35%]",
          cellClassName: "w-[35%] pr-3",
        } as ColMeta,
      },
      {
        id: "updatedAt",
        header: "Atualizado em",
        cell: ({ row }) => {
          const label = formatDateLabel(row.original.updatedAt);
          return (
            <p className="typo-label opacity-80" title={label ?? "Sem registro"}>
              {label ?? "--"}
            </p>
          );
        },
        meta: {
          headerClassName: "w-[15%]",
          cellClassName: "w-[15%]",
        } as ColMeta,
      },
      {
        id: "actions",
        header: "Ações",
        cell: ({ row }) => (
          <div className="flex items-center gap-2 justify-end">
            <IconButton
              Icon={IcoArrowCircleRight}
              title="Abrir artefato"
              onClick={() => onOpen(row.original.path)}
            />
          </div>
        ),
        meta: {
          headerClassName: "text-right w-[180px]",
          cellClassName: "text-right w-[180px]",
        } as ColMeta,
      },
    ],
    [onOpen]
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

  return (
    <div className="w-full rounded-[12px] bg-[var(--tbl-wrapper-bg,#F3F4F6)] p-2 md:p-3">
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
            onPageChange={(nextPage) => {
              setRowSelection({});
              setPage(nextPage);
            }}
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
                      (header.column.columnDef.meta as ColMeta | undefined)
                        ?.headerClassName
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
        <div className="flex items-center justify-end px-4 py-3 bg-[var(--tbl-head-bg,#F7F7F8)]">
          <Pagination
            currentPage={clampedPage}
            totalItems={totalItems}
            pageSize={pageSize}
            onPageChange={(nextPage) => {
              setRowSelection({});
              setPage(nextPage);
            }}
            maxButtons={5}
            size="md"
          />
        </div>
      </div>
    </div>
  );
}
