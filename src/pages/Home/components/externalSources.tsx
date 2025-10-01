import { Document, FolderAdd } from "iconsax-reactjs";
import { useDropzone } from "react-dropzone";
import { Button } from "@/design-system/atoms/button";
import { useFilesContext } from "@/contexts/FileContext";

export function ExternalSources() {
  const { files, addFiles } = useFilesContext();

  const { getRootProps, getInputProps } = useDropzone({
    noDrag: true,
    onDrop: (acceptedFiles) => {
      addFiles(acceptedFiles);
    },
    accept: {
      "image/png": [".png"],
      "image/jpeg": [".jpeg", ".jpg"],
      "application/pdf": [".pdf"],
      "text/plain": [".txt"],
    },
  });

  return (
    <div className="bg-white flex flex-col rounded-[8px] p-3 gap-2">
      <div className="flex flex-row items-center justify-between w-full mb-2">
        <p className="typo-h6 text-[var(--dark-charcoal)]">Fontes externas</p>

        <Button {...getRootProps({ className: "dropzone" })}>
          <input {...getInputProps()} />
          <FolderAdd
            color="var(--charleston-green)"
            variant="TwoTone"
            className="size-6"
          />
        </Button>
      </div>

      {files.map((file) => (
        <div
          className="p-3 rounded-[8px] bg-[var(--ghost-white)] flex flex-row items-center gap-3 w-full"
          key={file.name + file.size}
        >
          <Document color="var(--charleston-green)" className="size-8" />
          <div className="flex flex-col">
            <p className="typo-subtitle-1 text-[var(--dark-charcoal)]">
              {file.name}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
