import { BRAND_CONFIG } from "@/config/brand";
import { CONTACT_CONFIG } from "@/config/contact";
import { FAQS_CONFIG } from "@/config/faqs";

export function JsonLd() {
  const taxiServiceSchema = {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    "name": BRAND_CONFIG.name,
    "legalName": BRAND_CONFIG.legalName,
    "description": BRAND_CONFIG.shortDescription,
    "telephone": CONTACT_CONFIG.phonePrimary,
    "email": CONTACT_CONFIG.email,
    "areaServed": [
      {
        "@type": "AdministrativeArea",
        "name": "Lima",
      },
      {
        "@type": "AdministrativeArea",
        "name": "Callao",
      },
      {
        "@type": "Place",
        "name": "Aeropuerto Internacional Jorge Chávez",
      },
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": CONTACT_CONFIG.address,
      "addressLocality": "Callao",
      "addressRegion": "Lima",
      "addressCountry": "PE",
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "00:00",
      "closes": "23:59",
    },
    "paymentAccepted": "Cash, Credit Card, Yape, Plin, Bank Transfer",
    "priceRange": "$$",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQS_CONFIG.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(taxiServiceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
