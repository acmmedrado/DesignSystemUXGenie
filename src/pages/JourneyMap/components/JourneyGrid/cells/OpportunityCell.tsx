import { OpportunityCard } from "../cards/OpportunityCard";

import styles from "../JourneyGrid.module.css";

type OpportunityCellProps = {
  cards: (
    | { opportunities: { text: string; tag: string }[] }
    | { items: string[] } // compatibilidade com o formato anterior
  )[]
}

export function OpportunityCell({ cards }: OpportunityCellProps) {
  return (
    <div className={styles.cardRow}>
      {cards.map((card, i) => {
        // compatibilidade automática com os dois formatos:
        const opportunities =
          "opportunities" in card
            ? card.opportunities
            : card.items.map(item => ({ text: item, tag: "now" }));

        return <OpportunityCard key={i} opportunities={opportunities} />;
      })}
    </div>
  );
}
