import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

import { Button } from "@/design-system/atoms/button";
import LogoHome from "@/design-system/brand/LogoGenieUXColor";
import { verifyEmail } from "@/services/auth";
import { parseApiError } from "@/lib/parse-api-error";

interface VerificationState {
  status: "idle" | "loading" | "success" | "error";
  message: string;
  description?: string;
}

const INITIAL_STATE: VerificationState = {
  status: "idle",
  message: "",
};

export function VerifyEmailHeroSection() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const token = useMemo(
    () => searchParams.get("token")?.trim() ?? "",
    [searchParams]
  );

  const [state, setState] = useState<VerificationState>(() => {
    if (!token) {
      return {
        status: "error",
        message: "Link de verificação inválido.",
        description:
          "Não foi possível confirmar o seu e-mail. Solicite um novo link ao suporte.",
      };
    }

    return {
      ...INITIAL_STATE,
      status: "loading",
    };
  });

  useEffect(() => {
    let isActive = true;

    if (!token) {
      return undefined;
    }

    async function confirmEmail() {
      setState({ status: "loading", message: "Estamos confirmando seu e-mail..." });

      try {
        const response = await verifyEmail(token);
        const message =
          response?.message?.trim() ?? "E-mail verificado com sucesso.";

        if (!isActive) {
          return;
        }

        setState({
          status: "success",
          message,
          description: "Você será redirecionado para o login em instantes.",
        });
      } catch (error) {
        if (!isActive) {
          return;
        }

        const { title, description } = parseApiError(error, {
          fallbackMessage: "Não foi possível confirmar o seu e-mail.",
          unexpectedMessage: "Erro inesperado ao confirmar o e-mail.",
        });

        setState({
          status: "error",
          message: title,
          description,
        });
      }
    }

    void confirmEmail();

    return () => {
      isActive = false;
    };
  }, [token]);

  useEffect(() => {
    if (state.status !== "success") {
      return;
    }

    const redirectTimeout = setTimeout(() => {
      navigate("/acessar");
    }, 2500);

    return () => {
      clearTimeout(redirectTimeout);
    };
  }, [navigate, state.status]);

  return (
    <section className="flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-[540px]">
        <div className="flex w-full flex-col gap-6 rounded-[12px] border border-[#D8DCE1] bg-white p-6 text-center">
          <div className="flex flex-col items-center gap-3 text-center">
            <LogoHome className="h-12 w-auto" />
            <div>
              <h1 className="text-2xl font-semibold text-[#1F2733]">
                Confirmação de e-mail
              </h1>
              <p className="text-sm text-[#4F5B69]">
                {state.status === "loading"
                  ? "Aguarde enquanto validamos seu link."
                  : state.description ??
                    "Utilize o botão abaixo para acessar o login."}
              </p>
            </div>
          </div>

          <div className="rounded-[18px] bg-[#F8F8F8] px-4 py-5 text-left text-[#1F2733]">
            <p className="text-base font-medium">{state.message}</p>
            {state.description && state.status !== "loading" ? (
              <p className="mt-2 text-sm text-[#4F5B69]">{state.description}</p>
            ) : null}
          </div>

          <Button
            unstyled
            asChild
            className="btn btn--round btn--md btn--degrade"
            disabled={state.status === "loading"}
          >
            <Link to="/acessar">Ir para o login</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
