import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Toaster, toast } from "sonner";

import { AppLayout } from "@/layouts/AppLayout";
import { Input } from "@/design-system/atoms/input";
import { Button } from "@/design-system/atoms/button";
import { useAuth } from "@/contexts/AuthContext";
import { parseApiError } from "@/lib/parse-api-error";
import { updateCurrentUser } from "@/services/user";

const profileSchema = z.object({
  fullName: z
    .string({ required_error: "Informe seu nome completo." })
    .min(1, "Informe seu nome completo."),
  displayName: z.string().optional(),
});

type ProfileFormData = z.infer<typeof profileSchema>;

export function Profile() {
  const { user, refreshUser } = useAuth();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: user?.fullName ?? user?.name ?? "",
      displayName: user?.name ?? "",
    },
  });

  useEffect(() => {
    reset({
      fullName: user?.fullName ?? user?.name ?? "",
      displayName: user?.name ?? "",
    });
  }, [user, reset]);

  const { mutateAsync: saveProfile } = useMutation({
    mutationFn: async (data: ProfileFormData) => {
      const payload = {
        fullName: data.fullName,
        name: data.displayName ?? null,
      };

      const updated = await updateCurrentUser(payload);
      await refreshUser();
      return updated;
    },
    onSuccess: () => {
      toast.success("Perfil atualizado com sucesso!");
    },
    onError: (error) => {
      console.error("Failed to update user profile.", error);
      const { title, description } = parseApiError(error, {
        fallbackMessage: "Não foi possível atualizar o perfil.",
        unexpectedMessage: "Não foi possível atualizar o perfil. Tente novamente.",
      });

      toast.error(title, description ? { description } : undefined);
    },
  });

  const onSubmit = handleSubmit(async (data) => {
    await saveProfile(data);
  });

  return (
    <AppLayout>
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h1 className="typo-h4 text-[var(--dark-charcoal)]">Meu perfil</h1>
          <p className="typo-body-2 text-[var(--manatee)]">
            Atualize como seu nome aparece na plataforma.
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          className="flex flex-col gap-6 rounded-2xl border border-[var(--light-silver)] bg-white p-6 shadow-sm"
        >
          <div className="flex flex-col gap-2">
            <label className="typo-label text-[var(--independence)]" htmlFor="fullName">
              Nome completo
            </label>
            <Input
              id="fullName"
              {...register("fullName")}
              placeholder="Informe seu nome completo"
              aria-invalid={errors.fullName ? "true" : "false"}
            />
            {errors.fullName && (
              <span className="typo-caption text-[var(--poppy,#f25f4c)]">
                {errors.fullName.message}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label className="typo-label text-[var(--independence)]" htmlFor="displayName">
              Nome de exibição
            </label>
            <Input
              id="displayName"
              {...register("displayName")}
              placeholder="Como deseja ser chamado(a)"
            />
            <span className="typo-caption text-[var(--manatee)]">
              Esse nome aparece na barra superior e nos artefatos gerados.
            </span>
          </div>

          {user?.email && (
            <div className="flex flex-col gap-2">
              <span className="typo-label text-[var(--independence)]">E-mail</span>
              <span className="typo-body-2 text-[var(--dark-charcoal)]">{user.email}</span>
            </div>
          )}

          <div className="flex justify-end">
            <Button
              type="submit"
              className="btn btn--square btn--degrade"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
            >
              {isSubmitting ? "Salvando..." : "Salvar alterações"}
            </Button>
          </div>
        </form>
      </div>

      <Toaster richColors position="bottom-right" />
    </AppLayout>
  );
}
