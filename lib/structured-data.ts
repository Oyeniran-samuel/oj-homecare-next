import { absoluteUrl } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

const areaServed = siteConfig.serviceAreas.map((area) => ({
  "@type": area.type,
  name: area.name,
}));

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeHealthCareService",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: absoluteUrl(siteConfig.logo),
    image: absoluteUrl(siteConfig.ogImage.path),
    description: siteConfig.description,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    founder: {
      "@type": "Person",
      name: siteConfig.founder,
    },
    areaServed,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.phone,
      email: siteConfig.email,
      contactType: "customer service",
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    inLanguage: "en-US",
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
  };
}

type ServiceSchemaInput = {
  name: string;
  description: string;
  path: string;
};

export function serviceSchema({
  name,
  description,
  path,
}: ServiceSchemaInput) {
  const url = absoluteUrl(path);

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    serviceType: name,
    description,
    url,
    provider: {
      "@id": `${siteConfig.url}/#organization`,
    },
    areaServed,
  };
}

type BreadcrumbItem = {
  name: string;
  path: string;
};

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
