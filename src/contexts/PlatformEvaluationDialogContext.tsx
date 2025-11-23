import { createContext, useCallback, useContext, useMemo, useState } from "react";

interface PlatformEvaluationDialogContextValue {
  isOpen: boolean;
  openDialog: () => void;
  closeDialog: () => void;
}

const PlatformEvaluationDialogContext = createContext<
  PlatformEvaluationDialogContextValue | undefined
>(undefined);

export function PlatformEvaluationDialogProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const openDialog = useCallback(() => setIsOpen(true), []);
  const closeDialog = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ isOpen, openDialog, closeDialog }),
    [isOpen, openDialog, closeDialog]
  );

  return (
    <PlatformEvaluationDialogContext.Provider value={value}>
      {children}
    </PlatformEvaluationDialogContext.Provider>
  );
}

export function usePlatformEvaluationDialog() {
  const context = useContext(PlatformEvaluationDialogContext);

  if (!context) {
    throw new Error(
      "usePlatformEvaluationDialog must be used within a PlatformEvaluationDialogProvider"
    );
  }

  return context;
}
