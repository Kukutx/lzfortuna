import { HomeExperience } from "./home/home-experience";
import { Hero } from "./home/hero-section";
import { InterludeSection } from "./home/interlude-section";
import { Photography } from "./home/photography-section";
import { WorkSection } from "./home/work-section";
import { ContactFooter } from "./home/contact-footer";
import type { TemplateContext } from "@/extension";
import styles from "./home/home-experience.module.css";
import { ThemeScope } from "./home/theme-scope";
import { classicContent } from "./content";
import { ClassicContentProvider } from "./content-provider";

/** Server composition owns content; the client shell owns only interaction. */
export function HomePage({ context }: { context: TemplateContext }) {
  const content = classicContent(context);
  return (
    <ClassicContentProvider value={content}>
      <HomeExperience>
        <main id="main-content" className={styles.main} tabIndex={-1}>
          <ThemeScope>
            <Hero />
          </ThemeScope>
          <ThemeScope>
            <InterludeSection />
          </ThemeScope>
          {content.features.work && (
            <ThemeScope>
              <WorkSection />
            </ThemeScope>
          )}
          {content.features.photography && (
            <ThemeScope>
              <Photography />
            </ThemeScope>
          )}
          <ThemeScope>
            <div className="container">
              <ContactFooter content={content} />
            </div>
          </ThemeScope>
        </main>
      </HomeExperience>
    </ClassicContentProvider>
  );
}
