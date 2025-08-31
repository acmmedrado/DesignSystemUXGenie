import { useState } from "react";
import { useDropzone } from "react-dropzone";

export function useFiles() {
  const [files, setFiles] = useState<File[]>([]);
  const { getRootProps, getInputProps } = useDropzone({
    noDrag: true,
    onDrop: (acceptedFiles) => {
      setFiles((prevState) => [...prevState, ...acceptedFiles]);
    },
    accept: {
      "image/png": [".png"],
      "image/jpeg": [".jpeg", ".jpg"],
      "application/pdf": [".pdf"],
      "text/plain": [".txt"],
    },
  });

  return {
    files,
    getRootProps,
    getInputProps,
  };
}
