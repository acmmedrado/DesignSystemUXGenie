import { useId, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/design-system/atoms/button";
import { Input } from "@/design-system/atoms/input";
import { Checkbox } from "@/design-system/atoms/checkbox";
import LogoHome from "@/design-system/brand/LogoGenieUXColor";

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
    <section className="flex  items-center justify-center px-4 py-10 ">
      <div className="w-full max-w-[580px]">
        <LoginForm
          formData={formData}
          setFormData={setFormData}
          handleSubmit={handleSubmit}
          emailId={emailId}
          passwordId={passwordId}
          rememberId={rememberId}
        />
      </div>
    </section>
  );
}

function LoginForm({
  formData,
  setFormData,
  handleSubmit,
  emailId,
  passwordId,
  rememberId,
}: {
  formData: { email: string; password: string; remember: boolean };
  setFormData: React.Dispatch<
    React.SetStateAction<{ email: string; password: string; remember: boolean }>
  >;
  handleSubmit: (event: FormEvent<HTMLFormElement>) => void;
  emailId: string;
  passwordId: string;
  rememberId: string;
}) {
  return (
    <form
      className="flex flex-col gap-6 rounded-[12px] border border-[#E2E6EB] bg-white p-8 shadow-[0_24px_64px_rgba(31,39,51,0.06)]"
      onSubmit={handleSubmit}
    >
      <div className="flex justify-center ">
        <LogoHome />
      </div>

      <div
        className="relative w-full text-center mb-[22px]"
        style={{ height: "80px" }}
      >
        <p
          className="absolute inset-x-0 top-0 -rotate-[4deg] font-['Caveat',cursive] text-[62px] font-bold leading-[62px] text-[#EAEAEA] select-none"
          style={{
            transformOrigin: "top center",
            zIndex: 1,
          }}
        >
          Faça seu login
        </p>

        <p
          className="absolute inset-x-0 bottom-0"
          style={{
            zIndex: 2,
            fontWeight: 700,
            fontSize: "2.8rem",
            lineHeight: "1",
            textTransform: "uppercase",
            transform: "translateY(10px)",
          }}
        >
          <span style={{ color: "#00B6C3" }}>Sua IA</span>{" "}
          <span
            style={{
              background:
                "linear-gradient(90deg, #9124FF 4.27%, #FF6682 63.34%, #F2E461 113.12%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            te espera!
          </span>
        </p>
      </div>

      {/* Campo de e-mail */}
      <div>
        <label
          htmlFor={emailId}
          className="block mb-[10px] text-sm font-medium text-[#323333]"
        >
          E-mail institucional
        </label>
        <Input
          id={emailId}
          type="email"
          placeholder="voce@instituicao.edu"
          value={formData.email}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, email: e.target.value }))
          }
          className="h-12 w-full rounded-[18px] border border-[#D8DCE1] bg-[#F8F8F8] px-4 text-[15px] text-[#1F2733]"
          required
        />
      </div>

      {/* Campo de senha */}
      <div>
        <label
          htmlFor={passwordId}
          className="block mb-[10px] text-sm font-medium text-[#323333]"
        >
          Senha
        </label>
        <Input
          id={passwordId}
          type="password"
          placeholder="Digite sua senha"
          value={formData.password}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, password: e.target.value }))
          }
          className="h-12 w-full rounded-[18px] border border-[#D8DCE1] bg-[#F8F8F8] px-4 text-[15px] text-[#1F2733]"
          required
        />
      </div>

      {/* Checkbox + Recuperar senha */}
      <div className="flex flex-col gap-3 text-sm text-[#323333] sm:flex-row sm:items-center sm:justify-between">
        <label htmlFor={rememberId} className="flex items-center gap-3">
          <Checkbox
            id={rememberId}
            checked={formData.remember}
            onCheckedChange={(checked) =>
              setFormData((prev) => ({
                ...prev,
                remember: Boolean(checked),
              }))
            }
          />
          <span>Lembrar senha</span>
        </label>

        <Link
          to="#"
          className="text-sm font-medium text-[#00B6C3] hover:underline"
        >
          Recuperar senha
        </Link>
      </div>

      {/* Botão */}
      <div className="flex justify-center mt-4 md:flex-shrink-0">
        <Button
          unstyled
          type="button"
          aria-label="Salvar rascunho e sair"
          className="btn btn--round btn--md btn--degrade confirm-exit-btn"
        >
          Acessar
        </Button>
      </div>
    </form>
  );
}
