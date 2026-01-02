import { useEffect, useState, type ReactNode } from "react";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { AuthProvider, useAuth } from "../src/contexts/AuthContext";
import { FileProvider } from "../src/contexts/FileContext";
import { MultiStepDialogProvider } from "../src/contexts/MultiStepDialogContext";
import { PlatformEvaluationDialogProvider } from "../src/contexts/PlatformEvaluationDialogContext";
import { ProjectDialogProvider } from "../src/contexts/ProjectDialogContext";

function MockAuthUser({ children }: { children: ReactNode }) {
  const { setUser } = useAuth();

  useEffect(() => {
    setUser({
      id: "storybook-user",
      name: "Storybook User",
      email: "storybook@example.com",
    });
  }, [setUser]);

  return <>{children}</>;
}

export function StorybookProviders({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: { retry: false },
          mutations: { retry: false },
        },
      })
  );

  return (
    <MemoryRouter>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <MockAuthUser>
            <FileProvider>
              <ProjectDialogProvider>
                <MultiStepDialogProvider>
                  <PlatformEvaluationDialogProvider>
                    {children}
                  </PlatformEvaluationDialogProvider>
                </MultiStepDialogProvider>
              </ProjectDialogProvider>
            </FileProvider>
          </MockAuthUser>
        </AuthProvider>
      </QueryClientProvider>
    </MemoryRouter>
  );
}
