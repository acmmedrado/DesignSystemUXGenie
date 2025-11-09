import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router";

import { MultiStepDialogProvider } from "./contexts/MultiStepDialogContext";
import { ProjectDialogProvider } from "./contexts/ProjectDialogContext";
import { FileProvider } from "./contexts/FileContext";
import { CreatePersonaDialog } from "./design-system/components/create-persona/CreatePersonaDialog";
import { CreateProjectDialog } from "./design-system/components/create-project/CreateProjectDialog";
import { Chat } from "./pages/Chat/Chat";
import { Home } from "./pages/Home/Home";
import { Cadastro } from "./pages/Cadastro/Cadastro";
import { Login } from "./pages/Login/Login";
import { JourneyMap } from "@/pages/JourneyMap/JourneyMap";
import { Persona } from "./pages/Persona/Persona";
import { Projects } from "@/pages/Projects/Projects";
import { Project } from "@/pages/Project/Project";

function App() {
  const queryClient = new QueryClient();

  return (
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <FileProvider>
          <ProjectDialogProvider>
            <MultiStepDialogProvider>
              <Routes>
                <Route index element={<Home />} />
                <Route path="acessar" element={<Login />} />
                <Route path="cadastro" element={<Cadastro />} />
                <Route path="projetos" element={<Projects />} />
                <Route path="projetos/:projectId" element={<Project />} />
                <Route path="persona/:personaId" element={<Persona />} />
                <Route path="persona/chat/:personaId" element={<Chat />} />
                <Route
                  path="persona/:personaId/journey"
                  element={<JourneyMap />}
                />
              </Routes>

              <CreatePersonaDialog />
              <CreateProjectDialog />
            </MultiStepDialogProvider>
          </ProjectDialogProvider>
        </FileProvider>
      </QueryClientProvider>
    </BrowserRouter>
  );
}

export default App;
