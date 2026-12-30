import { preguntasFrecuentes } from "@/lib/faq";
import { site } from "@/lib/site";

const websiteId = `${site.siteUrl}/#website`;
const legalServiceId = `${site.siteUrl}/#legalservice`;

export function getStructuredData() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": websiteId,
      name: site.name,
      url: site.siteUrl,
      inLanguage: "es-VE",
      description:
        "Trámites legales y asesoría jurídica en Valencia, Estado Carabobo, Venezuela.",
    },
    {
      "@context": "https://schema.org",
      "@type": "LegalService",
      "@id": legalServiceId,
      name: site.name,
      url: site.siteUrl,
      knowsLanguage: "es",
      description:
        "Asesoría jurídica en Valencia: divorcio, registro de empresas, protección familiar y trámites legales para venezolanos en el exterior.",
      telephone: site.whatsappDisplay,
      email: site.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.street,
        addressLocality: site.address.locality,
        addressRegion: site.address.region,
        addressCountry: site.address.country,
      },
      openingHoursSpecification: site.hours.map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.dayOfWeek.map((day) => `https://schema.org/${day}`),
        opens: h.opens,
        closes: h.closes,
      })),
      image: `${site.siteUrl}/og-image.jpg`,
      areaServed: [
        {
          "@type": "City",
          name: "Valencia",
          containedInPlace: {
            "@type": "State",
            name: "Carabobo",
          },
        },
        {
          "@type": "Country",
          name: "Venezuela",
        },
      ],
      employee: {
        "@type": "Person",
        name: site.lawyerFull,
        jobTitle: "Abogado",
        worksFor: { "@id": legalServiceId },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${site.siteUrl}/#faq`,
      url: site.siteUrl,
      inLanguage: "es-VE",
      isPartOf: { "@id": websiteId },
      mainEntity: preguntasFrecuentes.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ];
}
