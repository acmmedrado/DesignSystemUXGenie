import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface ProjectDialogContextValue {
  isOpen: boolean;
  currentStepIndex: number;
  openDialog: () => void;
  closeDialog: () => void;
  handleNextStep: () => void;
  handlePrevStep: () => void;
  goToStep: (step: number) => void;
}

const ProjectDialogContext = createContext<ProjectDialogContextValue | undefined>(
  undefined
);

export function ProjectDialogProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const openDialog = useCallback(() => {
    setCurrentStepIndex(0);
    setIsOpen(true);
  }, []);

  const closeDialog = useCallback(() => {
    setIsOpen(false);
    setCurrentStepIndex(0);
  }, []);

  const handleNextStep = useCallback(() => {
    setCurrentStepIndex((prev) => prev + 1);
  }, []);

  const handlePrevStep = useCallback(() => {
    setCurrentStepIndex((prev) => (prev > 0 ? prev - 1 : 0));
  }, []);

  const goToStep = useCallback((step: number) => {
    setCurrentStepIndex(step);
  }, []);

  const value = useMemo(
    () => ({
      isOpen,
      currentStepIndex,
      openDialog,
      closeDialog,
      handleNextStep,
      handlePrevStep,
      goToStep,
    }),
    [
      isOpen,
      currentStepIndex,
      openDialog,
      closeDialog,
      handleNextStep,
      handlePrevStep,
      goToStep,
    ]
  );

  return (
    <ProjectDialogContext.Provider value={value}>
      {children}
    </ProjectDialogContext.Provider>
  );
}

export function useProjectDialog() {
  const context = useContext(ProjectDialogContext);
  if (!context) {
    throw new Error("useProjectDialog must be used within a ProjectDialogProvider");
  }
  return context;
}
