import { Layout } from "@/pages/Login/Layout";
import { ForgotPasswordHeroSection } from "./components/ForgotPasswordHeroSection";

export function ForgotPassword() {
  return (
    <Layout>
      <div className="mx-auto flex w-full max-w-6xl flex-col bg-transparent">
        <ForgotPasswordHeroSection />
      </div>
    </Layout>
  );
}
