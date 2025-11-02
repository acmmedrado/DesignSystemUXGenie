import { useId } from "react";
import { Check } from "lucide-react";

import { Input } from "@/design-system/atoms/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/design-system/atoms/select";
import { Checkbox } from "@/design-system/atoms/checkbox";
import { Button } from "@/design-system/atoms/button";

const REGISTRATION_HIGHLIGHTS = [
  "Receber convites para testes experimentais do GenieUX",
  "Acompanhar resultados da pesquisa aplicada em primeira mão",
  "Explorar como a IA interpreta dados de UX em tempo real",
  "Cocriar experiências junto à comunidade GenieUX",
];

const OPTIONAL_SOCIAL_FIELDS = [
  {
    name: "instagram",
    label: "Instagram (opcional)",
    placeholder: "@usuario",
  },
  {
    name: "linkedin",
    label: "LinkedIn (opcional)",
    placeholder: "linkedin.com/in/seu-perfil",
  },
  {
    name: "tiktok",
    label: "TikTok (opcional)",
    placeholder: "@usuario",
  },
  {
    name: "outra-rede",
    label: "Outra rede (opcional)",
    placeholder: "URL ou @",
  },
];

export function RegistrationHeroSection() {
  return (
    <div className="flex flex-col gap-12 px-4 sm:px-6 lg:flex-row lg:items-start lg:justify-between lg:px-12">
      <RegistrationIntro />
      <RegistrationForm />
    </div>
  );
}

