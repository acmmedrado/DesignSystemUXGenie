import { Layout } from "@/pages/Login/Layout";
import { ResetPasswordHeroSection } from "./components/ResetPasswordHeroSection";

export function ResetPassword() {
  return (
    <Layout>
      <div className="mx-auto flex w-full max-w-6xl flex-col bg-transparent">
        <ResetPasswordHeroSection />
      </div>
    </Layout>
  );
}
