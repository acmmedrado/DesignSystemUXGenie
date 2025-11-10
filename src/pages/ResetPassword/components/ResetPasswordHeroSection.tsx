import { useId, useMemo, useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";

import { Button } from "@/design-system/atoms/button";
import { Input } from "@/design-system/atoms/input";
import LogoHome from "@/design-system/brand/LogoGenieUXColor";
import { resetPassword } from "@/services/auth";
import { parseApiError } from "@/lib/parse-api-error";

interface ResetPasswordFormState {
  newPassword: string;
  confirmPassword: string;
}

const PASSWORD_RULES =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[\s\S]{8,}$/;

export function ResetPasswordHeroSection() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const token = useMemo(
    () => searchParams.get("token")?.trim() ?? "",
    [searchParams]
  );

  const hasToken = token.length > 0;

  const [formData, setFormData] = useState<ResetPasswordFormState>({
    newPassword: "",
    confirmPassword: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formBaseId = useId();
  const passwordId = `${formBaseId}-password`;
  const confirmPasswordId = `${formBaseId}-confirm-password`;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!hasToken) {
      toast.error(
        "O link de redefinição é inválido ou expirou. Solicite um novo e-mail."
      );
      return;
    }

    if (isSubmitting) {
      return;
    }

    const trimmedPassword = formData.newPassword.trim();
    const trimmedConfirm = formData.confirmPassword.trim();

    if (trimmedPassword !== trimmedConfirm) {
      toast.error("As senhas informadas não coincidem.");
      return;
    }

    if (!PASSWORD_RULES.test(trimmedPassword)) {
      toast.error(
        "A nova senha deve ter pelo menos 8 caracteres, com letras maiúsculas, minúsculas e números."
      );
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await resetPassword({
        token,
        newPassword: trimmedPassword,
      });

      const message =
        response?.message?.trim() ?? "Senha redefinida com sucesso.";

      toast.success(message);
      setFormData({ newPassword: "", confirmPassword: "" });

      setTimeout(() => {
        navigate("/acessar");
      }, 1500);
    } catch (error) {
      console.error("Failed to reset password.", error);

      const { title, description } = parseApiError(error, {
        fallbackMessage:
          "Não foi possível redefinir sua senha agora. Tente novamente.",
        unexpectedMessage: "Erro inesperado ao tentar redefinir sua senha.",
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
                Redefinir senha
              </h1>
              <p className="text-sm text-[#4F5B69]">
                {hasToken
                  ? "Crie uma nova senha forte para acessar sua conta novamente."
                  : "O link de redefinição é inválido ou expirou. Solicite um novo e-mail para continuar."}
              </p>
            </div>
          </div>

          <div>
            <label
              htmlFor={passwordId}
              className="mb-[10px] block text-sm font-medium text-[#323333]"
            >
              Nova senha
            </label>
            <Input
              id={passwordId}
              type="password"
              placeholder="Crie uma nova senha"
              value={formData.newPassword}
              onChange={(event) =>
                setFormData((prev) => ({
                  ...prev,
                  newPassword: event.target.value,
                }))
              }
              required
              disabled={!hasToken || isSubmitting}
              className="h-12 w-full rounded-[18px] border border-[#D8DCE1] bg-[#F8F8F8] px-4 text-[15px] text-[#1F2733]"
            />
          </div>

          <div>
            <label
              htmlFor={confirmPasswordId}
              className="mb-[10px] block text-sm font-medium text-[#323333]"
            >
              Confirmar nova senha
            </label>
            <Input
              id={confirmPasswordId}
              type="password"
              placeholder="Repita a nova senha"
              value={formData.confirmPassword}
              onChange={(event) =>
                setFormData((prev) => ({
                  ...prev,
                  confirmPassword: event.target.value,
                }))
              }
              required
              disabled={!hasToken || isSubmitting}
              className="h-12 w-full rounded-[18px] border border-[#D8DCE1] bg-[#F8F8F8] px-4 text-[15px] text-[#1F2733]"
            />
          </div>

          <Button
            unstyled
            type="submit"
            className="btn btn--round btn--md btn--degrade"
            disabled={!hasToken || isSubmitting}
            aria-busy={isSubmitting}
          >
            {isSubmitting ? "Salvando..." : "Alterar senha"}
          </Button>

          <div className="text-center text-sm text-[#4F5B69]">
            <Link
              to="/recuperar-senha"
              className="font-medium text-[#00B6C3] hover:underline"
            >
              Solicitar novo link de recuperação
            </Link>
          </div>

          <div className="text-center text-sm text-[#4F5B69]">
            <span>Lembrou a senha?</span>{" "}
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
