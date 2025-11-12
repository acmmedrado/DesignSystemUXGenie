import type { ComponentType, SVGProps } from "react";

import IcoMap from "@/design-system/icons/IcoMap";
import IcoTaskSquare from "@/design-system/icons/IcoTaskSquare";
import IconJourney from "@/design-system/icons/IconJourney";
import IconInsights from "@/design-system/icons/IconInsights";
import IcoPenTool from "@/design-system/icons/IcoPenTool";
import IcoAward from "@/design-system/icons/IcoAward";
import IcoData from "@/design-system/icons/IcoData";

export type IconComponent = ComponentType<
  SVGProps<SVGSVGElement> & {
    className?: string;
    size?: number | string;
    color?: string;
    strokeWidth?: number;
  }
>;

export type ChipStyle = {
  label: string;
  Icon: IconComponent;
  background: string;
  color: string;
};

type ChipDefinition = {
  keys: string[];
  style: ChipStyle;
};

function normalizeKey(value?: string | null): string {
  if (!value) {
    return "";
  }

  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .trim()
    .toLowerCase();
}

function buildChipMap(definitions: ChipDefinition[]): Map<string, ChipStyle> {
  return definitions.reduce<Map<string, ChipStyle>>((map, definition) => {
    definition.keys.forEach((key) => {
      const normalized = normalizeKey(key);
      if (!normalized) return;
      map.set(normalized, definition.style);
    });
    return map;
  }, new Map());
}

const DEFAULT_PROJECT_CATEGORY_STYLE: ChipStyle = {
  label: "Projeto",
  Icon: IcoPenTool,
  background: "linear-gradient(90deg, rgba(145,36,255,0.18) 0%, rgba(255,102,130,0.18) 100%)",
  color: "#3F1F7C",
};

const PROJECT_CATEGORY_MAP = buildChipMap([
  {
    keys: ["persona", "personas"],
    style: {
      label: "Persona",
      Icon: IcoTaskSquare,
      background: "linear-gradient(90deg, #FF6682 0%, #F25F4C 100%)",
      color: "#FFFFFF",
    },
  },
  {
    keys: ["mapa de empatia", "mapa", "map", "empathy map"],
    style: {
      label: "Mapa de Empatia",
      Icon: IcoMap,
      background: "linear-gradient(90deg, #9124FF 0%, #FF6682 100%)",
      color: "#FFFFFF",
    },
  },
  {
    keys: ["pesquisa qualitativa", "pesq qualitativa", "pesq. qualitativa"],
    style: {
      label: "Pesq. Qualitativa",
      Icon: IconInsights,
      background: "linear-gradient(90deg, #F48700 0%, #F2E461 100%)",
      color: "#2B2B2B",
    },
  },
  {
    keys: ["jornada", "journey"],
    style: {
      label: "Jornada",
      Icon: IconJourney,
      background: "linear-gradient(90deg, #0B69CA 0%, #12B4FF 100%)",
      color: "#FFFFFF",
    },
  },
  {
    keys: ["insight", "insights", "analise", "análise"],
    style: {
      label: "Insights",
      Icon: IconInsights,
      background: "linear-gradient(90deg, #A4A2F5 0%, #DDB2F1 100%)",
      color: "#2B2B2B",
    },
  },
  {
    keys: ["discovery"],
    style: {
      label: "Discovery",
      Icon: IconInsights,
      background: "linear-gradient(90deg, #E5A444 0%, #F2E461 100%)",
      color: "#2B2B2B",
    },
  },
  {
    keys: ["prototipacao", "prototipação", "prototyping"],
    style: {
      label: "Prototipação",
      Icon: IcoPenTool,
      background: "linear-gradient(90deg, #FF9A62 0%, #FF6682 100%)",
      color: "#FFFFFF",
    },
  },
  {
    keys: ["validacao", "validação", "validation"],
    style: {
      label: "Validação",
      Icon: IcoAward,
      background: "linear-gradient(90deg, #0EE2C0 0%, #0B69CA 100%)",
      color: "#05335E",
    },
  },
  {
    keys: ["acompanhamento", "monitoramento", "analytics"],
    style: {
      label: "Acompanhamento",
      Icon: IcoData,
      background: "linear-gradient(90deg, #DDB2F1 0%, #A4A2F5 100%)",
      color: "#2B2B2B",
    },
  },
]);

