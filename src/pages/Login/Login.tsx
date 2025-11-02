import { Layout } from "./Layout";
import { LoginHeroSection } from "./components/LoginHeroSection";

export function Login() {
  return (
    <Layout>
      <div className="mx-auto flex w-full max-w-6xl flex-col bg-transparent">
        <LoginHeroSection />
      </div>
    </Layout>
  );
}
