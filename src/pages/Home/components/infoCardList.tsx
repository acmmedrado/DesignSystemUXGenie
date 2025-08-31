import { InfoCard } from "./infoCard";

export function InfoCardList() {
  return (
    <div className="flex flex-col items-center gap-[6px] [@media_(max-height:768px)]:hidden">
      <InfoCard />
      <InfoCard />
      <InfoCard />
      <InfoCard />
    </div>
  );
}
