import { Helmet } from "react-helmet-async";
import { useContext } from "react";

import { LanguageContext } from "../../i18n/LanguageContext";

export default function SEO() {
  const { lang, t } = useContext(LanguageContext);

  const isUA = lang === "ua";

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "POLYFORGE",
    description: t.seo.description,
  };

  return (
    <Helmet>
      {/* Basic SEO */}

      <title>{t.seo.title}</title>

      <meta name="description" content={t.seo.description} />

      <meta name="robots" content="index, follow" />

      {/* Language */}

      <html lang={isUA ? "uk" : "en"} />

      {/* Open Graph */}

      <meta property="og:type" content="website" />

      <meta property="og:title" content={t.seo.ogTitle} />

      <meta property="og:description" content={t.seo.ogDescription} />

      <meta property="og:locale" content={isUA ? "uk_UA" : "en_US"} />

      {/* Twitter / X */}

      <meta name="twitter:card" content="summary_large_image" />

      <meta name="twitter:title" content={t.seo.ogTitle} />

      <meta name="twitter:description" content={t.seo.ogDescription} />

      {/* JSON-LD */}

      <script type="application/ld+json">
        {JSON.stringify(organizationSchema)}
      </script>
    </Helmet>
  );
}
