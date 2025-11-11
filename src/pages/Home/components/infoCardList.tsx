import { InfoCard, type InfoCardProps } from "./infoCard";

type InfoCardListProps = {
  className?: string;
};

const INFO_CARDS: InfoCardProps[] = [
  {
    title: "Central de ajuda",
    description: "Perguntas frequentes, dicas e truques.",
    to: "/central-de-ajuda",
  },
  {
    title: "Documentação do produto",
    description: "Boas práticas para integrar times e stakeholders.",
  },
  {
    title: "Templates de pesquisa",
    description: "Modelos prontos para planejar seus estudos.",
  },
  {
    title: "Comunidade GenieUX",
    description: "Participe de eventos e trocas com especialistas.",
  },
];

export function InfoCardList({ className }: InfoCardListProps) {
  return (
    <div
      className={`pr-22 md:pr-0 flex flex-col items-center gap-[6px] [@media_(max-height:768px)]:hidden ${className || ""}`}
    >
      {INFO_CARDS.map((card) => (
        <InfoCard key={card.title} {...card} />
      ))}
    </div>
  );
}
