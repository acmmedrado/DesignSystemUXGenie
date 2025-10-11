import IcoArrowDown from "@/design-system/icons/IcoArrowDown";
import IcoCart from "@/design-system/icons/IcoMagicpen";
import IcoRocket from "@/design-system/icons/IcoMagicpen";
import IcoUsers from "@/design-system/icons/IcoMagicpen";
import IcoChat from "@/design-system/icons/IcoMagicpen";

import { LabelCell } from "./cells/LabelCell";
import { PhaseCardCell } from "./cells/PhaseCardCell";
import { StageCell } from "./cells/StageCell";
import { SentimentCell } from "./cells/SentimentCell";
import { PainCell } from "./cells/PainCell";
import { OpportunityCell } from "./cells/OpportunityCell";

export const stageData = [
  [
    {
      stage: "Stage 1",
      subtitle: "Viu um anúncio no Instagram de um produto atrativo.",
      description:
        "Viu um anúncio visualmente atrativo no Instagram, com destaque para preço e produto, e clicou no link impulsivamente.",
    },
    {
      stage: "Stage 2",
      subtitle: "Clicou no link e foi redirecionada para o app.",
      description:
        "Foi levada ao app (ou loja de apps) e tentou visualizar diretamente o produto, esperando uma transição fluida e rápida.",
    },
  ],
  [
    {
      stage: "Stage 3",
      subtitle: "Usuária busca o produto e começa a explorar a lista.",
      description:
        "Abre o app, digita um termo na busca ou navega pelas categorias sugeridas, rolando a tela com rapidez e expectativa.",
    },
    {
      stage: "Stage 4",
      subtitle: "Clica em um produto e avalia detalhes.",
      description:
        "Entra na página do produto e avalia fotos, preço, condições de entrega e avaliações.",
    },
  ],
  [
    {
      stage: "Stage 5",
      subtitle: "Decide comprar e clica em 'adicionar ao carrinho'.",
      description:
        "Após avaliar as informações do produto, toma a decisão e clica no botão de adicionar ao carrinho sem hesitar.",
    },
  ],
  [
    {
      stage: "Stage 6",
      subtitle: "Preenche os dados, aplica cupom e avança para o pagamento.",
      description:
        "Insere dados de entrega, tenta aplicar um cupom e escolhe o método de pagamento, esperando que tudo funcione sem fricção.",
    },
    {
      stage: "Stage 7",
      subtitle: "Finaliza o pedido.",
      description:
        "Revisa rapidamente os dados, confirma a compra e aguarda uma resposta clara de que deu tudo certo.",
    },
  ],
  [
    {
      stage: "Stage 8",
      subtitle: "Recebe confirmação e acompanha o pedido.",
      description:
        "Recebe notificação ou e-mail de confirmação e acessa a área de pedidos do app para acompanhar status de entrega.",
    },
  ],
];

export const painData = [
  [
    {
      items: [
        "Desconfiança sobre a veracidade do anúncio",
        "Falta de clareza no que está sendo vendido",
        "Links que não direcionam corretamente",
        "Estética visual que não inspira confiança",
      ],
    },
    {
      items: [
        "Tempo de carregamento longo ou tela em branco",
        "Obrigatoriedade de baixar o app",
        "Falta de continuidade na experiência",
        "Layout confuso logo na entrada",
        "Popup ou cadastro obrigatório imediato",
      ],
    },
  ],
  [
    {
      items: [
        "Busca que retorna resultados irrelevantes",
        "Categorias mal organizadas ou confusas",
        "Falta de imagens atrativas e títulos claros",
        "Produtos com pouca ou nenhuma informação direta no card",
      ],
    },
    {
      items: [
        "Botão de compra mal posicionado ou pouco visível",
        "Falta de confirmação clara de que o item foi adicionado ao carrinho",
        "Informações importantes ainda estão confusas (ex: frete, política de troca)",
        "Produto muda de preço ao ser adicionado (ex: cálculo de frete inesperado)",
      ],
    },
  ],
  [
    {
      items: [
        "Formulário longo, cansativo e mal validado",
        "Campos obrigatórios mal sinalizados",
        "Erros na aplicação do cupom (inválido, sem feedback, campo bugado)",
        "Falta de auto-preenchimento com dados salvos",
      ],
    },
  ],
  [
    {
      items: [
        "Não recebe e-mail ou push de confirmação",
        "Dificuldade em localizar status do pedido dentro do app",
        "Ausência de informações sobre prazos, transportadora e rastreamento",
        "Falta de canal rápido para tirar dúvidas ou resolver problemas pós-compra",
      ],
    },
    {
      items: [
        "Página de finalização instável, com lentidão ou falha no carregamento.",
        "Incerteza se o pagamento foi concluído com sucesso.",
        "Ausência de feedback visual claro (ex: check, animação, mensagem).",
        "Redirecionamento confuso após a compra.",
      ],
    },
  ],
  [
    {
      items: [
        "Não recebe e-mail ou push de confirmação",
        "Dificuldade em localizar status do pedido dentro do app",
        "Ausência de informações sobre prazos, transportadora e rastreamento",
        "Falta de canal rápido para tirar dúvidas ou resolver problemas pós-compra",
      ],
    },
  ],
];

