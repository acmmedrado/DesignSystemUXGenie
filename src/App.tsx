import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MultiStepDialogProvider } from "./contexts/MultiStepDialogContext";
import { Persona } from "./pages/Persona/Persona";
import { Home } from "./pages/Home/Home";
import { Chat } from "./pages/Chat/Chat";
import { CreatePersonaDialog } from "./design-system/components/create-persona/CreatePersonaDialog";
import { FileProvider } from "./contexts/FileContext";
import { BrowserRouter, Route, Routes } from "react-router";
import { JourneyMap } from "@/pages/JourneyMap/JourneyMap";
import { Projects } from "@/pages/Projects/Projects";
import { Cadastro } from "@/pages/Cadastro/Cadastro";

function App() {
  const queryClient = new QueryClient();

  return (
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <FileProvider>
          <MultiStepDialogProvider>
            <Routes>
              <Route index element={<Home />} />
              <Route path="cadastro" element={<Cadastro />} />
              <Route path="projetos" element={<Projects />} />
              <Route path="persona/:personaId" element={<Persona />} />
              <Route path="persona/chat/:personaId" element={<Chat />} />
              <Route
                path="persona/:personaId/journey"
                element={<JourneyMap />}
              />
            </Routes>

            <CreatePersonaDialog />
          </MultiStepDialogProvider>
        </FileProvider>
      </QueryClientProvider>
    </BrowserRouter>
  );
}

export default App;
