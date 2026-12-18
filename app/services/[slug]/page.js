import { services } from "../services-data";
import ServiceDetail from "./ServiceDetail";

const SITE_ORIGIN = "https://www.vrswaterpurifiersalesandservices.com";

/**
 * With `output: "export"` we need every service slug pre-declared so Next
 * builds a static HTML file for each detail page at build time.
 */
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};

  const canonical = `${SITE_ORIGIN}/services/${service.slug}/`;
  const title =
    service.metaTitle || `${service.title} | VRS Water Purifiers`;
  const description = service.metaDescription || service.body;

  return {
    title,
    description,
    ...(service.keywords ? { keywords: service.keywords } : {}),
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
    },
  };
}

export default function ServiceSlugPage() {
  return <ServiceDetail />;
}