export const opportunityData = [
  [
    {
      opportunities: [
        {
          text: "Criar anúncios com prova social direta e botão que leva ao produto exato.",
          tag: "now",
        },
        {
          text: "Testar criativos com vídeos curtos mostrando o uso real do produto.",
          tag: "near",
        },
        {
          text: "Aplicar selo de segurança e destaque de avaliações já no anúncio.",
          tag: "near",
        },
      ],
    },

    {
      opportunities: [
        {
          text: "Usar deep link para abrir diretamente a tela do produto no app.",
          tag: "now",
        },
        {
          text: "Evitar login forçado antes de visualizar o produto.",
          tag: "now",
        },
        {
          text: "Criar experiência mobile-first com carregamento instantâneo. Tag: NEXT",
          tag: "near",
        },
      ],
    },
  ],
  [
    {
      opportunities: [
        {
          text: "Implementar busca inteligente com sugestões instantâneas.",
          tag: "now",
        },
        {
          text: "Organizar categorias com ícones visuais e linguagem mais direta.",
          tag: "near",
        },
      ],
    },
    {
      opportunities: [
        {
          text: "Implementar busca inteligente com sugestões instantâneas.",
          tag: "now",
        },
        {
          text: "Organizar categorias com ícones visuais e linguagem mais direta.",
          tag: "near",
        },
      ],
    },
  ],
  [
    {
      opportunities: [
        {
          text: "Implementar busca inteligente com sugestões instantâneas.",
          tag: "now",
        },
        {
          text: "Organizar categorias com ícones visuais e linguagem mais direta.",
          tag: "near",
        },
        {
          text: "Oferecer opção de salvar dados para futuras compras rápidas.",
          tag: "near",
        },
        {
          text: "Exibir resumo do pedido fixo na lateral ou topo durante o preenchimento.",
          tag: "near",
        },
      ],
    },
  ],
  [
    {
      opportunities: [
        {
          text: "Fixar botão de compra visível e com call-to-action direto.",
          tag: "now",
        },
        {
          text: "Mostrar microanimação ou feedback visual ao adicionar item.",
          tag: "now",
        },
        {
          text: "Reforçar informações essenciais (frete, troca, estoque) antes do clique.",
          tag: "near",
        },
      ],
    },
    {
      opportunities: [
        {
          text: "Usar formulários curtos, com validação instantânea e preenchimento automático.",
          tag: "now",
        },
        {
          text: "Exibir tela de confirmação clara com animação e resumo do pedido.",
          tag: "now",
        },
        {
          text: "Corrigir erros no campo de cupom e aplicar feedback em tempo real.",
          tag: "now",
        },
        {
          text: "Garantir estabilidade e performance da página de finalização.",
          tag: "now",
        },
      ],
    },
  ],
  [
    {
      opportunities: [
        {
          text: "Enviar confirmação por e-mail e push com resumo e código de rastreio.",
          tag: "now",
        },
        {
          text: "Criar seção de pedidos com tracking em tempo real e visual amigável.",
          tag: "near",
        },
        {
          text: "Oferecer canal direto de atendimento via chat ou WhatsApp no pós-compra.",
          tag: "near",
        },
      ],
    },
  ],
];

