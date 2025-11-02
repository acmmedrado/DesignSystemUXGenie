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

const HIGHLIGHTS = [
  "Inserir dados de UX e observar a interpretação cognitiva da IA",
  "Gerar personas e respostas simuladas em tempo real",
  "Participar dos testes experimentais do projeto",
  "Acompanhar os resultados da pesquisa aplicada",
];

export function RegistrationHeroSection() {
  return (
    <div className="relative overflow-hidden rounded-[32px] border border-[var(--platinum)] bg-white px-6 py-10 shadow-[0_18px_40px_rgba(15,23,42,0.05)] sm:px-10">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-r from-[#9124FF]/20 via-[#FF6682]/20 to-[#F2E461]/20"
      />

      <div className="relative z-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(320px,400px)] lg:items-start">
        <RegistrationCopy />
        <RegistrationForm />
      </div>
    </div>
  );
}

function RegistrationCopy() {
  return (
    <div className="flex flex-col gap-8">
      <span className="inline-flex w-fit -rotate-[2deg] rounded-full bg-[#F2E461] px-4 py-1 text-sm font-semibold tracking-[0.25em] text-[#323333] shadow-[0_8px_24px_rgba(50,51,51,0.12)]">
        Cadastre-se
      </span>

      <div className="space-y-4">
        <p className="font-['Caveat',cursive] text-[58px] font-bold leading-[48px] text-[#EAEAEA] sm:text-[72px] sm:leading-[58px]">
          Comece agora
        </p>
        <h1 className="max-w-[560px] text-4xl font-bold uppercase leading-[1.05] tracking-[0.08em] text-[#323333] sm:text-[48px]">
          <span className="block text-[color:var(--dark-charcoal,#323333)]">Comece a</span>
          <span className="block bg-gradient-to-r from-[#9124FF] via-[#FF6682] to-[#F2E461] bg-clip-text text-transparent">
            explorar agora!
          </span>
        </h1>
      </div>

      <p className="max-w-[520px] text-lg leading-[1.5] tracking-[0.02em] text-[#323333]">
        Explore como a IA pode compreender, representar e simular o comportamento humano no design de experiências.
      </p>

      <div className="space-y-4 rounded-[24px] border border-dashed border-[#FF6682]/40 bg-[#FFFAFB] p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#FF6682]">
          Você poderá
        </p>

        <ul className="space-y-3">
          {HIGHLIGHTS.map((highlight) => (
            <li key={highlight} className="flex items-start gap-3 text-base leading-relaxed text-[#323333]">
              <span className="mt-1 rounded-full bg-[#9124FF]/10 p-1 text-[#9124FF]">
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
  const nameId = useId();
  const institutionalEmailId = useId();
  const emailId = useId();
  const areaId = useId();
  const experienceId = useId();
  const interestId = useId();
  const termsId = useId();

  return (
    <form
      className="flex flex-col gap-6 rounded-[28px] border border-[var(--platinum)] bg-[#FDFDFF] p-6 shadow-[0_14px_32px_rgba(15,23,42,0.08)]"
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
          Nível de experiência em UX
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

      <label htmlFor={termsId} className="flex items-start gap-3 text-sm leading-relaxed text-[#323333]">
        <Checkbox id={termsId} required />
        <span>
          Eu aceito os <a className="text-[#9124FF] underline underline-offset-4" href="#">Termos de uso</a> e a{' '}
          <a className="text-[#9124FF] underline underline-offset-4" href="#">Política de Privacidade</a>.
        </span>
      </label>

      <Button type="submit" variant="degrade" className="h-12 rounded-full text-base font-semibold tracking-[0.08em] uppercase">
        Criar minha conta
      </Button>
    </form>
  );
}
