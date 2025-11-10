import IcoFigma from "@/design-system/icons/IcoFigma";
import IcoGlobe from "@/design-system/icons/IcoGlobe";
import { Controller, useFormContext } from "react-hook-form";
import { Input } from "@/design-system/atoms/input";
import { Checkbox } from "@/design-system/atoms/checkbox";
import { FileUpload } from "@/design-system/atoms/FileUpload";
import type { CreateProjectFormData } from "../CreateProjectSchema";

interface ProjectContextFileEntry {
  key: string;
  file: File | null;
  meta: CreateProjectFormData["context"]["external_files"][number];
  state: "uploaded" | "uploading" | "error";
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
  const { control } = useFormContext<CreateProjectFormData>();

  return (
    <div className="flex flex-col gap-[22px]">
      {/* Área de upload */}
      <FileUpload
        files={files.map((f) => ({
          key: f.key,
          name: f.meta.file_name || f.file?.name || "Arquivo",
          status:
            f.state === "error"
              ? "error"
              : f.state === "uploaded" || f.meta.status === "uploaded"
              ? "uploaded"
              : "uploading",
        }))}
        onAddFiles={onAddFiles}
        onRemoveFile={onRemoveFile}
      />

      {/* Campo Prototype link */}
      <Controller
        control={control}
        name="context.prototype_link"
        render={({ field }) => (
          <div className="flex flex-col gap-2">
            <label
              htmlFor="prototype-link"
              className="flex items-center gap-[10px] font-[Poppins] text-[14px] font-medium text-[#000]"
            >
              <IcoFigma className="h-[18px] w-[18px]" />
              Prototype link
            </label>
            <Input
              id="prototype-link"
              placeholder="https://"
              value={field.value ?? ""}
              onChange={field.onChange}
            />
            <p className="flex items-center gap-[6px] text-[13px] text-[#999]">
              Set your prototype permissions to 
              <IcoGlobe className="relative top-[0.5px] h-[10px] w-[10px]" />
              <span className="ml-[2px] text-[#999]">Anyone and can view</span>
            </p>
          </div>
        )}
      />

      {/* Checkbox final - alinhado conforme o design */}
      <Controller
        control={control}
        name="context.allow_external_sources"
        render={({ field }) => (
          <label className="flex items-center gap-[8px] mt-2 cursor-pointer select-none">
            <Checkbox
              checked={field.value}
              onCheckedChange={(checked) => field.onChange(Boolean(checked))}
            />
            <span className="typo-subtitle-2 text-[var(--dark-charcoal)">
              Permitir que a IA considere os arquivos externos para gerar artefatos mais personalizados
            </span>
          </label>
        )}
      />
    </div>
  );
}
