import { FormEvent, useId, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Check, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/design-system/atoms/button";
import { Input } from "@/design-system/atoms/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/design-system/atoms/select";
import { Checkbox } from "@/design-system/atoms/checkbox";
import { registerUser } from "@/services/auth";
import { clearAuthToken } from "@/services/auth-storage";
import { setHttpClientAuthToken } from "@/services/httpClient";
import { parseApiError } from "@/lib/parse-api-error";

const REGISTRATION_HIGHLIGHTS = [
  "Receber convites para testes experimentais do GenieUX",
  "Acompanhar resultados da pesquisa aplicada em primeira mão",
  "Explorar como a IA interpreta dados de UX em tempo real",
  "Cocriar experiências junto à comunidade GenieUX",
];

// ✅ Valores compatíveis com o backend
const AREA_OPTIONS = ["Design", "Engenharia", "Psicologia", "Outros"];

const EXPERIENCE_OPTIONS = [
  "Estudante",
  "Júnior",
  "Pleno",
  "Sênior",
];

// ✅ Valores compatíveis com o backend
const INTEREST_OPTIONS = [
  "Explorar o modelo",
  "Aplicar em pesquisa",
  "Testar funcionalidades",
];

interface RegistrationFormState {
  fullName: string;
  institutionalEmail: string;
  area: string;
  experienceLevel: string;
  mainInterest: string;
  password: string;
  acceptedTerms: boolean;
}

export function RegistrationHeroSection() {
  return (
    <section className="flex w-full flex-col items-center justify-center gap-12 bg-transparent px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-center lg:gap-16 lg:py-10">
      <div className="flex w-full max-w-[500px] justify-center lg:justify-end">
        <RegistrationIntro />
      </div>

      <div className="flex w-full max-w-[500px] justify-center lg:justify-start">
        <RegistrationForm />
      </div>
    </section>
  );
}

function RegistrationIntro() {
  return (
    <div className="grid gap-20 text-center lg:text-left xl:gap-24">
      <div className="flex flex-col gap-12">
        <div className="relative inline-block" style={{ height: "120px" }}>
          <p
            className="absolute left-1/2 top-0 -translate-x-1/2 -rotate-[4deg] text-center font-['Caveat',cursive] text-[64px] font-bold leading-[52px] text-[#EAEAEA] select-none sm:text-[82px] sm:leading-[62px] lg:left-0 lg:translate-x-0"
            style={{
              transformOrigin: "top left",
              zIndex: 1,
            }}
          >
            Cadastre-se
          </p>
          <p
            style={{
              position: "absolute",
              bottom: "0",
              zIndex: 2,
              fontWeight: 700,
              lineHeight: "1",
              textTransform: "uppercase",
            }}
            className="absolute left-1/2 -translate-x-1/2 translate-y-[10px] text-[2.4rem] sm:left-0 sm:translate-x-0 sm:text-[2.8rem]"
          >
            <span style={{ color: "#00B6C3" }}>Comece a </span>
            <span
              style={{
                background:
                  "linear-gradient(90deg, #9124FF 4.27%, #FF6682 63.34%, #F2E461 113.12%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              explorar
            </span>{" "}
            <span style={{ color: "#00B6C3" }}>agora!</span>
          </p>
        </div>

        <p className="typo-body-1 text-[17px] text-[var(--outer-space)]">
          Explore como a IA pode compreender e simular o comportamento humano no design de experiências.
        </p>

        <div className="flex flex-col gap-4">
          <p className="text-[18px] font-medium">Você poderá:</p>
          <ul className="space-y-3 text-left">
            {REGISTRATION_HIGHLIGHTS.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-3 text-[15px] leading-relaxed tracking-[0.01em] text-[#323333]"
              >
                <span className="mt-[2px] inline-flex rounded-full border border-[#D8DCE1] bg-[#F9F9F9] p-1 text-[#23596A]">
                  <Check className="size-4" strokeWidth={2.5} />
                </span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function RegistrationForm() {
  const formBaseId = useId();
  const nameId = `${formBaseId}-name`;
  const emailId = `${formBaseId}-email`;
  const areaId = `${formBaseId}-area`;
  const experienceId = `${formBaseId}-experience`;
  const interestId = `${formBaseId}-interest`;
  const passwordId = `${formBaseId}-password`;
  const termsId = `${formBaseId}-terms`;

  const navigate = useNavigate();

  const [formData, setFormData] = useState<RegistrationFormState>({
    fullName: "",
    institutionalEmail: "",
    area: "",
    experienceLevel: "",
    mainInterest: "",
    password: "",
    acceptedTerms: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const togglePasswordVisibility = () => {
    setIsPasswordVisible((previous) => !previous);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const trimmedName = formData.fullName.trim();
    const trimmedEmail = formData.institutionalEmail.trim();
    const trimmedArea = formData.area.trim();
    const trimmedExperience = formData.experienceLevel.trim();
    const trimmedInterest = formData.mainInterest.trim();
    const trimmedPassword = formData.password.trim();

    if (
      !trimmedName ||
      !trimmedEmail ||
      !trimmedArea ||
      !trimmedExperience ||
      !trimmedInterest ||
      !trimmedPassword
    ) {
      toast.error("Preencha todos os campos obrigatórios para continuar.");
      return;
    }

    if (!formData.acceptedTerms) {
      toast.error("É necessário aceitar os termos de uso para continuar.");
      return;
    }

    try {
      setIsSubmitting(true);
      setHttpClientAuthToken(null);
      const response = await registerUser({
        fullName: trimmedName,
        institutionalEmail: trimmedEmail,
        area: trimmedArea,
        experienceLevel: trimmedExperience,
        mainInterest: trimmedInterest,
        password: trimmedPassword,
        acceptedTerms: formData.acceptedTerms,
      });

      clearAuthToken();
      setHttpClientAuthToken(null);

      toast.success(
        response?.message ??
          "Conta criada com sucesso! Faça o login para começar."
      );
      navigate("/acessar");
    } catch (error) {
      const { title, description } = parseApiError(error, {
        fallbackMessage: "Não foi possível concluir seu cadastro. Tente novamente.",
        unexpectedMessage: "Erro inesperado ao realizar o cadastro.",
      });

      toast.error(title, description ? { description } : undefined);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      className="flex w-full max-w-[480px] flex-col gap-6 rounded-[12px] border border-[#D8DCE1] bg-white p-6"
      onSubmit={handleSubmit}
    >
      {/* Nome completo */}
      <div>
        <label
          htmlFor={nameId}
          className="block mb-[10px] text-sm font-medium text-[#323333]"
        >
          Nome completo
        </label>
        <Input
          id={nameId}
          placeholder="Nome completo"
          value={formData.fullName}
          onChange={(event) =>
            setFormData((prev) => ({
              ...prev,
              fullName: event.target.value,
            }))
          }
          required
        />
      </div>

      {/* E-mail institucional */}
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
          onChange={(event) =>
            setFormData((prev) => ({
              ...prev,
              institutionalEmail: event.target.value,
            }))
          }
          required
        />
      </div>

      {/* Área de atuação */}
      <div>
        <label
          htmlFor={areaId}
          className="block mb-[10px] text-sm font-medium text-[#323333]"
        >
          Área de atuação
        </label>
        <Select
          name="area"
          value={formData.area || undefined}
          onValueChange={(value) =>
            setFormData((prev) => ({
              ...prev,
              area: value,
            }))
          }
        >
          <SelectTrigger id={areaId} className="w-full">
            <SelectValue placeholder="Selecione a área" />
          </SelectTrigger>
          <SelectContent>
            {AREA_OPTIONS.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Nível de experiência */}
      <div>
        <label
          htmlFor={experienceId}
          className="block mb-[10px] text-sm font-medium text-[#323333]"
        >
          Nível de experiência em UX
        </label>
        <Select
          name="experience"
          value={formData.experienceLevel || undefined}
          onValueChange={(value) =>
            setFormData((prev) => ({
              ...prev,
              experienceLevel: value,
            }))
          }
        >
          <SelectTrigger id={experienceId} className="w-full">
            <SelectValue placeholder="Selecione seu nível" />
          </SelectTrigger>
          <SelectContent>
            {EXPERIENCE_OPTIONS.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Interesse principal */}
      <div>
        <label
          htmlFor={interestId}
          className="block mb-[10px] text-sm font-medium text-[#323333]"
        >
          Interesse principal no GenieUX
        </label>
        <Select
          name="interest"
          value={formData.mainInterest || undefined}
          onValueChange={(value) =>
            setFormData((prev) => ({
              ...prev,
              mainInterest: value,
            }))
          }
        >
          <SelectTrigger id={interestId} className="w-full">
            <SelectValue placeholder="Selecione seu interesse" />
          </SelectTrigger>
          <SelectContent>
            {INTEREST_OPTIONS.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Senha */}
      <div>
        <label
          htmlFor={passwordId}
          className="block mb-[10px] text-sm font-medium text-[#323333]"
        >
          Senha de acesso
        </label>
        <div className="relative">
          <Input
            id={passwordId}
            type={isPasswordVisible ? "text" : "password"}
            placeholder="Crie uma senha segura"
            value={formData.password}
            onChange={(event) =>
              setFormData((prev) => ({
                ...prev,
                password: event.target.value,
              }))
            }
            required
            className="w-full pr-12"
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

      {/* Termos e Política */}
      <label
        htmlFor={termsId}
        className="flex items-start gap-3 text-sm leading-relaxed text-[#323333]"
      >
        <Checkbox
          id={termsId}
          checked={formData.acceptedTerms}
          onCheckedChange={(checked) =>
            setFormData((prev) => ({
              ...prev,
              acceptedTerms: checked === true,
            }))
          }
          required
        />
        <span>
          Li e aceito os{" "}
          <Link
            className="text-[#00B6C3] underline underline-offset-2"
            to="/termos"
          >
            Termos de uso
          </Link>{" "}
          e{" "}
          <Link
            className="text-[#00B6C3] underline underline-offset-2"
            to="/politica-privacidade"
          >
            Política de Privacidade
          </Link>
        </span>
      </label>

      {/* Botão */}
      <div className="flex justify-center mt-4 md:flex-shrink-0">
        <Button
          unstyled
          type="submit"
          aria-label="Criar minha conta"
          className="btn btn--round btn--md btn--degrade confirm-exit-btn"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
        >
          {isSubmitting ? "Enviando..." : "Criar minha conta"}
        </Button>
      </div>
    </form>
  );
}
