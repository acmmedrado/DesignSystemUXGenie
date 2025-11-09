import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { type ProjectRecord } from "@/services/projects";

type ProjectDialogMode = "create" | "edit";

interface ProjectDialogContextValue {
  isOpen: boolean;
  currentStepIndex: number;
  mode: ProjectDialogMode;
  editingProject: ProjectRecord | null;
  openDialog: (options?: { project?: ProjectRecord }) => void;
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
  const [mode, setMode] = useState<ProjectDialogMode>("create");
  const [editingProject, setEditingProject] = useState<ProjectRecord | null>(
    null
  );

  const openDialog = useCallback(
    (options?: { project?: ProjectRecord }) => {
      setCurrentStepIndex(0);
      if (options?.project) {
        setMode("edit");
        setEditingProject(options.project);
      } else {
        setMode("create");
        setEditingProject(null);
      }
      setIsOpen(true);
    },
    []
  );

  const closeDialog = useCallback(() => {
    setIsOpen(false);
    setCurrentStepIndex(0);
    setMode("create");
    setEditingProject(null);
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
      mode,
      editingProject,
      openDialog,
      closeDialog,
      handleNextStep,
      handlePrevStep,
      goToStep,
    }),
    [
      isOpen,
      currentStepIndex,
      mode,
      editingProject,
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
