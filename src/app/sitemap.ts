import type { MetadataRoute } from "next";
import { locales, nearbyAlternates, nearbyPath, nearbyPlaces } from "@/lib/nearby";
import { absoluteUrl } from "@/site-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const homeAlternates = { languages: {
    es: absoluteUrl("/es"), en: absoluteUrl("/en"), zh: absoluteUrl("/zh"), qu: absoluteUrl("/qu"),
    "x-default": absoluteUrl("/es"),
  } };
  return locales.flatMap((locale) => [
    { url: absoluteUrl(`/${locale}`), alternates: homeAlternates },
    { url: absoluteUrl(nearbyPath(locale)), alternates: { languages: nearbyAlternates() } },
    ...nearbyPlaces.map(({ slug }) => ({
      url: absoluteUrl(nearbyPath(locale, slug)), alternates: { languages: nearbyAlternates(slug) },
    })),
  ]);
}
