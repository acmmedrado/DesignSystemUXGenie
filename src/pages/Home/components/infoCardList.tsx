import { InfoCard } from "./infoCard";

type InfoCardListProps = {
  className?: string;
};

export function InfoCardList({ className }: InfoCardListProps) {
  return (
    <div
      className={`pr-22 md:pr-0 flex flex-col items-center gap-[6px] [@media_(max-height:768px)]:hidden ${className || ""}`}
    >
      <InfoCard />
      <InfoCard />
      <InfoCard />
      <InfoCard />
    </div>
  );
}
