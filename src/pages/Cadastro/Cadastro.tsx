import { Layout } from "./Layout";
import { LandingSection } from "@/pages/Home/components/landingSection";
import { REGISTRATION_SECTIONS } from "./sections";
import { RegistrationHeroSection } from "./components/RegistrationHeroSection";
import { HowItWorksSection } from "../Home/components/howItWorksSection";
import { HowItWorksSectionMobile } from "../Home/components/howItWorksSectionMobile";

export function Cadastro() {
  return (
    <Layout>
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 bg-transparent">
        {REGISTRATION_SECTIONS.map((section) => {
          const isHero = section.id === "cadastro";
          const isBenefits = section.id === "beneficios";

          return (
            <LandingSection
              key={section.id}
              id={section.id}
              label={section.label}
              variant="plain"
              className="bg-transparent"
            >
              {isHero && <RegistrationHeroSection />}

              {isBenefits && (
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
            </LandingSection>
          );
        })}
      </div>
    </Layout>
  );
}
