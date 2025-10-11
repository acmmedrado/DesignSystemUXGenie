import { Layout } from "@/pages/JourneyMap/Layout";
import { JourneyGrid } from "@/pages/JourneyMap/components/JourneyGrid/JourneyGrid";
import { Toaster } from "sonner";

export function JourneyMap() {
  return (
    <Layout>
      <JourneyGrid />
      <Toaster richColors position="bottom-right" />
    </Layout>
  );
}
