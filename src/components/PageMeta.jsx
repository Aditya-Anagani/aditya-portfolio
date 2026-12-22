import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { siteConfig } from "../data/siteConfig.js";

function upsertMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!content) {
    element?.remove();
    return;
  }
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

export default function PageMeta({
  title,
  description,
  path,
  image,
  structuredData,
  noIndex = false,
}) {
  const location = useLocation();

  useEffect(() => {
    const configuredSiteUrl = import.meta.env.VITE_SITE_URL || siteConfig.siteUrl;
    const siteUrl = configuredSiteUrl.includes("YOUR_DOMAIN")
      ? window.location.origin
      : configuredSiteUrl.replace(/\/$/, "");
    const routePath = path || location.pathname;
    const canonicalUrl = `${siteUrl}${routePath}`;
    const imageUrl = image
      ? image.startsWith("http")
        ? image
        : `${siteUrl}${image.startsWith("/") ? image : `/${image}`}`
      : "";

    document.title = title;

    upsertMeta("name", "description", description);
    upsertMeta("name", "robots", noIndex ? "noindex, follow" : "index, follow");
    upsertMeta("property", "og:type", "website");
    upsertMeta("property", "og:site_name", siteConfig.name);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("property", "og:image", imageUrl);
    upsertMeta("name", "twitter:card", imageUrl ? "summary_large_image" : "summary");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", imageUrl);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    const schemaId = "page-structured-data";
    let schema = document.getElementById(schemaId);
    if (structuredData) {
      if (!schema) {
        schema = document.createElement("script");
        schema.id = schemaId;
        schema.type = "application/ld+json";
        document.head.appendChild(schema);
      }
      schema.textContent = JSON.stringify(structuredData);
    } else {
      schema?.remove();
    }
  }, [title, description, path, image, structuredData, noIndex, location.pathname]);

  return null;
}