export const emotionData = [
  // Fase 1
  [
    { delta: -0.1, title: "Leve desconfiança", quote: "Será que é confiável?" },
    {
      delta: +0.2,
      title: "Curiosidade crescente",
      quote: "Deixa eu ver melhor o produto.",
    },
  ],
  // Fase 2
  [
    {
      delta: -0.15,
      title: "Irritação silenciosa",
      quote: "Se demorar pra carregar, eu fecho.",
    },
    {
      delta: -0.05,
      title: "Pressa impaciente",
      quote: "Não quero perder tempo rolando uma lista inútil.",
    },
  ],
  // Fase 3
  [
    {
      delta: +0.3,
      title: "Análise crítica rápida",
      quote: "Quero decidir logo se vale a pena.",
    },
  ],
  // Fase 4
  [
    {
      delta: +0.2,
      title: "Expectativas com foco total",
      quote: "Agora vai, só não pode complicar.",
    },
     {
      delta: +0.2,
      title: "Expectativas com foco total",
      quote: "Agora vai, só não pode complicar.",
    },
  ],
  // Fase 5
  [
    {
      delta: +0.1,
      title: "Confiança restabelecida",
      quote: "Tudo certo, posso comprar de novo depois.",
    },
  ],
];

export function JourneyGrid() {
  return (
    <div
      className="w-full flex-1 overflow-x-auto overflow-y-hidden scroll-smooth bg-white"
      style={{
        borderRadius: "12px",
        border: "1px solid #00B6C3",
        background: "var(--basic-ffffff, #FFF)",
      }}
    >
      <div
        className="grid text-xs sm:text-sm md:text-base"
        style={{
          gridTemplateColumns: "106.769px repeat(5, auto)", // 👈 cada coluna ajusta à largura do conteúdo
          borderCollapse: "collapse",
          width: "fit-content", // 👈 o grid só ocupa o espaço necessário
        }}
      >
        {/* =============================== */}
        {/* LINHA 1 – FASE */}
        {/* =============================== */}
        <div className="contents">
          <LabelCell label="Fase" variant="header" sticky isFirst />
          {[
            { text: "Fase 1 – Descoberta", icon: IcoRocket },
            { text: "Fase 2 – Exploração", icon: IcoUsers },
            { text: "Fase 3 – Decisão", icon: IcoChat },
            { text: "Fase 4 – Checkout", icon: IcoCart },
            { text: "Fase 5 – Pós-compra", icon: IcoCart },
          ].map((item, i, arr) => (
            <PhaseCardCell
              key={i}
              content={item.text}
              icon={item.icon}
              isLast={i === arr.length - 1}
            />
          ))}
        </div>

        {/* =============================== */}
        {/* LINHA 2 – ESTÁGIO */}
        {/* =============================== */}
        <div className="contents">
          <LabelCell label="Estágio" sticky />
          {stageData.map((cards, i) => (
            <StageCell key={i} cards={cards} />
          ))}
        </div>

        {/* =============================== */}
        {/* LINHA 3 – SENTIMENTO */}
        {/* =============================== */}
        <div className="contents">
          <LabelCell label="Sentimento" variant="sentiment" sticky />

          {(() => {
            type Acc = { elements: JSX.Element[]; lastEnd: number };

            const { elements } = emotionData.reduce<Acc>(
              (acc, phase, i) => {
                const previousEnd = acc.lastEnd ?? 0.5;
                const cell = (
                  <SentimentCell
                    key={i}
                    cards={phase}
                    previousEnd={previousEnd}
                  />
                );

                // calcula o novo ponto final acumulado
                const newEnd = phase.reduce((val, c) => {
                  const next = val + c.delta;
                  return Math.min(1, Math.max(0, next));
                }, previousEnd);

                return {
                  elements: [...acc.elements, cell],
                  lastEnd: newEnd,
                };
              },
              { elements: [], lastEnd: 0.5 }
            );

            return elements;
          })()}
        </div>

        {/* =============================== */}
        {/* LINHA 4 – PONTOS DE DOR */}
        {/* =============================== */}
        <div className="contents">
          <LabelCell label="Pontos de dor" sticky />
          {painData.map((cards, i) => (
            <PainCell key={i} cards={cards} />
          ))}
        </div>

        {/* =============================== */}
        {/* LINHA 5 – ÁREAS DE OPORTUNIDADE */}
        {/* =============================== */}
        <div className="contents">
          <LabelCell label="Áreas de oportunidade" sticky isLast />
          {opportunityData.map((cards, i) => (
            <OpportunityCell key={i} cards={cards} />
          ))}
        </div>
      </div>
    </div>
  );
}
