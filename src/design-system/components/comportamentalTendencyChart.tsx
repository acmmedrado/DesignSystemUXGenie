import ReactECharts from "echarts-for-react";
import { useMemo } from "react";
import type { RadarChartData } from "./CreatePersonaMultiStepDialog";

interface ChartProps {
  data: RadarChartData;
}

// 1. O componente agora aceita a prop 'data'
const ComportamentalTendencyChart = ({ data }: ChartProps) => {
  // 2. Usamos useMemo para evitar recalcular a 'option' a cada renderização,
  //    a menos que os dados realmente mudem. É uma boa prática de performance.
  const option = useMemo(() => {
    // Para garantir a ordem, definimos a configuração dos indicadores
    const indicatorConfig = [
      { name: "ESTÍMULO VISUAL", key: "estimulo_visual" },
      { name: "USABILIDADE", key: "usabilidade" },
      { name: "INFLUÊNCIA DIGITAL", key: "influencia_digital" },
      { name: "IMPULSIVIDADE", key: "impulsividade" },
      { name: "PLANEJAMENTO", key: "planejamento" },
      { name: "VALOR FINANCEIRO", key: "valor_financeiro" },
      { name: "RECOMPENSA RÁPIDA", key: "recompensa_rapida" },
      { name: "AUTONOMIA DIGITAL", key: "autonomia_digital" },
      { name: "RELEVÂNCIA DO CONTEÚDO", key: "relevancia_conteudo" },
    ];

    return {
      radar: {
        // 3. O 'indicator' agora é gerado dinamicamente.
        //    Note que o 'max' deve ser o mesmo para todos para uma comparação justa.
        //    Como seus dados da API são de 0-10, definimos o max como 10.
        indicator: indicatorConfig.map((ind) => ({
          name: ind.name.toUpperCase(),
          max: 10,
        })),
        axisName: {
          show: true,
          color: "#696D6E",
          fontSize: 14,
          // ... suas outras configurações de estilo ...
        },
        radius: "60%",
        // ... outras configurações do radar ...
        splitArea: {
          show: true,
          areaStyle: {
            color: "#FFFFFF",
          },
        },
        splitLine: {
          show: true,
          lineStyle: {
            color: "#999",
            width: 1.4,
            type: "dashed",
          },
        },
        axisLine: {
          show: true,
          lineStyle: {
            color: "#666",
            width: 1.4,
            type: "solid",
          },
        },
      },
      series: [
        {
          name: "Tendências comportamentais",
          type: "radar",
          symbol: "none",
          areaStyle: {
            color: "#00B6C3",
            opacity: 0.2,
          },
          lineStyle: {
            width: 0,
          },
          data: [
            {
              // 4. Os 'value' da série agora são extraídos da prop 'data'
              //    na ordem correta definida pelo 'indicatorConfig'.
              value: indicatorConfig.map(
                (ind) => data[ind.key as keyof RadarChartData]
              ),
              name: "Tendência",
            },
          ],
        },
      ],
    };
  }, [data]); // A option só será recalculada se a prop 'data' mudar

  return (
    <ReactECharts
  option={option}
  className="w-full h-full min-h-[220px] sm:min-h-[280px] md:min-h-[320px]"
/>

  );
};

export default ComportamentalTendencyChart;
