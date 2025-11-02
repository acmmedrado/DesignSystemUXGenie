import { useId, useState } from "react";
import { Button } from "@/design-system/atoms/button";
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

const REGISTRATION_HIGHLIGHTS = [
  "Receber convites para testes experimentais do GenieUX",
  "Acompanhar resultados da pesquisa aplicada em primeira mão",
  "Explorar como a IA interpreta dados de UX em tempo real",
  "Cocriar experiências junto à comunidade GenieUX",
];

export function RegistrationHeroSection() {
  return (
    <section className="w-full flex flex-col items-center justify-center gap-12 px-4 py-8 sm:px-8 lg:flex-row lg:items-center lg:justify-center lg:gap-16 lg:py-10 bg-transparent">
      <div className="flex justify-center lg:justify-end w-full max-w-[500px]">
        <RegistrationIntro />
      </div>

      <div className="flex justify-center lg:justify-start w-full max-w-[500px]">
        <RegistrationForm />
      </div>
    </section>
  );
}

function RegistrationIntro() {
  return (
    <div className="grid gap-20 xl:gap-24 text-center lg:text-left">
      <div className="flex flex-col gap-12">
        <div className="relative inline-block" style={{ height: "120px" }}>
          <p
            className="absolute left-0 top-0 -rotate-[4deg] text-center font-['Caveat',cursive] text-[82px] font-bold leading-[62px] text-[#EAEAEA] select-none"
            style={{
              transformOrigin: "top left",
              transform: "translateY(0px)",
              zIndex: 1,
            }}
          >
            Cadastre-se
          </p>
          <p
            style={{
              position: "absolute",
              bottom: "0",
              left: "0",
              zIndex: 2,
              fontWeight: 700,
              fontSize: "2.8rem",
              lineHeight: "1",
              textTransform: "uppercase",
              transform: "translateY(10px)",
            }}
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

        <p className="typo-body-1 text-[var(--outer-space)] text-[17px]">
          Explore como a IA pode compreender e simular o comportamento humano no
          design de experiências.
        </p>

        <div className="flex flex-col gap-4">
          <p className="text-[18px] font-medium">Você poderá:</p>
          <ul className="space-y-3">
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
  const termsId = `${formBaseId}-terms`;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  const handleChange = (field: keyof typeof formData) => (e: any) =>
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));

  const handleBlur = () => {};
  const err = null;
  const hintId = "";

  return (
    <form
      className="flex w-full max-w-[480px] flex-col gap-6 rounded-[12px] border border-[#D8DCE1] bg-white p-6"
      onSubmit={(event) => event.preventDefault()}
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
          value={formData.name ?? ""}
          onChange={handleChange("name")}
          onBlur={handleBlur}
          aria-invalid={Boolean(err)}
          aria-describedby={err ? hintId : undefined}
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
          placeholder="E-mail institucional"
          value={formData.email ?? ""}
          onChange={handleChange("email")}
          onBlur={handleBlur}
          aria-invalid={Boolean(err)}
          aria-describedby={err ? hintId : undefined}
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
        <Select name="area">
          <SelectTrigger id={areaId} className="w-full">
            <SelectValue placeholder="Design" />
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

      {/* Nível de experiência */}
      <div>
        <label
          htmlFor={experienceId}
          className="block mb-[10px] text-sm font-medium text-[#323333]"
        >
          Nível de experiência em UX
        </label>
        <Select name="experience">
          <SelectTrigger id={experienceId} className="w-full">
            <SelectValue placeholder="Estudante" />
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

      {/* Interesse principal */}
      <div>
        <label
          htmlFor={interestId}
          className="block mb-[10px] text-sm font-medium text-[#323333]"
        >
          Interesse principal no GenieUX
        </label>
        <Select name="interest">
          <SelectTrigger id={interestId} className="w-full">
            <SelectValue placeholder="Explorar o modelo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="explorar">Explorar o modelo</SelectItem>
            <SelectItem value="pesquisa">Pesquisa aplicada</SelectItem>
            <SelectItem value="personas">Geração de personas</SelectItem>
            <SelectItem value="analytics">Insights analíticos</SelectItem>
            <SelectItem value="colaboracao">Cocriação com IA</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Termos e Política */}
      <label
        htmlFor={termsId}
        className="flex items-start gap-3 text-sm leading-relaxed text-[#323333]"
      >
        <Checkbox id={termsId} required />
        <span>
          Li e aceito os{" "}
          <a className="text-[#00B6C3] underline underline-offset-2" href="#">
            Termos de uso
          </a>{" "}
          e{" "}
          <a className="text-[#00B6C3] underline underline-offset-2" href="#">
            Política de Privacidade
          </a>
        </span>
      </label>

      {/* Botão */}
      <div className="flex justify-center mt-4 md:flex-shrink-0">
        <Button
          unstyled
          type="button"
          aria-label="Salvar rascunho e sair"
          className="btn btn--round btn--md btn--degrade confirm-exit-btn"
        >
          Criar minha conta
        </Button>
      </div>
    </form>
  );
}
