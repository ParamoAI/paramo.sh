import { faqSchema } from '@/components/StructuredData';
import { SITE_DESCRIPTION, SITE_NAME } from '@/config/site';
import SeoHead from '@/site/components/SeoHead';
import Home from '@/site/Home';

// Title changed on purpose by Dennis on 2026-11-08 (see SEARCH_CHECKLIST.md);
// the description is unchanged.
const pageTitle = `${SITE_NAME} | AI Transformation Partner for Growing Businesses`;

export default function HomePage() {
  return (
    <>
      <SeoHead title={pageTitle} description={SITE_DESCRIPTION} path="/">
        {/* Proves to OpenAI that Páramo controls this site (business profile
            verification, 2026-12-10). Keep it, or the verification can lapse. */}
        <meta name="business-profile-verification" content="JmKgsbvOc2906SIj6Vy8eRdN5fSuey9r5WAlXtqjM_k" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      </SeoHead>
      <Home />
    </>
  );
}
