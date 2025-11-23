import { Navigate, Outlet, useLocation } from "react-router-dom";

import { useAuth } from "@/contexts/AuthContext";
import { CreatePersonaDialog } from "@/design-system/components/create-persona/CreatePersonaDialog";
import { CreateProjectDialog } from "@/design-system/components/create-project/CreateProjectDialog";
import { PlatformEvaluationDialog } from "@/design-system/components/platform-evaluation/PlatformEvaluationDialog";

export function ProtectedLayout() {
  const { user, isAuthenticating } = useAuth();
  const location = useLocation();

  if (isAuthenticating) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--ghost-white)] px-6 text-center text-[var(--independence)]">
        <div className="flex flex-col items-center gap-3">
          <span className="typo-h6">Carregando sua conta…</span>
          <p className="max-w-md text-sm text-[var(--manatee)]">
            Estamos confirmando suas credenciais. Isso deve levar apenas alguns segundos.
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/acessar" replace state={{ from: location }} />;
  }

  return (
    <>
      <Outlet />

      <CreatePersonaDialog />
      <CreateProjectDialog />
      <PlatformEvaluationDialog />
    </>
  );
}
