import { useCallback } from "react";
import { Controller, useFormContext } from "react-hook-form";
import type { CreateProjectFormData } from "../CreateProjectSchema";
import { Input } from "@/design-system/atoms/input";
import { Checkbox } from "@/design-system/atoms/checkbox";
import { Button } from "@/design-system/atoms/button";
import { useDropzone } from "react-dropzone";

interface ProjectContextFileEntry {
  key: string;
  file: File;
  meta: CreateProjectFormData["context"]["external_files"][number];
}

interface ProjectContextStepProps {
  files: ProjectContextFileEntry[];
  onAddFiles: (files: File[]) => void;
  onRemoveFile: (fileKey: string) => void;
}

export function ProjectContextStep({
  files,
  onAddFiles,
  onRemoveFile,
}: ProjectContextStepProps) {
  const {
    control,
    formState: { errors },
  } = useFormContext<CreateProjectFormData>();

  const handleDrop = useCallback(
    (accepted: File[]) => {
      if (accepted.length) {
        onAddFiles(accepted);
      }
    },
    [onAddFiles]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    noClick: false,
    multiple: true,
    onDrop: handleDrop,
    accept: {
      "application/pdf": [".pdf"],
      "text/plain": [".txt"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [
        ".docx",
      ],
      "image/png": [".png"],
      "image/jpeg": [".jpg", ".jpeg"],
    },
  });

  return (
    <div className="flex flex-col gap-4">
      <Controller
        control={control}
        name="context.prototype_link"
        render={({ field }) => {
          const err = errors.context?.prototype_link?.message as string | undefined;
          const id = "project-prototype";
          const hintId = `${id}-hint`;

          return (
            <div className="flex flex-col gap-2">
              <span className="typo-subtitle-2 text-[var(--dark-charcoal)]">
                Vincule um protótipo ou artefato interativo (opcional)
              </span>
              <Input
                id={id}
                placeholder="https://"
                value={field.value ?? ""}
                onChange={field.onChange}
                onBlur={field.onBlur}
                aria-invalid={Boolean(err)}
                aria-describedby={err ? hintId : undefined}
              />
              {err && (
                <p id={hintId} className="field-error" role="alert">
                  {err}
                </p>
              )}
            </div>
          );
        }}
      />

      <div className="flex flex-col gap-2">
        <span className="typo-subtitle-2 text-[var(--dark-charcoal)]">
          Adicione documentos e referências
        </span>
        <div
          {...getRootProps({
            className:
              "rounded-[12px] border border-dashed border-[var(--lavender-gray)] bg-[var(--ghost-white)] p-4 text-center transition hover:border-[var(--tiffany-blue)] hover:bg-white",
          })}
        >
          <input {...getInputProps()} />
          <p className="typo-body-2 text-[var(--dark-charcoal)] text-opacity-80">
            {isDragActive
              ? "Solte os arquivos para adicionar"
              : "Selecione ou arraste arquivos relevantes (PDF, imagens, textos)"}
          </p>
        </div>

        {files.length > 0 && (
          <ul className="flex flex-col gap-2">
            {files.map((entry) => {
              const uploadedAt = new Date(entry.meta.uploaded_at);
              const formattedDate = Number.isNaN(uploadedAt.getTime())
                ? "Data não disponível"
                : uploadedAt.toLocaleString("pt-BR", {
                    day: "2-digit",
                    month: "2-digit",
                    hour: "2-digit",
                    minute: "2-digit",
                  });
              return (
                <li
                  key={entry.key}
                  className="flex flex-col gap-1 rounded-[10px] bg-white px-3 py-3 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="typo-body-2 text-[var(--dark-charcoal)]">
                      {entry.file.name}
                    </span>
                    <Button
                      unstyled
                      type="button"
                      className="btn btn--round btn--sm btn--white btn--hover-teal-border"
                      onClick={() => onRemoveFile(entry.key)}
                    >
                      Remover
                    </Button>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[var(--dark-charcoal)] text-opacity-70">
                    <span className="font-medium uppercase tracking-wide">
                      {entry.meta.status === "pending" ? "Pendente" : entry.meta.status}
                    </span>
                    <span aria-hidden>•</span>
                    <span>Enviado por {entry.meta.uploaded_by}</span>
                    <span aria-hidden>•</span>
                    <span>{formattedDate}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <Controller
          control={control}
          name="context.allow_external_sources"
          render={({ field }) => (
            <label className="flex cursor-pointer items-start gap-3 rounded-[10px] border border-[var(--ghost-white)] bg-[var(--ghost-white)] p-3">
              <Checkbox
                checked={field.value}
                onCheckedChange={(checked) => field.onChange(Boolean(checked))}
              />
              <span className="flex flex-col gap-1">
                <span className="typo-subtitle-2 text-[var(--dark-charcoal)]">
                  Permitir anexos colaborativos
                </span>
                <span className="typo-body-2 text-[var(--dark-charcoal)] text-opacity-80">
                  Habilita que outras pessoas adicionem documentos de apoio diretamente no projeto.
                </span>
                </span>
              </label>
            )}
        />
      </div>
    </div>
  );
}
