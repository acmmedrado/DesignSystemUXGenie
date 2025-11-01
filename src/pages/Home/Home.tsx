import { Layout } from "./Layout";
import { LANDING_PAGE_SECTIONS } from "./sections";
import { LandingSection } from "./components/landingSection";
import { HeroSection } from "./components/heroSection";
import { HowItWorksSection } from "./components/howItWorksSection";
import { AboutDeveloperSection } from "./components/aboutDeveloperSection";

export function Home() {
  return (
    <Layout>
      <div className="mx-auto flex w-full max-w-6xl flex-col">
        {LANDING_PAGE_SECTIONS.map((section) => {
          const isHero = section.id === "inicio";
          const isHowItWorks = section.id === "como-funciona";
          const isAboutDeveloper = section.id === "sobre-desenvolvedora";

          const variant = isHero || isHowItWorks ? "plain" : "card";

          return (
            <LandingSection
              key={section.id}
              id={section.id}
              label={section.label}
              variant={variant}
              className={isHero ? "px-0" : undefined}
            >
              {isHero ? <HeroSection /> : null}
              {isHowItWorks ? <HowItWorksSection /> : null}
              {isAboutDeveloper ? <AboutDeveloperSection /> : null}
            </LandingSection>
          );
        })}
      </div>
    </Layout>
  );
}
