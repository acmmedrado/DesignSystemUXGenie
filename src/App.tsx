import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MultiStepDialogProvider } from "./contexts/MultiStepDialogContext";
import { Persona } from "./pages/Persona/Persona";
import { Home } from "./pages/Home/Home";
import { Chat } from "./pages/Chat/Chat";
import { CreatePersonaMultiStepDialog } from "./design-system/components/CreatePersonaMultiStepDialog";
import { FileProvider } from "./contexts/FileContext";
import { BrowserRouter, Route, Routes } from "react-router";

function App() {
  const queryClient = new QueryClient();

  return (
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <FileProvider>
          <MultiStepDialogProvider>
            <Routes>
              <Route index element={<Home />} />
              <Route path="persona/:personaId" element={<Persona />} />
              <Route path="persona/chat/:personaId" element={<Chat />} />
            </Routes>

            <CreatePersonaMultiStepDialog />
          </MultiStepDialogProvider>
        </FileProvider>
      </QueryClientProvider>
    </BrowserRouter>
  );
}

export default App;
