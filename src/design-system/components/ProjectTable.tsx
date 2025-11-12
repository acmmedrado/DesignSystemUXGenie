import React, { useMemo } from "react";
import {
  type ColumnDef,
  type RowSelectionState,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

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
import IcoArrowRight from "@/design-system/icons/IcoArrowCircleRight";
import IcoTrash from "@/design-system/icons/IcoTrash";
import IcoSetting from "@/design-system/icons/IcoSetting";

import PeopleGroup from "@/assets/people-group.svg";
import { ConfirmDeleteDialog } from "@/design-system/components/modals/ConfirmDeleteDialog";
import { useProjectDialog } from "@/contexts/ProjectDialogContext";
import {
  deleteProject,
  type ProjectRecord,
} from "@/services/projects";
import { parseApiError } from "@/lib/parse-api-error";
import { getProjectCategoryStyle } from "@/lib/tagStyles";

type ColMeta = { headerClassName?: string; cellClassName?: string };

type ProjectRow = {
  id: string;
  name: string;
  description?: string;
  categoryType?: string | null;
  categoryLabel?: string;
  updatedAt?: Date | string | null;
  createdAt?: Date | string | null;
  personasCount?: number | null;
  record: ProjectRecord;
};

type Props = {
  data: ProjectRow[];
  query?: string;
  onCreateProject: () => void;
};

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

function formatDateLabel(value?: Date | string | null): string | null {
  if (!value) return null;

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

function getProjectPersonaCount(project: ProjectRow): number | null {
  const count =
    project.personasCount ??
    project.record.personasCount ??
    project.record.stats?.personas;

  if (typeof count === "number" && Number.isFinite(count)) {
    return count;
  }

  return null;
}

function EmptyState({ onCreateProject }: { onCreateProject: () => void }) {
  return (
    <div className="h-full min-h-0 flex flex-col items-center justify-center gap-9 p-10 text-center">
      <img className="relative left-4" src={PeopleGroup} alt="" />
      <div className="max-w-[560px] mx-auto">
        <p className="typo-body-1 text-[var(--ink-900,#1c1c1c)]">
          Comece dando vida ao seu primeiro projeto
        </p>
        <p className="typo-label text-[var(--ink-900,#1c1c1c)] opacity-80">
          Centralize suas descobertas, personas e jornadas em um só lugar para acelerar a colaboração do time.
        </p>
      </div>
      <Button className="btn btn--degrade btn--round" onClick={onCreateProject}>
        Criar projeto
      </Button>
    </div>
  );
}

function MobileList({
  rows,
  rowSelection,
  setRowSelection,
  onOpenProject,
  onEditProject,
  onDeleteProject,
}: {
  rows: ProjectRow[];
  rowSelection: RowSelectionState;
  setRowSelection: React.Dispatch<React.SetStateAction<RowSelectionState>>;
  onOpenProject: (id: string) => void;
  onEditProject: (project: ProjectRecord) => void;
  onDeleteProject: (project: { id: string; name: string }) => void;
}) {
  return (
    <div className="flex flex-col gap-3 tbl--persona is-mobile">
      {rows.map((project) => {
        const checked = !!rowSelection[project.id];
        const description = project.description ?? "Adicione uma descrição ao projeto";
        const updatedAt = formatDateLabel(project.updatedAt);
        const createdAt = formatDateLabel(project.createdAt);
        const personasCount = getProjectPersonaCount(project);
        const categoryStyle = getProjectCategoryStyle(
          project.categoryType ?? project.categoryLabel
        );
        const {
          Icon: CategoryIcon,
          label: categoryLabel,
          background: categoryBackground,
          color: categoryColor,
        } = categoryStyle;

        return (
          <div key={project.id} className="rounded-[8px] bg-white p-3">
            <div className="flex items-center gap-2">
              <label htmlFor={`mrow-${project.id}`} className="flex items-center gap-2 cursor-pointer">
                <Checkbox
                  id={`mrow-${project.id}`}
                  className="check"
                  checked={checked}
                  onCheckedChange={(v) =>
                    setRowSelection((prev) => {
                      const next = { ...prev };
                      if (v === true) next[project.id] = true;
                      else delete next[project.id];
                      return next;
                    })
                  }
                  aria-label={`Selecionar ${project.name}`}
                  sizePx={18}
                  radiusPx={7}
                />
                <span className="tbl-chip shrink-0" style={{ background: categoryBackground, color: categoryColor }}>
                  <CategoryIcon className="!size-[18px] mr-2" />
                  {categoryLabel}
                </span>
                <div className="typo-subtitle-1 ml-2 break-words clamp-name" title={project.name}>
                  {project.name}
                </div>
              </label>
            </div>

            <div className="mt-3">
              <div className="typo-overline opacity-70">Descrição do projeto</div>
              <div className="typo-label break-words clamp-info" title={description}>
                {description}
              </div>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <div className="typo-overline opacity-70">Data de criação</div>
                <div className="typo-label" title={createdAt ?? "Sem registro"}>
                  {createdAt ?? "--"}
                </div>
              </div>

              <div>
                <div className="typo-overline opacity-70">Última atualização</div>
                <div className="typo-label" title={updatedAt ?? "Sem registro"}>
                  {updatedAt ?? "--"}
                </div>
              </div>

              <div>
                <div className="typo-overline opacity-70">Personas criadas</div>
                <div className="typo-label" title={
                  personasCount !== null && personasCount !== undefined
                    ? String(personasCount)
                    : "Nenhuma persona cadastrada"
                }>
                  {personasCount ?? 0}
                </div>
              </div>
            </div>

            <div className="mt-3 flex justify-end gap-2">
              <IconButton
                Icon={IcoTrash}
                title="Excluir projeto"
                onClick={() =>
                  onDeleteProject({ id: project.id, name: project.name })
                }
              />
              <IconButton
                Icon={IcoSetting}
                title="Editar projeto"
                onClick={() => onEditProject(project.record)}
              />
              <IconButton
                Icon={IcoArrowRight}
                title="Abrir"
                onClick={() => onOpenProject(project.id)}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function normalizeQuery(value?: string): string {
  if (!value) {
    return "";
  }

  return value
    .toLocaleLowerCase("pt-BR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function ProjectTable({ data, query = "", onCreateProject }: Props) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { openDialog } = useProjectDialog();
  const [deleteTarget, setDeleteTarget] = React.useState<{
    id: string;
    name: string;
  } | null>(null);

  const { mutateAsync: removeProject, isPending: isDeleting } = useMutation({
    mutationFn: async (projectId: string) => {
      await deleteProject(projectId);
      return projectId;
    },
    onSuccess: (projectId) => {
      toast.success("Projeto excluído com sucesso.");
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      queryClient.invalidateQueries({ queryKey: ["project", projectId] });
      queryClient.invalidateQueries({ queryKey: ["project-personas", projectId] });
    },
    onError: (error) => {
      console.error("Failed to delete project.", error);
      const { title, description } = parseApiError(error, {
        fallbackMessage: "Erro ao excluir projeto.",
        unexpectedMessage: "Erro ao excluir projeto. Tente novamente.",
      });

      toast.error(title, description ? { description } : undefined);
    },
    onSettled: () => {
      setDeleteTarget(null);
    },
  });

  const handleOpenProject = React.useCallback(
    (id: string) => {
      navigate(`/projetos/${id}`);
    },
    [navigate]
  );

  const handleEditProject = React.useCallback(
    (project: ProjectRecord) => {
      openDialog({ project });
    },
    [openDialog]
  );

  const handlePromptDelete = React.useCallback(
    (project: { id: string; name: string }) => {
      setDeleteTarget(project);
    },
    [setDeleteTarget]
  );

  const handleConfirmDelete = React.useCallback(async () => {
    if (!deleteTarget) {
      return;
    }

    await removeProject(deleteTarget.id);
  }, [deleteTarget, removeProject]);

  const q = normalizeQuery(query);

  const filteredData = useMemo(() => {
    if (!q) {
      return data;
    }

    return data.filter((project) => {
      const hay = normalizeQuery(
        `${project.categoryLabel ?? ""} ${project.name ?? ""} ${project.description ?? ""}`
      );
      return hay.includes(q);
    });
  }, [data, q]);

  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});
  const [page, setPage] = React.useState(1);
  const pageSize = 10;

  const totalItems = filteredData.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  React.useEffect(() => {
    setPage(1);
    setRowSelection({});
  }, [q]);

  React.useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  const pageData = useMemo(
    () => filteredData.slice((page - 1) * pageSize, page * pageSize),
    [filteredData, page, pageSize]
  );

  const columns = useMemo<ColumnDef<ProjectRow>[]>(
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
        header: "Categoria",
        cell: ({ row }) => {
          const { Icon, label, background, color } = getProjectCategoryStyle(
            row.original.categoryType ?? row.original.categoryLabel
          );

          return (
            <span className="tbl-chip" style={{ background, color }}>
              <Icon className="!size-[18px] mr-2" />
              {label}
            </span>
          );
        },
        meta: {
          headerClassName: "hidden xl:table-cell xl:w-[20%]",
          cellClassName: "hidden xl:table-cell xl:w-[20%]",
        } as ColMeta,
      },
      {
        accessorKey: "name",
        header: "Nome do projeto",
        cell: ({ row }) => (
          <div className="typo-subtitle-1 break-words clamp-name" title={row.original.name}>
            {row.original.name}
          </div>
        ),
        meta: {
          headerClassName: "w-[20%]",
          cellClassName: "w-[20%] pr-3",
        } as ColMeta,
      },
      {
        accessorKey: "description",
        header: "Descrição do projeto",
        cell: ({ row }) => {
          const description = row.original.description ?? "Adicione uma descrição ao projeto";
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
        id: "personasCount",
        header: "Personas",
        cell: ({ row }) => {
          const count = getProjectPersonaCount(row.original);
          return (
            <p
              className="typo-label opacity-80"
              title={
                count !== null ? `${count} persona${count === 1 ? "" : "s"}` : "Nenhuma persona cadastrada"
              }
            >
              {count ?? 0}
            </p>
          );
        },
        meta: {
          headerClassName: "w-[8%] text-right",
          cellClassName: "w-[8%] text-right",
        } as ColMeta,
      },
      {
        id: "createdAt",
        header: "Data de criação",
        cell: ({ row }) => {
          const createdAt = formatDateLabel(row.original.createdAt);
          return (
            <p className="typo-label opacity-80" title={createdAt ?? "Sem registro"}>
              {createdAt ?? "--"}
            </p>
          );
        },
        meta: {
          headerClassName: "w-[12%]",
          cellClassName: "w-[12%]",
        } as ColMeta,
      },
      {
        id: "updatedAt",
        header: "Última atualização",
        cell: ({ row }) => {
          const updatedAt = formatDateLabel(row.original.updatedAt ?? row.original.createdAt);
          return (
            <p className="typo-label opacity-80" title={updatedAt ?? "Sem registro"}>
              {updatedAt ?? "--"}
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
        cell: ({ row }) => {
          const project = row.original;
          return (
            <div className="flex items-center gap-2 justify-end">
              <IconButton
                Icon={IcoTrash}
                title="Excluir projeto"
                onClick={() =>
                  handlePromptDelete({ id: project.id, name: project.name })
                }
              />
              <IconButton
                Icon={IcoSetting}
                title="Editar projeto"
                onClick={() => handleEditProject(project.record)}
              />
              <IconButton
                Icon={IcoArrowRight}
                title="Abrir projeto"
                onClick={() => handleOpenProject(project.id)}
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
    [handleEditProject, handleOpenProject, handlePromptDelete]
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
    return <EmptyState onCreateProject={onCreateProject} />;
  }

  return (
    <div className="w-full">
      <div className="md:hidden rounded-[12px] bg-white overflow-hidden">
        <div className="p-3">
          <MobileList
            rows={pageData}
            rowSelection={rowSelection}
            setRowSelection={setRowSelection}
            onOpenProject={handleOpenProject}
            onEditProject={handleEditProject}
            onDeleteProject={handlePromptDelete}
          />
        </div>
        <div className="flex items-center justify-end px-3 py-3 bg-[var(--tbl-head-bg,#F7F7F8)]">
          <Pagination
            currentPage={page}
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
            {table.getHeaderGroups().map((hg) => (
              <TableRow key={hg.id}>
                {hg.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className={(header.column.columnDef.meta as ColMeta | undefined)?.headerClassName}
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
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id} className="tbl-row tbl-row--zebra">
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className={(cell.column.columnDef.meta as ColMeta | undefined)?.cellClassName}
                    >
                      <div className="whitespace-normal break-words">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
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
            currentPage={page}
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

      <ConfirmDeleteDialog
        open={!!deleteTarget}
        onOpenChange={(open) => {
          if (!open) {
            setDeleteTarget(null);
          }
        }}
        onConfirm={() => {
          void handleConfirmDelete();
        }}
        onCancel={() => setDeleteTarget(null)}
        title={
          deleteTarget
            ? `Excluir “${deleteTarget.name}” definitivamente?`
            : ""
        }
        description="Esta ação não pode ser desfeita. Tem certeza de que deseja excluir?"
        confirmLabel={isDeleting ? "Excluindo…" : "Excluir"}
        cancelLabel="Cancelar"
        disabled={isDeleting}
      />
    </div>
  );
}

export type { ProjectRow };
