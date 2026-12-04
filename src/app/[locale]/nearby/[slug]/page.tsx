import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { visitorPlan } from "@/i18n/nearby-planning";
import { nearbyCopy } from "@/i18n/nearby-copy";
import { isNearbyLocale, nearbyAlternates, nearbyPath, nearbyPhotos, nearbyPlaces, nearbyRatings, placeMap, placeTourism } from "@/lib/nearby";
import { nearbyVisit } from "@/lib/nearby-visit";
import { absoluteUrl } from "@/site-config";
import { Guide, PlaceCards } from "../Guide";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return nearbyPlaces.map(({ slug }) => ({ slug }));
}

async function guideParams({ params }: Props) {
  const { locale, slug } = await params;
  const place = nearbyPlaces.find((entry) => entry.slug === slug);
  if (!isNearbyLocale(locale) || !place) notFound();
  return { locale, place };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { locale, place } = await guideParams(props);
  const title = `${place.name[locale]} · La Paz`;
  const description = place.tip[locale];
  const url = absoluteUrl(nearbyPath(locale, place.slug));
  const photo = nearbyPhotos[place.slug];
  return {
    title, description,
    alternates: { canonical: url, languages: nearbyAlternates(place.slug) },
    openGraph: { title, description, url, images: photo ? [{ url: photo.image, alt: place.name[locale] }] : [] },
    twitter: { card: photo ? "summary_large_image" : "summary", title, description, images: photo ? [photo.image] : [] },
  };
}

export default async function NearbyPlace(props: Props) {
  const { locale, place } = await guideParams(props);
  const t = nearbyCopy[locale];
  const name = place.name[locale];
  const description = place.tip[locale];
  const [arrival, advice, framing] = visitorPlan(place, locale);
  const address = `${place.area}, La Paz, Bolivia`;
  const map = placeMap(place);
  const source = placeTourism(place);
  const visit = nearbyVisit[place.slug]?.[locale];
  const rating = nearbyRatings[place.slug];
  const numberLocale = locale === "qu" ? "es-BO" : locale;
  const reviewCount = { es: "opiniones", en: "reviews", zh: "条评价", qu: "niykuna" };
  const ratingLabel = rating && `${rating.rating.toLocaleString(numberLocale, { minimumFractionDigits: 1 })}/5 · ${rating.count.toLocaleString(numberLocale)} ${reviewCount[locale]} · Tripadvisor`;
  const photo = nearbyPhotos[place.slug];
  const url = absoluteUrl(nearbyPath(locale, place.slug));
  const related = nearbyPlaces.filter((other) => other.slug !== place.slug && other.zone === place.zone);
  related.sort((a, b) => Number(b.area === place.area) - Number(a.area === place.area));
  const answers = [
    address, description, arrival,
    visit ? `${visit.hours} ${visit.tickets}` : t.updates,
    <a href={map} key="reviews">{t.reviews}</a>,
  ];
  const schema = {
    "@context": "https://schema.org", "@type": "TouristAttraction",
    name, description, url, hasMap: map,
    address: { "@type": "PostalAddress", streetAddress: place.area, addressLocality: "La Paz", addressCountry: "BO" },
    ...(photo ? { image: absoluteUrl(photo.image) } : {}),
  };
  return (
    <Guide locale={locale} slug={place.slug} title={name} description={description}
      heroLinks={<>
        <a href={map}>{address} · {t.map}</a>
        {visit && <span>{visit.hours}</span>}
        {rating ? <a href={rating.url}>{ratingLabel}</a> : <a href={map}>{t.reviews}</a>}
      </>}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <section>
        <h2 className="section-title">{t.about}</h2>
        <p>{advice}</p>
      </section>
      <section>
        <h2 className="section-title">{t.info}</h2>
        <dl className="nearby-info">
          {visit?.operator && <div><dt>{t.operator}</dt><dd>{visit.operator}</dd></div>}
          <div><dt>{t.address}</dt><dd>{address}</dd></div>
          <div><dt>{t.hours}</dt><dd>{visit?.hours || <a href={source}>{t.updates}</a>}</dd></div>
          <div><dt>{t.tickets}</dt><dd>{visit?.tickets || <a href={source}>{t.ticketUpdates}</a>}</dd></div>
        </dl>
        <a href={source}>{t.source}</a>
      </section>
      <section>
        <h2 className="section-title">{t.transport}</h2>
        <p>{arrival}</p>
        <p><a href={map}>{t.map}</a></p>
      </section>
      <section>
        <h2 className="section-title">{t.plan}</h2>
        <p>{description}</p>
      </section>
      <section>
        <h2 className="section-title">{t.route}</h2>
        <ol><li>{t.start}</li><li>{description}</li>{related.length > 0 && <li>{t.next}</li>}</ol>
      </section>
      <section>
        <h2 className="section-title">{t.photo}</h2>
        <p>{framing}</p>
        {photo && <p><a href={photo.source}>{t.photoSource}</a></p>}
      </section>
      <section>
        <h2 className="section-title">{t.faq}</h2>
        {t.questions.map((question, index) => (
          <details key={question}><summary>{question}</summary><p>{answers[index]}</p></details>
        ))}
      </section>
      {related.length > 0 && <section>
        <h2 className="section-title">{t.related}</h2>
        <PlaceCards places={related.slice(0, 3)} locale={locale} />
      </section>}
    </Guide>
  );
}