const DEFAULT_ARTIFACT_STYLE: ChipStyle = {
  label: "Artefato",
  Icon: IcoMap,
  background: "linear-gradient(90deg, rgba(11,105,202,0.18) 0%, rgba(145,36,255,0.18) 100%)",
  color: "#0B3F92",
};

const ARTIFACT_TYPE_MAP = buildChipMap([
  {
    keys: ["persona"],
    style: {
      label: "Persona",
      Icon: IcoTaskSquare,
      background: "linear-gradient(90deg, #FF6682 0%, #F25F4C 100%)",
      color: "#FFFFFF",
    },
  },
  {
    keys: ["chat", "conversa", "entrevista"],
    style: {
      label: "Chat",
      Icon: IconInsights,
      background: "linear-gradient(90deg, #F48700 0%, #F2E461 100%)",
      color: "#2B2B2B",
    },
  },
  {
    keys: ["journey", "jornada", "mapa"],
    style: {
      label: "Jornada",
      Icon: IconJourney,
      background: "linear-gradient(90deg, #0B69CA 0%, #12B4FF 100%)",
      color: "#FFFFFF",
    },
  },
  {
    keys: ["roadmap", "planejamento"],
    style: {
      label: "Roadmap",
      Icon: IcoMap,
      background: "linear-gradient(90deg, #9124FF 0%, #FF6682 100%)",
      color: "#FFFFFF",
    },
  },
  {
    keys: ["tarefas", "tasks"],
    style: {
      label: "Tarefas",
      Icon: IcoTaskSquare,
      background: "linear-gradient(90deg, #FF9A62 0%, #FF6682 100%)",
      color: "#FFFFFF",
    },
  },
  {
    keys: ["design", "prototipo", "protótipo"],
    style: {
      label: "Design",
      Icon: IcoPenTool,
      background: "linear-gradient(90deg, #A4A2F5 0%, #DDB2F1 100%)",
      color: "#2B2B2B",
    },
  },
  {
    keys: ["premio", "prêmio", "award"],
    style: {
      label: "Conquista",
      Icon: IcoAward,
      background: "linear-gradient(90deg, #0EE2C0 0%, #0B69CA 100%)",
      color: "#05335E",
    },
  },
  {
    keys: ["dados", "analytics", "metricas", "métricas"],
    style: {
      label: "Analytics",
      Icon: IcoData,
      background: "linear-gradient(90deg, #DDB2F1 0%, #A4A2F5 100%)",
      color: "#2B2B2B",
    },
  },
]);

export function getProjectCategoryStyle(category?: string | null): ChipStyle {
  const normalized = normalizeKey(category);
  const style = normalized ? PROJECT_CATEGORY_MAP.get(normalized) : undefined;

  if (style) {
    return style;
  }

  if (category && category.trim()) {
    return {
      ...DEFAULT_PROJECT_CATEGORY_STYLE,
      label: category.trim(),
    };
  }

  return DEFAULT_PROJECT_CATEGORY_STYLE;
}

export function getArtifactTypeStyle(type?: string | null): ChipStyle {
  const normalized = normalizeKey(type);
  const style = normalized ? ARTIFACT_TYPE_MAP.get(normalized) : undefined;

  if (style) {
    return style;
  }

  if (type && type.trim()) {
    return {
      ...DEFAULT_ARTIFACT_STYLE,
      label: type.trim(),
    };
  }

  return DEFAULT_ARTIFACT_STYLE;
}

export { normalizeKey };
