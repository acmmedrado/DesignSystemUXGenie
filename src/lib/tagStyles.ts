import type { ComponentType, SVGProps } from "react";

import IcoMap from "@/design-system/icons/IcoMap";
import IcoTaskSquare from "@/design-system/icons/IcoTaskSquare";
import IcoUserOctagon from "@/design-system/icons/IcoUserOctagon";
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

function hexToRgba(hexColor: string, alpha: number): string {
  const sanitized = hexColor.replace(/^#/, "").trim();

  if (sanitized.length !== 6 && sanitized.length !== 3) {
    return hexColor;
  }

  const normalized =
    sanitized.length === 3
      ? sanitized
          .split("")
          .map((char) => char + char)
          .join("")
      : sanitized;

  const [r, g, b] = [
    parseInt(normalized.slice(0, 2), 16),
    parseInt(normalized.slice(2, 4), 16),
    parseInt(normalized.slice(4, 6), 16),
  ];

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

const DEFAULT_PROJECT_CATEGORY_STYLE: ChipStyle = {
  label: "Projeto",
  Icon: IcoPenTool,
  color: "#0969CA",
  background: hexToRgba("#0969CA", 0.1),
};

const PROJECT_CATEGORY_MAP = buildChipMap([
  {
    keys: ["persona", "personas"],
    style: {
      label: "Persona",
      Icon: IcoUserOctagon,
      color: "#5D00BB",
      background: hexToRgba("#5D00BB", 0.1),
    },
  },
  {
    keys: ["mapa de empatia", "mapa", "map", "empathy map"],
    style: {
      label: "Mapa de Empatia",
      Icon: IcoMap,
      color: "#E154A4",
      background: hexToRgba("#E154A4", 0.1),
    },
  },
  {
    keys: ["pesquisa qualitativa", "pesq qualitativa", "pesq. qualitativa"],
    style: {
      label: "Pesquisa Qualitativa",
      Icon: IconInsights,
      color: "#00B6C3",
      background: hexToRgba("#00B6C3", 0.1),
    },
  },
  {
    keys: ["jornada", "journey"],
    style: {
      label: "Jornada",
      Icon: IconJourney,
      color: "#FD6583",
      background: hexToRgba("#FD6583", 0.1),
    },
  },
  {
    keys: ["insight", "insights", "analise", "análise"],
    style: {
      label: "Insights",
      Icon: IconInsights,
      color: "#E3AD45",
      background: hexToRgba("#E3AD45", 0.1),
    },
  },
  {
    keys: ["discovery"],
    style: {
      label: "Discovery",
      Icon: IconInsights,
      color: "#C3005B",
      background: hexToRgba("#C3005B", 0.1),
    },
  },
  {
    keys: ["prototipacao", "prototipação", "prototyping"],
    style: {
      label: "Prototipação",
      Icon: IcoPenTool,
      color: "#F48700",
      background: hexToRgba("#F48700", 0.1),
    },
  },
  {
    keys: ["validacao", "validação", "validation"],
    style: {
      label: "Validação",
      Icon: IcoAward,
      color: "#4CAE00",
      background: hexToRgba("#4CAE00", 0.1),
    },
  },
  {
    keys: ["acompanhamento", "monitoramento", "analytics"],
    style: {
      label: "Acompanhamento",
      Icon: IcoData,
      color: "#0969CA",
      background: hexToRgba("#0969CA", 0.1),
    },
  },
]);

const DEFAULT_ARTIFACT_STYLE: ChipStyle = {
  label: "Artefato",
  Icon: IcoMap,
  color: "#0969CA",
  background: hexToRgba("#0969CA", 0.1),
};

const ARTIFACT_TYPE_MAP = buildChipMap([
  {
    keys: ["persona"],
    style: {
      label: "Persona",
      Icon: IcoUserOctagon,
      color: "#5D00BB",
      background: hexToRgba("#5D00BB", 0.1),
    },
  },
  {
    keys: ["chat", "conversa", "entrevista"],
    style: {
      label: "Insights",
      Icon: IconInsights,
      color: "#E3AD45",
      background: hexToRgba("#E3AD45", 0.1),
    },
  },
  {
    keys: ["journey", "jornada", "mapa"],
    style: {
      label: "Jornada",
      Icon: IconJourney,
      color: "#FD6583",
      background: hexToRgba("#FD6583", 0.1),
    },
  },
  {
    keys: ["roadmap", "planejamento"],
    style: {
      label: "Roadmap",
      Icon: IcoMap,
      color: "#E154A4",
      background: hexToRgba("#E154A4", 0.1),
    },
  },
  {
    keys: ["tarefas", "tasks"],
    style: {
      label: "Tarefas",
      Icon: IcoTaskSquare,
      color: "#F48700",
      background: hexToRgba("#F48700", 0.1),
    },
  },
  {
    keys: ["design", "prototipo", "protótipo"],
    style: {
      label: "Design",
      Icon: IcoPenTool,
      color: "#F48700",
      background: hexToRgba("#F48700", 0.1),
    },
  },
  {
    keys: ["premio", "prêmio", "award"],
    style: {
      label: "Conquista",
      Icon: IcoAward,
      color: "#4CAE00",
      background: hexToRgba("#4CAE00", 0.1),
    },
  },
  {
    keys: ["dados", "analytics", "metricas", "métricas"],
    style: {
      label: "Analytics",
      Icon: IcoData,
      color: "#0969CA",
      background: hexToRgba("#0969CA", 0.1),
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
