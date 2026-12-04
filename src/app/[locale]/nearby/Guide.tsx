import Link from "next/link";
import type { ReactNode } from "react";
import { nearbyCopy } from "@/i18n/nearby-copy";
import { translations } from "@/i18n/translations";
import { locales, nearbyPath, nearbyPhotos, type NearbyLocale, type Place } from "@/lib/nearby";
import "./guide.css";

export function Guide({ locale, slug, title, description, heroLinks, children }: {
  locale: NearbyLocale;
  slug?: string;
  title: string;
  description: string;
  heroLinks?: ReactNode;
  children: ReactNode;
}) {
  const t = nearbyCopy[locale];
  const photo = slug ? nearbyPhotos[slug] : undefined;
  const legal = {
    es: ["Privacidad", "Términos", "Preferencias de cookies"],
    en: ["Privacy Policy", "Terms of Service", "Cookie Settings"],
    zh: ["隐私政策", "使用条款", "Cookie 设置"],
    qu: ["Sapa runapa willaynin", "Kamachiykuna", "Cookie akllay"],
  };
  return (
    <div className="nearby-guide">
      <nav className="site-nav scrolled">
        <Link href={`/${locale}`}>{t.home}</Link>
        <div className="lang-switcher">
          {locales.map((language) => (
            <Link className={`lang-btn ${language === locale ? "active" : ""}`} key={language}
              href={nearbyPath(language, slug)} hrefLang={language}
              aria-current={language === locale ? "page" : undefined}>
              {language === "zh" ? "中文" : language.toUpperCase()}
            </Link>
          ))}
        </div>
      </nav>
      <main>
        <header className="nearby-hero">
          {photo && <div className="nearby-hero-image" style={{ backgroundImage: `url("${photo.image}")` }} />}
          <div className="nearby-hero-body">
            <p className="hero-tagline">La Paz · Bolivia</p>
            <h1 className="hero-title">{title}</h1>
            <p>{description}</p>
            {heroLinks && <div className="nearby-hero-links">{heroLinks}</div>}
          </div>
        </header>
        <div className="section nearby-content">
          {slug && <Link href={nearbyPath(locale)}>← {t.index}</Link>}
          {children}
        </div>
      </main>
      <footer className="site-footer">
        <Link href={`/${locale}`}>{t.home}</Link>
        <div className="nearby-legal">
          {["/privacy", "/terms", "/cookies"].map((href, index) => (
            <Link key={href} href={href}>{legal[locale][index]}</Link>
          ))}
        </div>
        <p className="footer-text">{translations[locale].footer.text}</p>
      </footer>
    </div>
  );
}

export function PlaceCards({ places, locale }: { places: Place[]; locale: NearbyLocale }) {
  return (
    <ul className="nearby-grid">
      {places.map((place) => (
        <li key={place.slug}>
          <Link href={nearbyPath(locale, place.slug)}>{place.name[locale]}</Link>
          <small>{place.area}</small>
          <p>{place.tip[locale]}</p>
        </li>
      ))}
    </ul>
  );
}