function RegistrationIntro() {
  return (
    <div className="flex max-w-2xl flex-col gap-10">
      <div className="space-y-6">
        <p className="origin-top-left -rotate-[4deg] text-center font-['Caveat',cursive] text-[72px] font-bold leading-[58px] text-[#EAEAEA] sm:text-[82px] sm:leading-[62px] lg:text-left">
          Cadastre-se
        </p>

        <div className="space-y-4">
          <h1 className="max-w-2xl text-4xl font-bold uppercase leading-[1.05] tracking-[0.08em] text-[#323333] sm:text-[48px]">
            <span className="block text-[color:var(--dark-charcoal,#323333)]">Entre para a comunidade</span>
            <span className="block text-[color:var(--dark-charcoal,#323333)]">que explora IA no UX.</span>
          </h1>

          <p className="max-w-[520px] text-[18px] leading-[24px] tracking-[0.02em] text-[#323333]">
            Conte-nos sobre você, compartilhe seus interesses e receba convites prioritários para as próximas etapas do projeto GenieUX.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4 rounded-[24px] border border-[#D8DCE1] bg-white/90 p-6 shadow-[0_12px_32px_rgba(15,23,42,0.08)]">
        <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#23596A]">
          Você terá acesso a
        </p>

        <ul className="space-y-3">
          {REGISTRATION_HIGHLIGHTS.map((highlight) => (
            <li key={highlight} className="flex items-start gap-3 text-[15px] leading-relaxed tracking-[0.01em] text-[#323333]">
              <span className="mt-[2px] inline-flex rounded-full border border-[#D8DCE1] bg-[#F9F9F9] p-1 text-[#23596A]">
                <Check className="size-4" strokeWidth={2.5} />
              </span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function RegistrationForm() {
  const formBaseId = useId();
  const nameId = `${formBaseId}-name`;
  const institutionalEmailId = `${formBaseId}-institutional-email`;
  const emailId = `${formBaseId}-email`;
  const areaId = `${formBaseId}-area`;
  const experienceId = `${formBaseId}-experience`;
  const interestId = `${formBaseId}-interest`;
  const phoneId = `${formBaseId}-phone`;
  const termsId = `${formBaseId}-terms`;

  return (
    <form
      className="flex w-full max-w-md flex-col gap-6 rounded-[28px] border border-[#D8DCE1] bg-white p-6 shadow-[0_14px_32px_rgba(15,23,42,0.08)]"
      onSubmit={(event) => event.preventDefault()}
    >
      <div className="space-y-1">
        <label htmlFor={nameId} className="text-sm font-medium tracking-[0.04em] text-[#323333]">
          Nome completo
        </label>
        <Input id={nameId} name="name" placeholder="Seu nome" required />
      </div>

      <div className="space-y-1">
        <label htmlFor={institutionalEmailId} className="text-sm font-medium tracking-[0.04em] text-[#323333]">
          E-mail institucional
        </label>
        <Input
          id={institutionalEmailId}
          name="institutional-email"
          type="email"
          placeholder="voce@instituicao.edu"
          required
        />
      </div>

      <div className="space-y-1">
        <label htmlFor={emailId} className="text-sm font-medium tracking-[0.04em] text-[#323333]">
          E-mail alternativo
        </label>
        <Input id={emailId} name="email" type="email" placeholder="seuemail@email.com" />
      </div>

      <div className="space-y-1">
        <label htmlFor={phoneId} className="text-sm font-medium tracking-[0.04em] text-[#323333]">
          Telefone ou WhatsApp
        </label>
        <Input id={phoneId} name="phone" type="tel" placeholder="(00) 00000-0000" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1">
          <label htmlFor={areaId} className="text-sm font-medium tracking-[0.04em] text-[#323333]">
            Área de atuação
          </label>
          <Select name="area">
            <SelectTrigger id={areaId} className="w-full">
              <SelectValue placeholder="Selecione sua área" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="design">Design</SelectItem>
              <SelectItem value="pesquisa">Pesquisa</SelectItem>
              <SelectItem value="produto">Produto</SelectItem>
              <SelectItem value="tecnologia">Tecnologia</SelectItem>
              <SelectItem value="outros">Outros</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1">
          <label htmlFor={experienceId} className="text-sm font-medium tracking-[0.04em] text-[#323333]">
            Nível de experiência
          </label>
          <Select name="experience">
            <SelectTrigger id={experienceId} className="w-full">
              <SelectValue placeholder="Selecione seu nível" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="estudante">Estudante</SelectItem>
              <SelectItem value="junior">Júnior</SelectItem>
              <SelectItem value="pleno">Pleno</SelectItem>
              <SelectItem value="senior">Sênior</SelectItem>
              <SelectItem value="lideranca">Liderança / Estratégico</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-1">
        <label htmlFor={interestId} className="text-sm font-medium tracking-[0.04em] text-[#323333]">
          Interesse principal no GenieUX
        </label>
        <Select name="interest">
          <SelectTrigger id={interestId} className="w-full">
            <SelectValue placeholder="Selecione um interesse" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="pesquisa">Pesquisa aplicada</SelectItem>
            <SelectItem value="personas">Geração de personas</SelectItem>
            <SelectItem value="analytics">Insights analíticos</SelectItem>
            <SelectItem value="colaboracao">Cocriação com IA</SelectItem>
            <SelectItem value="outros">Explorar possibilidades</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4">
        {OPTIONAL_SOCIAL_FIELDS.map((field) => {
          const fieldId = `${formBaseId}-${field.name}`;

          return (
            <div key={field.name} className="space-y-1">
              <label htmlFor={fieldId} className="text-sm font-medium tracking-[0.04em] text-[#323333]">
                {field.label}
              </label>
              <Input id={fieldId} name={field.name} placeholder={field.placeholder} />
            </div>
          );
        })}
      </div>

      <label htmlFor={termsId} className="flex items-start gap-3 text-sm leading-relaxed tracking-[0.01em] text-[#323333]">
        <Checkbox id={termsId} required />
        <span>
          Eu aceito os <a className="font-semibold text-[#9124FF] underline underline-offset-4" href="#">Termos de uso</a> e a{" "}
          <a className="font-semibold text-[#9124FF] underline underline-offset-4" href="#">Política de Privacidade</a>.
        </span>
      </label>

      <Button type="submit" variant="degrade" className="h-12 rounded-full text-base font-semibold uppercase tracking-[0.08em]">
        Criar minha conta
      </Button>
    </form>
  );
}
