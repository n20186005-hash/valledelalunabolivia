import { absoluteUrl } from "@/site-config";
import places from "./nearby-places.json";
import photos from "./nearby-photos.json";
import ratings from "./nearby-ratings.json";

export const locales = ["es", "en", "zh", "qu"] as const;
export type NearbyLocale = (typeof locales)[number];
export type Place = (typeof places)[number];
export const nearbyPlaces = places;
export const nearbyPhotos: Record<string, { image: string; source: string }> = photos;

export const nearbyRatings: Partial<Record<string, { url: string; rating: number; count: number }>> = ratings;

export function isNearbyLocale(locale: string): locale is NearbyLocale {
  return locales.some((item) => item === locale);
}

export function nearbyPath(locale: NearbyLocale, slug?: string) {
  return `/${locale}/nearby${slug ? `/${slug}` : ""}`;
}

export function nearbyAlternates(slug?: string) {
  return {
    es: absoluteUrl(nearbyPath("es", slug)),
    en: absoluteUrl(nearbyPath("en", slug)),
    "zh-CN": absoluteUrl(nearbyPath("zh", slug)),
    qu: absoluteUrl(nearbyPath("qu", slug)),
    "x-default": absoluteUrl(nearbyPath("es", slug)),
  };
}

export function placeMap(place: Place) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place.name.es}, ${place.area}, La Paz, Bolivia`)}`;
}

export function placeTourism(place: Place) {
  if (place.slug === "museo-nacional-de-arte") return "https://www.museonacionaldearte.gob.bo/";
  if (place.slug === "mallasa-zoologico") return "https://lapaz.bo/turismo/mallasa-bioparque-vesty-pakos/";
  if (place.slug === "musef") return "https://www.musef.gob.bo/contacto";
  if (place.slug === "museo-historia-natural") return "https://mnhn.gob.bo/visitas/";
  if (place.slug === "laikakota") return "https://lapaz.bo/turismo/centro-parque-mirador-laikakota/";
  if (place.slug === "faro-murillo") return "https://lapaz.bo/turismo/cotahuma-faro-murillo/";
  const district: Record<string, string> = {
    Sur: "sur", Mallasa: "mallasa", Miradores: "periferica", Centro: "centro", Cotahuma: "cotahuma",
  };
  return `https://lapaz.bo/turismo/${district[place.zone]}/`;
}
