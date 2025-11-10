import { useId, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

import { Button } from "@/design-system/atoms/button";
import { Input } from "@/design-system/atoms/input";
import LogoHome from "@/design-system/brand/LogoGenieUXColor";
import { requestPasswordReset } from "@/services/auth";
import { parseApiError } from "@/lib/parse-api-error";

interface ForgotPasswordFormState {
  institutionalEmail: string;
}

export function ForgotPasswordHeroSection() {
  const [formData, setFormData] = useState<ForgotPasswordFormState>({
    institutionalEmail: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formBaseId = useId();
  const emailId = `${formBaseId}-email`;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const trimmedEmail = formData.institutionalEmail.trim();

    if (!trimmedEmail) {
      toast.error("Informe o e-mail institucional para continuar.");
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await requestPasswordReset({
        institutionalEmail: trimmedEmail,
      });

      const message =
        response?.message?.trim() ??
        "Se o e-mail estiver cadastrado, enviaremos instruções em instantes.";

      const description =
        response?.emailDispatched === false
          ? "Não conseguimos enviar o e-mail automaticamente. Procure o suporte para concluir a recuperação."
          : undefined;

      toast.success(message, description ? { description } : undefined);
      setFormData({ institutionalEmail: "" });
    } catch (error) {
      console.error("Failed to request password reset.", error);

      const { title, description } = parseApiError(error, {
        fallbackMessage:
          "Não foi possível enviar as instruções agora. Tente novamente em instantes.",
        unexpectedMessage: "Erro inesperado ao solicitar recuperação de senha.",
      });

      toast.error(title, description ? { description } : undefined);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-[540px]">
        <form
          className="flex w-full flex-col gap-6 rounded-[12px] border border-[#D8DCE1] bg-white p-6"
          onSubmit={handleSubmit}
        >
          <div className="flex flex-col items-center gap-3 text-center">
            <LogoHome className="h-12 w-auto" />
            <div>
              <h1 className="text-2xl font-semibold text-[#1F2733]">
                Recuperar senha
              </h1>
              <p className="text-sm text-[#4F5B69]">
                Informe o e-mail institucional cadastrado e enviaremos um link de
                redefinição.
              </p>
            </div>
          </div>

          <div>
            <label
              htmlFor={emailId}
              className="mb-[10px] block text-sm font-medium text-[#323333]"
            >
              E-mail institucional
            </label>
            <Input
              id={emailId}
              type="email"
              placeholder="voce@instituicao.edu"
              value={formData.institutionalEmail}
              onChange={(event) =>
                setFormData({ institutionalEmail: event.target.value })
              }
              required
              className="h-12 w-full rounded-[18px] border border-[#D8DCE1] bg-[#F8F8F8] px-4 text-[15px] text-[#1F2733]"
            />
          </div>

          <Button
            unstyled
            type="submit"
            className="btn btn--round btn--md btn--degrade"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
          >
            {isSubmitting ? "Enviando..." : "Enviar instruções"}
          </Button>

          <div className="text-center text-sm text-[#4F5B69]">
            <span>Já lembrou a senha?</span>{" "}
            <Link
              to="/acessar"
              className="font-medium text-[#00B6C3] hover:underline"
            >
              Voltar para o login
            </Link>
          </div>
        </form>
      </div>
    </section>
  );
}
