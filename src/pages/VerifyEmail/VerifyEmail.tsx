import { Layout } from "@/pages/Login/Layout";
import { VerifyEmailHeroSection } from "./components/VerifyEmailHeroSection";

export function VerifyEmail() {
  return (
    <Layout>
      <div className="mx-auto flex w-full max-w-6xl flex-col bg-transparent">
        <VerifyEmailHeroSection />
      </div>
    </Layout>
  );
}
