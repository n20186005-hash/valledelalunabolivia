import { absoluteUrl } from "@/site-config";
import places from "./nearby-places.json";
import photos from "./nearby-photos.json";
import ratings from "./nearby-ratings.json";
import details from "./nearby-detail.json";

export const locales = ["es", "en", "zh", "qu"] as const;
export type NearbyLocale = (typeof locales)[number];
export type Place = (typeof places)[number];
export const nearbyPlaces = places;
export const nearbyPhotos: Record<string, { image: string; source: string }> = photos;

export const nearbyRatings: Partial<Record<string, { url: string; rating: number; count: number; consultedOn?: string }>> = ratings;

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

export const nearbyDetails: Record<string, { address: string; locality?: string; manager: string; related: string; background: Record<NearbyLocale, string>; focus: Record<NearbyLocale, string>; arrival?: Record<NearbyLocale, string>; advice?: Record<NearbyLocale, string>; form?: Record<NearbyLocale, string>; walk?: Record<NearbyLocale, string>; source?: string }> = details;

export function placeAddress(place: Place) {
  const { address, locality } = nearbyDetails[place.slug];
  return `${address}, ${locality ? locality + ", " : ""}La Paz, Bolivia`;
}

export function placeQuery(place: Place) {
  return `${place.name.es}, ${placeAddress(place)}`;
}

export function placeMap(place: Place) {
  return `https://www.google.com/maps/search/?${new URLSearchParams({ api: "1", query: placeQuery(place) })}`;
}

export function placeDirections(destination: Place, origin?: Place, walking = false) {
  return `https://www.google.com/maps/dir/?${new URLSearchParams({
    api: "1",
    origin: origin ? placeQuery(origin) : "Valle de la Luna, Mallasa, La Paz, Bolivia",
    destination: placeQuery(destination),
    travelmode: walking ? "walking" : "driving",
  })}`;
}

export function placeTourism(place: Place) {
  const source = nearbyDetails[place.slug].source;
  if (source) return source;
  if (place.slug === "valle-de-las-animas") return "https://lapaz.bo/turismo/sur-valle-de-las-animas/";
  if (place.slug === "jardin-japones") return "https://lapaz.bo/turismo/sur-jardin-japones/";
  if (place.slug === "tambo-quirquincho") return "https://lapaz.bo/agendajiwaki/tambo-quirquincho/";
  if (["museo-litoral", "museo-costumbrista", "museo-metales-preciosos", "casa-murillo"].includes(place.slug)) return "https://lapaz.bo/agendajiwaki/contactos/";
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
