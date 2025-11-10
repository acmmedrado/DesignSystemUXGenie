import { HeroIntro } from "./HeroIntro";
import { HeroStatsCard } from "./HeroStatsCard";

export function HeroSection() {
  return (
    <div className="flex flex-col items-center gap-12 px-4 sm:px-6 lg:flex-row lg:items-start lg:justify-between lg:gap-0 lg:px-12">
      <HeroIntro />
      <HeroStatsCard />
    </div>
  );
}
