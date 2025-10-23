import { Layout } from "./Layout";
import { LANDING_PAGE_SECTIONS } from "./sections";
import { LandingSection } from "./components/landingSection";
import { HeroSection } from "./components/heroSection";

export function Home() {
  return (
    <Layout>
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 lg:gap-16">
        {LANDING_PAGE_SECTIONS.map((section) => {
          const isHero = section.id === "inicio";

          return (
            <LandingSection
              key={section.id}
              id={section.id}
              label={section.label}
              variant={isHero ? "plain" : "card"}
              className={isHero ? "px-0" : undefined}
            >
              {isHero ? <HeroSection /> : null}
            </LandingSection>
          );
        })}
      </div>
    </Layout>
  );
}
