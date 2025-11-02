import { type FormEvent, useId, useState } from "react";
import { Link } from "react-router-dom";

import { Button } from "@/design-system/atoms/button";
import { Checkbox } from "@/design-system/atoms/checkbox";
import { Input } from "@/design-system/atoms/input";

interface LoginFormState {
  email: string;
  password: string;
  remember: boolean;
}

export function LoginHeroSection() {
  const [formData, setFormData] = useState<LoginFormState>({
    email: "",
    password: "",
    remember: false,
  });

  const formBaseId = useId();
  const emailId = `${formBaseId}-email`;
  const passwordId = `${formBaseId}-password`;
  const rememberId = `${formBaseId}-remember`;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <section className="relative flex min-h-[calc(100vh-200px)] items-center justify-center px-4 py-10 sm:px-6">
      <div className="relative w-full max-w-[640px]">
        <div
          aria-hidden
          className="absolute -left-16 -top-16 hidden size-[160px] rounded-full bg-[radial-gradient(circle_at_center,_rgba(145,36,255,0.18)_0%,_transparent_70%)] sm:block"
        />
        <div
          aria-hidden
          className="absolute -right-20 -bottom-24 hidden size-[200px] rounded-full bg-[radial-gradient(circle_at_center,_rgba(0,182,195,0.16)_0%,_transparent_74%)] sm:block"
        />

        <div className="relative flex flex-col gap-8 rounded-[32px] border border-[#E2E6EB] bg-white/95 p-8 shadow-[0_32px_80px_rgba(31,39,51,0.08)] backdrop-blur-sm sm:p-10">
          <header className="space-y-4 text-center">
            <p className="font-['Caveat',cursive] text-[48px] font-bold leading-none text-[#EAEAEA] sm:text-[56px]">
              Faça seu login!
            </p>

            <div className="space-y-3">
              <h1
                className="text-[30px] font-extrabold uppercase leading-tight tracking-[0.12em] text-transparent sm:text-[34px]"
                style={{
                  background:
                    "linear-gradient(90deg, #9124FF 4.27%, #FF6682 63.34%, #F2E461 113.12%)",
                  WebkitBackgroundClip: "text",
                }}
              >
                Sua IA te espera!
              </h1>

              <p className="text-[15px] leading-relaxed text-[#4F5B69] sm:text-[16px]">
                Entre com seu e-mail institucional para continuar explorando o GenieUX.
              </p>
            </div>
          </header>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-2 text-left">
              <label htmlFor={emailId} className="text-sm font-medium text-[#323333]">
                E-mail institucional
              </label>
              <Input
                id={emailId}
                type="email"
                placeholder="E-mail institucional"
                value={formData.email}
                onChange={(event) => setFormData((prev) => ({ ...prev, email: event.target.value }))}
                autoComplete="email"
                required
                className="h-12 rounded-[18px] border border-[#D8DCE1] bg-white px-4 text-[15px] text-[#1F2733] shadow-[0_10px_28px_rgba(31,39,51,0.06)]"
              />
            </div>

            <div className="space-y-2 text-left">
              <label htmlFor={passwordId} className="text-sm font-medium text-[#323333]">
                Senha
              </label>
              <Input
                id={passwordId}
                type="password"
                placeholder="Senha"
                value={formData.password}
                onChange={(event) => setFormData((prev) => ({ ...prev, password: event.target.value }))}
                autoComplete="current-password"
                required
                className="h-12 rounded-[18px] border border-[#D8DCE1] bg-white px-4 text-[15px] text-[#1F2733] shadow-[0_10px_28px_rgba(31,39,51,0.06)]"
              />
            </div>

            <div className="flex flex-col gap-3 text-sm text-[#323333] sm:flex-row sm:items-center sm:justify-between">
              <label htmlFor={rememberId} className="flex items-center gap-3">
                <Checkbox
                  id={rememberId}
                  checked={formData.remember}
                  onCheckedChange={(checked) =>
                    setFormData((prev) => ({ ...prev, remember: Boolean(checked) }))
                  }
                />
                <span>Lembrar senha</span>
              </label>

              <Link
                to="#"
                className="text-sm font-medium text-[#00B6C3] transition-colors hover:text-[#00808A]"
              >
                Recuperar senha
              </Link>
            </div>

            <Button
              type="submit"
              variant="degrade"
              size="lg"
              className="h-[52px] w-full rounded-full text-[15px] font-semibold uppercase tracking-[0.12em]"
            >
              Acessar
            </Button>

            <div className="flex items-center gap-4">
              <span className="h-px flex-1 bg-[#E2E6EB]" aria-hidden />
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#A0A9B8]">Ou</span>
              <span className="h-px flex-1 bg-[#E2E6EB]" aria-hidden />
            </div>

            <Button
              type="button"
              variant="outline"
              size="lg"
              className="h-[52px] w-full rounded-full border-[#D8DCE1] bg-white text-[15px] font-medium text-[#323333] shadow-[0_8px_24px_rgba(31,39,51,0.05)] hover:border-[#9124FF]"
              icon={<GoogleIcon className="h-5 w-5" />}
            >
              Continue com Google
            </Button>
          </form>

          <footer className="space-y-2 text-center text-sm text-[#4F5B69]">
            <p className="text-[13px] uppercase tracking-[0.28em] text-[#A0A9B8]">
              Não tem uma conta?
            </p>
            <p>
              <Link to="/cadastro" className="font-semibold text-[#9124FF] underline-offset-4 hover:underline">
                Cadastre-se gratuitamente
              </Link>
            </p>
          </footer>
        </div>
      </div>
    </section>
  );
}

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M19.6 10.23c0-.68-.06-1.36-.17-2.02H10v3.82h5.38a4.59 4.59 0 0 1-1.99 3.01v2.5h3.22c1.89-1.74 2.99-4.3 2.99-7.31Z"
        fill="#4285F4"
      />
      <path
        d="M10 20c2.7 0 4.96-.9 6.62-2.43l-3.22-2.5c-.9.6-2.06.96-3.4.96-2.61 0-4.82-1.77-5.6-4.15H1.1v2.6A9.997 9.997 0 0 0 10 20Z"
        fill="#34A853"
      />
      <path
        d="M4.4 11.88a6.004 6.004 0 0 1 0-3.78V5.5H1.1a10 10 0 0 0 0 8.99l3.3-2.61Z"
        fill="#FBBC05"
      />
      <path
        d="M10 3.96c1.47 0 2.79.51 3.83 1.5l2.87-2.87C14.95.9 12.7 0 10 0 6.1 0 2.74 2.23 1.1 5.5l3.3 2.6c.78-2.38 2.99-4.14 5.6-4.14Z"
        fill="#EA4335"
      />
    </svg>
  );
}
