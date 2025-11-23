import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import { AuthProvider } from "./contexts/AuthContext";
import { MultiStepDialogProvider } from "./contexts/MultiStepDialogContext";
import { ProjectDialogProvider } from "./contexts/ProjectDialogContext";
import { PlatformEvaluationDialogProvider } from "./contexts/PlatformEvaluationDialogContext";
import { FileProvider } from "./contexts/FileContext";
import { ProtectedLayout } from "./layouts/ProtectedLayout";
import { Chat } from "./pages/Chat/Chat";
import { Home } from "./pages/Home/Home";
import { Cadastro } from "./pages/Cadastro/Cadastro";
import { Login } from "./pages/Login/Login";
import { JourneyMap } from "@/pages/JourneyMap/JourneyMap";
import { Persona } from "./pages/Persona/Persona";
import { Projects } from "@/pages/Projects/Projects";
import { Project } from "@/pages/Project/Project";
import { ForgotPassword } from "./pages/ForgotPassword/ForgotPassword";
import { ResetPassword } from "./pages/ResetPassword/ResetPassword";
import { VerifyEmail } from "./pages/VerifyEmail/VerifyEmail";
import { Terms } from "./pages/Terms/Terms";
import { PrivacyPolicy } from "./pages/PrivacyPolicy/PrivacyPolicy";
import { HelpCenter } from "./pages/HelpCenter/HelpCenter";
import { Profile } from "@/pages/Profile/Profile";
import { Artifacts } from "@/pages/Artifacts/Artifacts";

function App() {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <FileProvider>
            <ProjectDialogProvider>
              <MultiStepDialogProvider>
                <PlatformEvaluationDialogProvider>
                  <Routes>
                    <Route index element={<Home />} />
                    <Route path="acessar" element={<Login />} />
                    <Route path="cadastro" element={<Cadastro />} />
                    <Route path="recuperar-senha" element={<ForgotPassword />} />
                    <Route path="redefinir-senha" element={<ResetPassword />} />
                    <Route path="auth/reset-password" element={<ResetPassword />} />
                    <Route path="confirmar-email" element={<VerifyEmail />} />
                    <Route path="auth/verify-email" element={<VerifyEmail />} />
                    <Route path="termos" element={<Terms />} />
                    <Route path="politica-privacidade" element={<PrivacyPolicy />} />

                    <Route element={<ProtectedLayout />}>
                      <Route path="projetos" element={<Projects />} />
                      <Route path="projetos/:projectId" element={<Project />} />
                      <Route path="artefatos" element={<Artifacts />} />
                      <Route path="persona/:personaId" element={<Persona />} />
                      <Route path="persona/chat/:personaId" element={<Chat />} />
                      <Route
                        path="persona/:personaId/journey"
                        element={<JourneyMap />}
                      />
                      <Route path="central-de-ajuda" element={<HelpCenter />} />
                      <Route path="perfil" element={<Profile />} />
                    </Route>
                  </Routes>
                </PlatformEvaluationDialogProvider>
              </MultiStepDialogProvider>
            </ProjectDialogProvider>
          </FileProvider>
        </AuthProvider>
      </QueryClientProvider>
    </BrowserRouter>
  );
}

export default App;
