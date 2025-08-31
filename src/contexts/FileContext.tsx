import {
  createContext,
  useState,
  useContext,
  useCallback,
  type ReactNode,
} from "react";

interface FileContextType {
  files: File[];
  addFiles: (newFiles: File[]) => void;
  removeFile: (fileName: string) => void;
  clearFiles: () => void;
}

const FileContext = createContext<FileContextType | undefined>(undefined);

export function FileProvider({ children }: { children: ReactNode }) {
  const [files, setFiles] = useState<File[]>([]);

  const addFiles = useCallback(
    (newFiles: File[]) => {
      const fileMap = new Map<string, File>();
      [...files, ...newFiles].forEach((file) => fileMap.set(file.name, file));
      setFiles(Array.from(fileMap.values()));
    },
    [files]
  );

  const removeFile = useCallback((fileName: string) => {
    setFiles((prevFiles) => prevFiles.filter((file) => file.name !== fileName));
  }, []);

  const clearFiles = useCallback(() => {
    setFiles([]);
  }, []);

  const value = { files, addFiles, removeFile, clearFiles };

  return <FileContext.Provider value={value}>{children}</FileContext.Provider>;
}

export function useFilesContext() {
  const context = useContext(FileContext);
  if (context === undefined) {
    throw new Error("useFilesContext deve ser usado dentro de um FileProvider");
  }
  return context;
}
