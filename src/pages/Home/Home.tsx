import { Layout } from "./Layout";
import { LANDING_PAGE_SECTIONS } from "./sections";
import { LandingNavigation } from "./components/landingNavigation";
import { LandingSection } from "./components/landingSection";

export function Home() {
  return (
    <Layout>
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 pb-12 lg:gap-16">
        <LandingNavigation sections={LANDING_PAGE_SECTIONS} />

        <div className="flex flex-col gap-12 lg:gap-16">
          {LANDING_PAGE_SECTIONS.map((section) => (
            <LandingSection key={section.id} id={section.id} label={section.label} />
          ))}
        </div>
      </div>
    </Layout>
  );
}
