import { useSiteContext } from '../context/SiteContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { AbuseAwarenessSection } from '../components/sections/AbuseAwarenessSection';
import { CalmSection } from '../components/sections/CalmSection';
import { HeroSection } from '../components/sections/HeroSection';
import { ImpactSection } from '../components/sections/ImpactSection';
import { ImportanceSection } from '../components/sections/ImportanceSection';
import { ResourcesSection } from '../components/sections/ResourcesSection';
import { SupportCtaSection } from '../components/sections/SupportCtaSection';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';

export function HomePage() {
  const { homePage, supportSection } = useSiteContext();

  usePageMeta('home');

  return (
    <main id="main-content">
      <HeroSection content={homePage.hero} />
      <CalmSection heading={homePage.calmHeading} />
      <ResourcesSection resources={homePage.resources} />
      <ImportanceSection content={homePage.importance} />
      <ImpactSection stats={homePage.impactStats} />
      <AbuseAwarenessSection content={homePage.abuseAwareness} />
      <TestimonialsSection testimonial={homePage.testimonial} />
      <SupportCtaSection content={supportSection} />
    </main>
  );
}
