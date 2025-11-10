import { Layout } from "./Layout";
import { LANDING_PAGE_SECTIONS } from "./sections";
import { LandingSection } from "./components/landingSection";
import { HeroSection } from "./components/heroSection";
import { HowItWorksSection } from "./components/howItWorksSection";
import { HowItWorksSectionMobile } from "./components/howItWorksSectionMobile";
import { AboutDeveloperSection } from "./components/aboutDeveloperSection";

export function Home() {
  return (
    <Layout>
      <div className="mx-auto flex w-full max-w-6xl flex-col bg-transparent">
        {LANDING_PAGE_SECTIONS.map((section) => {
          const isHero = section.id === "inicio";
          const isHowItWorks = section.id === "como-funciona";
          const isAboutDeveloper = section.id === "sobre-desenvolvedora";

          return (
            <LandingSection
              key={section.id}
              id={section.id}
              label={section.label}
              variant="plain"
              className="bg-transparent"
            >
              {isHero && <HeroSection />}

              {isHowItWorks && (
                <>
                  {/* Mobile */}
                  <div className="block lg:hidden">
                    <HowItWorksSectionMobile />
                  </div>

                  {/* Desktop */}
                  <div className="hidden lg:block">
                    <HowItWorksSection />
                  </div>
                </>
              )}

              {isAboutDeveloper && <AboutDeveloperSection />}
            </LandingSection>
          );
        })}
      </div>
    </Layout>
  );
}
