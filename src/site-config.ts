export const DOMAIN_NAME = process.env.CURRENT_SITE_DOMAIN || "valledelalunabolivia.com";
export const ATTRACTION_FULL_NAME = "Valle de la Luna";
export const ATTRACTION_SHORT_NAME = "Moon Valley";
export const ATTRACTION_NAME_ZH = "月亮谷";
export const CITY_NAME = "La Paz";
export const STATE_PROVINCE = "La Paz";
export const COUNTRY_NAME = "Bolivia";
export const COUNTRY_CODE_2LETTER = "BO";
export const POSTAL_CODE = "0201";
export const STREET_ADDRESS = "CWM4+3C4";
export const TELEPHONE = "+59178937547";
export const LATITUDE = -16.5673;
export const LONGITUDE = -68.0939;
export const MAPS_SHARE_URL = "https://maps.app.goo.gl/5qCYWLKm9uo4G8Jh9";
export const NEARBY_LANDMARK_1 = "Valle de las Animas";
export const NEARBY_LANDMARK_2 = "Mallasa District";
export const GOVT_TOURISM_URL = "https://visitbolivia.produccion.gob.bo/lugar/21";
export const GA4_MEASUREMENT_ID = "G-HXM22WWPKP";
export const HERO_IMAGE = "/images/hero.jpg";
export const OG_IMAGE = "/images/og-image.jpg";
export const MAPS_EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6840524.479155584!2d-69.15696515582029!3d-19.722054471374026!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1" +
  "!3m3!1m2!1s0x915f26d859646023%3A0xe5ce84af268e7da5!2z5pyI5Lqu6LC3!5e1!3m2!1szh-CN!2s!4v1789006399131!5m2!1szh-CN!2s";
export const BASE_URL = "https://" + DOMAIN_NAME;
export function absoluteUrl(path = "/"): string {
  return new URL(path, BASE_URL + "/").toString();
}
