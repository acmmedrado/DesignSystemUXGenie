import { useId, useState, type FormEvent } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { Button } from "@/design-system/atoms/button";
import { Input } from "@/design-system/atoms/input";
import { Checkbox } from "@/design-system/atoms/checkbox";
import LogoHome from "@/design-system/brand/LogoGenieUXColor";
import { loginUser, type LoginResponse } from "@/services/auth";
import { useAuth } from "@/contexts/AuthContext";
import {
  clearAuthToken,
  getStoredToken,
  isTokenPersistedInLocalStorage,
  storeAuthToken,
} from "@/services/auth-storage";
import { setHttpClientAuthToken } from "@/services/httpClient";
import { parseApiError } from "@/lib/parse-api-error";

interface LoginFormState {
  institutionalEmail: string;
  password: string;
  remember: boolean;
}

export function LoginHeroSection() {
  const [formData, setFormData] = useState<LoginFormState>(() => ({
    institutionalEmail: "",
    password: "",
    remember: isTokenPersistedInLocalStorage(),
  }));
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();
  const { refreshUser } = useAuth();

  const formBaseId = useId();
  const emailId = `${formBaseId}-email`;
  const passwordId = `${formBaseId}-password`;
  const rememberId = `${formBaseId}-remember`;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const trimmedEmail = formData.institutionalEmail.trim();
    const trimmedPassword = formData.password.trim();

    if (!trimmedEmail || !trimmedPassword) {
      toast.error("Informe e-mail e senha para continuar.");
      return;
    }

    try {
      setIsSubmitting(true);
      const response = (await loginUser({
        institutionalEmail: trimmedEmail,
        password: trimmedPassword,
      })) as LoginResponse;

      const token = response?.accessToken ?? response?.token;

      if (!token) {
        toast.error("A resposta do servidor não retornou um token de acesso.");
        clearAuthToken();
        setHttpClientAuthToken(null);
        return;
      }

      storeAuthToken(token, formData.remember);
      setHttpClientAuthToken(token);

      try {
        await refreshUser();
      } catch (error) {
        console.error("Failed to load user profile after login.", error);
      }

      toast.success(response?.message ?? "Login realizado com sucesso!");
      navigate("/projetos");
    } catch (error) {
      clearAuthToken();
      setHttpClientAuthToken(null);
      const { title, description } = parseApiError(error, {
        fallbackMessage:
          "Não foi possível entrar. Verifique seus dados e tente novamente.",
        unexpectedMessage: "Erro inesperado ao tentar acessar sua conta.",
      });

      toast.error(title, description ? { description } : undefined);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="flex items-center justify-center px-4 py-10 sm:px-6">
      <div className="w-full max-w-[520px] sm:max-w-[580px]">
        <LoginForm
          formData={formData}
          setFormData={setFormData}
          handleSubmit={handleSubmit}
          emailId={emailId}
          passwordId={passwordId}
          rememberId={rememberId}
          isSubmitting={isSubmitting}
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
  isSubmitting,
}: {
  formData: LoginFormState;
  setFormData: React.Dispatch<React.SetStateAction<LoginFormState>>;
  handleSubmit: (event: FormEvent<HTMLFormElement>) => void;
  emailId: string;
  passwordId: string;
  rememberId: string;
  isSubmitting: boolean;
}) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const togglePasswordVisibility = () => {
    setIsPasswordVisible((previous) => !previous);
  };

  return (
    <form
      className="flex w-full flex-col gap-6 rounded-[12px] border border-[#E2E6EB] bg-white p-6 shadow-[0_24px_64px_rgba(31,39,51,0.06)] sm:p-8"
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
          className="absolute inset-x-0 top-0 -rotate-[4deg] font-['Caveat',cursive] text-[52px] font-bold leading-[52px] text-[#EAEAEA] select-none sm:text-[62px] sm:leading-[62px]"
          style={{
            transformOrigin: "top center",
            zIndex: 1,
          }}
        >
          Faça seu login
        </p>

        <p
          className="absolute inset-x-0 bottom-0 translate-y-[10px] text-[2.2rem] sm:text-[2.8rem]"
          style={{
            zIndex: 2,
            fontWeight: 700,
            lineHeight: "1",
            textTransform: "uppercase",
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
          value={formData.institutionalEmail}
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              institutionalEmail: e.target.value,
            }))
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
        <div className="relative">
          <Input
            id={passwordId}
            type={isPasswordVisible ? "text" : "password"}
            placeholder="Digite sua senha"
            value={formData.password}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, password: e.target.value }))
            }
            className="h-12 w-full rounded-[18px] border border-[#D8DCE1] bg-[#F8F8F8] pr-12 pl-4 text-[15px] text-[#1F2733]"
            required
          />
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="absolute inset-y-0 right-4 flex items-center text-[#4F5B69]"
            aria-label={
              isPasswordVisible
                ? "Ocultar senha digitada"
                : "Mostrar senha digitada"
            }
          >
            {isPasswordVisible ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
      </div>

      {/* Checkbox + Recuperar senha */}
      <div className="flex flex-col gap-3 text-sm text-[#323333] sm:flex-row sm:items-center sm:justify-between">
        <label htmlFor={rememberId} className="flex items-center gap-3">
          <Checkbox
            id={rememberId}
            checked={formData.remember}
            onCheckedChange={(checked) => {
              const remember = Boolean(checked);
              setFormData((prev) => ({
                ...prev,
                remember,
              }));

              const existingToken = getStoredToken();
              if (existingToken?.value) {
                storeAuthToken(existingToken.value, remember);
              }
            }}
          />
          <span>Lembrar senha</span>
        </label>

        <Link
          to="/recuperar-senha"
          className="text-sm font-medium text-[#00B6C3] hover:underline"
        >
          Recuperar senha
        </Link>
      </div>

      {/* Botão */}
      <div className="flex justify-center mt-4 md:flex-shrink-0">
        <Button
          unstyled
          type="submit"
          aria-label="Acessar o GenieUX"
          className="btn btn--round btn--md btn--degrade confirm-exit-btn"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
        >
          {isSubmitting ? "Entrando..." : "Acessar"}
        </Button>
      </div>
    </form>
  );
}
