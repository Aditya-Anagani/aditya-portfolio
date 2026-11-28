import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

import { siteConfig } from "../data/siteConfig";

export default function PageSEO({
  title,
  description,
  path,
  image,
  structuredData,
}) {
  const location = useLocation();

  const baseUrl = (
    import.meta.env.VITE_SITE_URL ||
    window.location.origin
  ).replace(/\/$/, "");

  const currentPath = path || location.pathname;

  const canonicalUrl = `${baseUrl}${currentPath}`;

  const imageUrl = image
    ? image.startsWith("http")
      ? image
      : `${baseUrl}${image}`
    : null;

  return (
    <Helmet>
      <title>{title}</title>

      <meta name="description" content={description} />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteConfig.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />

      {imageUrl && (
        <meta property="og:image" content={imageUrl} />
      )}

      <meta
        name="twitter:card"
        content={imageUrl ? "summary_large_image" : "summary"}
      />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />

      {imageUrl && (
        <meta name="twitter:image" content={imageUrl} />
      )}

      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
}