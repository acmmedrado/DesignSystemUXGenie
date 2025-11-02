import { Layout } from "./Layout";
import { LoginHeroSection } from "./components/LoginHeroSection";
import { Link } from "react-router-dom";

export function Login() {
  return (
    <Layout>
      <div className="mx-auto flex w-full max-w-6xl flex-col bg-transparent">
        <LoginHeroSection />
      </div>

       {/* Footer */}
      <footer className="space-y-2 text-center text-sm text-[#4F5B69] mt-2">
        <p className="text-[13px] text-[#A0A9B8]">
          Não tem uma conta?
        </p>
        <p>
          <Link
            to="/cadastro"
            className="font-semibold text-[#00B6C3] hover:underline"
          >
            Cadastre-se gratuitamente
          </Link>
        </p>
      </footer>
    </Layout>
  );
}
