import { HeroIntro } from "./HeroIntro";
import { HeroStatsCard } from "./HeroStatsCard";

export function HeroSection() {
  return (
    <div className="flex flex-col px-4 sm:px-6 lg:flex-row lg:items-start lg:justify-between lg:px-12">
      <HeroIntro />
      <HeroStatsCard />
    </div>
  );
}
