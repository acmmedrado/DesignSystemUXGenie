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
  openDialog: () => void;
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

  const openDialog = useCallback(() => {
    setCurrentStepIndex(0);
    setIsOpen(true);
  }, []);

  const closeDialog = useCallback(() => setIsOpen(false), []);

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
      openDialog,
      closeDialog,
      handleNextStep,
      handlePrevStep,
    }),
    [
      isOpen,
      currentStepIndex,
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
