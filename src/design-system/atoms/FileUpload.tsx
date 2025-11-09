import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Button } from "@/design-system/atoms/button";
import IcoCloudPlus from "@/design-system/icons/IcoCloudPlus";
import IcoDocument from "@/design-system/icons/IcoDocument";
import IcoClose from "@/design-system/icons/IcoClose";
import { CheckCircle2, Loader2 } from "lucide-react";

interface FileUploadProps {
  files: {
    key: string;
    name: string;
    status?: "pending" | "uploading" | "completed";
  }[];
  onAddFiles: (files: File[]) => void;
  onRemoveFile: (fileKey: string) => void;
}

export function FileUpload({ files, onAddFiles, onRemoveFile }: FileUploadProps) {
  const handleDrop = useCallback(
    async (accepted: File[]) => {
      if (!accepted.length) return;
      onAddFiles(accepted);

      // Upload automático (substitua pela URL real da API)
      for (const file of accepted) {
        const formData = new FormData();
        formData.append("file", file);

        try {
          const res = await fetch("https://teu-backend/upload", {
            method: "POST",
            body: formData,
          });

          if (!res.ok) throw new Error("Falha no upload");
          console.log(`Upload de ${file.name} concluído`);
        } catch (error) {
          console.error(`Erro ao enviar ${file.name}`, error);
        }
      }
    },
    [onAddFiles]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    multiple: true,
    onDrop: handleDrop,
    accept: {
      "application/pdf": [".pdf"],
      "image/png": [".png"],
      "image/jpeg": [".jpg", ".jpeg"],
      "video/mp4": [".mp4"],
    },
  });

  return (
    <div className="flex flex-col gap-[8px]">
      {/* Área cinza pontilhada */}
      <div
        {...getRootProps({
          className:
            "relative flex flex-col items-center justify-center gap-[8px] rounded-[12px] border border-dashed border-[#D9D9D9] bg-[#FAFAFA] p-[22px] text-center transition hover:border-[var(--tiffany-blue)] hover:bg-white",
        })}
      >
        <input {...getInputProps()} />

        {/* Ícone e textos principais */}
        <div className="flex flex-col items-center gap-[10px]">
          <IcoCloudPlus className="h-[40px] w-[40px] text-[#999]" />

          <div className="flex flex-col items-center gap-[6px] text-center">
            <p
              className="text-center font-[Poppins] text-[14px] font-[400] leading-[140%]"
              style={{ color: "var(--Grey-Variation-Dark-gray, #666)" }}
            >
              {isDragActive
                ? "Solte os arquivos aqui"
                : "Escolha um arquivo ou arraste e solte aqui."}
            </p>

            <p
              className="text-center font-[Poppins] text-[10px] font-[400] leading-[150%] tracking-[0.04px]"
              style={{ color: "var(--Grey-Variation-Normal-gray, #999)" }}
            >
              Formatos JPEG, PNG, PDF e MP4, até 50 MB
            </p>
          </div>

          {/* Botão + Adicionar arquivo */}
          <Button
            unstyled
            type="button"
            className="mt-[4px] flex items-center justify-center gap-[6px] rounded-[8px] border border-[#D9D9D9] bg-white px-4 py-[6px] hover:border-[var(--tiffany-blue)] transition"
          >
            <span className="text-[18px] leading-none text-[#999]">+</span>
            <span className="text-[#999] font-[Poppins] text-[14px] font-[400] leading-[140%] tracking-[0.035px]">
              Adicionar arquivo
            </span>
          </Button>
        </div>

        {/* Lista de arquivos */}
        {files.length > 0 && (
          <div className="mt-[16px] flex w-full flex-col gap-[6px]">
            {files.map((file) => (
              <div
                key={file.key}
                className="flex w-full items-center justify-between rounded-[8px] border border-[#E5E5E5] bg-white px-[12px] py-[6px]"
              >
                <div className="flex items-center gap-[8px]">
                  <IcoDocument className="h-[14px] w-[14px] text-[#999]" />
                  <span className="font-[Poppins] text-[10px] font-[400] text-[#999] leading-normal">
                    {file.name}
                  </span>
                </div>

                <div className="flex items-center gap-[8px]">
                  {file.status === "uploading" && (
                    <>
                      <Loader2 className="h-[14px] w-[14px] animate-spin text-[#999]" />
                      <span className="font-[Poppins] text-[10px] font-[400] text-[#999]">
                        Enviando...
                      </span>
                    </>
                  )}
                  {file.status === "completed" && (
                    <>
                      <CheckCircle2 className="h-[14px] w-[14px] text-[#20B369]" />
                      <span className="font-[Poppins] text-[10px] font-[400] text-[#999]">
                        Concluído
                      </span>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveFile(file.key);
                    }}
                    className="flex items-center justify-center text-[#999] hover:text-[#FF4D4F] transition"
                    aria-label="Remover arquivo"
                  >
                    <IcoClose className="h-[12px] w-[12px]" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
