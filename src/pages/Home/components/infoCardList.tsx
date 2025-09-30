import { InfoCard } from "./infoCard";

type InfoCardListProps = {
  className?: string;
};

export function InfoCardList({ className }: InfoCardListProps) {
  return (
    <div
      className={`flex flex-col items-center gap-[6px] [@media_(max-height:768px)]:hidden ${className || ""}`}
    >
      <InfoCard />
      <InfoCard />
      <InfoCard />
      <InfoCard />
    </div>
  );
}
