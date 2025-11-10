import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

interface DialogContextType {
  isOpen: boolean;
  currentStepIndex: number;
  projectId: string | null;
  openDialog: (options?: { projectId?: string | null }) => void;
  closeDialog: () => void;
  handleNextStep: () => void;
  handlePrevStep: () => void;
}

const MultiStepDialogContext = createContext<DialogContextType | undefined>(
  undefined
);

export function MultiStepDialogProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [projectId, setProjectId] = useState<string | null>(null);

  const openDialog = useCallback((options?: { projectId?: string | null }) => {
    setCurrentStepIndex(0);
    const providedProjectId = options?.projectId ?? null;
    const normalizedProjectId =
      typeof providedProjectId === "string"
        ? providedProjectId.trim() || null
        : null;
    setProjectId(normalizedProjectId);
    setIsOpen(true);
  }, []);

  const closeDialog = useCallback(() => {
    setIsOpen(false);
    setCurrentStepIndex(0);
    setProjectId(null);
  }, []);

  const handleNextStep = useCallback(
    () => setCurrentStepIndex((prev) => prev + 1),
    []
  );
  const handlePrevStep = useCallback(
    () => setCurrentStepIndex((prev) => Math.max(0, prev - 1)),
    []
  );

  const value = useMemo(
    () => ({
      isOpen,
      currentStepIndex,
      projectId,
      openDialog,
      closeDialog,
      handleNextStep,
      handlePrevStep,
    }),
    [
      isOpen,
      currentStepIndex,
      projectId,
      openDialog,
      closeDialog,
      handleNextStep,
      handlePrevStep,
    ]
  );

  return (
    <MultiStepDialogContext.Provider value={value}>
      {children}
    </MultiStepDialogContext.Provider>
  );
}

export function useMultiStepDialog() {
  const context = useContext(MultiStepDialogContext);
  if (!context) {
    throw new Error(
      "useMultiStepDialog must be used within a MultiStepDialogProvider"
    );
  }
  return context;
}
