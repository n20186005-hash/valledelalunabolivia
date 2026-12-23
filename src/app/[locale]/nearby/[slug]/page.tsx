import { extraNearbyFaq } from "@/i18n/nearby-extra-faq";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { nearbyEssentials } from "@/i18n/nearby-essentials";
import { visitorPlan } from "@/i18n/nearby-planning";
import { detailCopy, operatorFor } from "@/i18n/nearby-operators";
import { nearbyCopy } from "@/i18n/nearby-copy";
import { plazaMurilloTour } from "@/i18n/plaza-murillo-tour";
import { isNearbyLocale, nearbyAlternates, nearbyDetails, nearbyPath, nearbyPhotos, nearbyPlaces, nearbyRatings, placeAddress, placeDirections, placeMap, placeQuery, placeTourism } from "@/lib/nearby";
import { nearbyVisit } from "@/lib/nearby-visit";
import { absoluteUrl } from "@/site-config";
import { Guide, PlaceCards } from "../Guide";
import styles from "./plaza-murillo-tour.module.css";

const plazaMurilloTourUrl = "https://www.viator.com/en-CA/tours/La-Paz/City-Tour-La-Paz/d5027-149664P2?pid=P00339361&mcid=42383&medium=link&campaign=valledelalunabolivia";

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
  const basics = nearbyEssentials(place, locale);
  const name = place.name[locale];
  const description = place.tip[locale];
  const [defaultArrival, defaultAdvice, defaultFraming] = visitorPlan(place, locale);
  const copy = detailCopy[locale];
  const detail = nearbyDetails[place.slug];
  const operator = operatorFor(detail.manager, locale);
  const arrival = detail.arrival?.[locale] ?? defaultArrival;
  const advice = detail.advice?.[locale] ?? defaultAdvice;
  const framing = detail.arrival ? detail.focus[locale] : defaultFraming;
  const nextPlace = nearbyPlaces.find((entry) => entry.slug === detail.related);
  const onFoot = !["valle-de-las-animas", "muela-del-diablo", "jardin-japones", "killi-killi", "faro-murillo", "mallasa-zoologico", "chualluma", "parque-bartolina-sisa", "sendero-del-aguila", "parque-las-cholas", "laguna-pacajes", "mirador-alto-seguencoma", "mirador-jacha-kollo", "penones-aranjuez"].includes(place.slug);
  const nextRoute = nextPlace ? placeDirections(nextPlace, place, onFoot) : null;
  const nextLink = nextPlace && <Link key={nextPlace.slug} href={nearbyPath(locale, nextPlace.slug)}>{nextPlace.name[locale]}</Link>;
  const address = placeAddress(place);
  const map = placeMap(place);
  const source = placeTourism(place);
  const visit = nearbyVisit[place.slug]?.[locale];
  const manager = visit?.operator ?? operator.text;
  const hours = visit?.hours ?? basics.hours;
  const tickets = visit?.tickets ?? basics.tickets;
  const admissionInfo = !visit?.tickets && basics.linkAdmission ? <a href={source}>{tickets}</a> : tickets;
  const rating = nearbyRatings[place.slug];
  const numberLocale = locale === "qu" ? "es-BO" : locale;
  const reviewCount = { es: "opiniones", en: "reviews", zh: "条评价", qu: "niykuna" };
  const ratingLabel = rating && `${rating.rating.toLocaleString(numberLocale, { minimumFractionDigits: 1 })}/5 · ${rating.count.toLocaleString(numberLocale)} ${reviewCount[locale]} · Tripadvisor`;
  const ratingChecked = {
    es: "Consulta", en: "Accessed", zh: "查阅于", qu: "Qhawasqa",
  };
  const photo = nearbyPhotos[place.slug];
  const url = absoluteUrl(nearbyPath(locale, place.slug));
  const related = nearbyPlaces.filter((other) => other.slug !== place.slug && other.zone === place.zone);
  related.sort((a, b) => Number(b.area === place.area) - Number(a.area === place.area));
  const questions = [...t.questions, copy.combine, copy.landmark, basics.label("durationQuestion"), basics.label("practicalQuestion"), basics.label("stayQuestion")];
  const answers = [
    address, detail.focus[locale], <span key="arrival">{arrival} <a href={placeDirections(place)}>{copy.directions}</a></span>,
    <span key="hours">{hours} {admissionInfo}</span>,
    rating ? <a key="reviews" href={rating.url}>{ratingLabel}</a> : <a key="reviews" href={map}>{t.reviews}</a>,
    nextLink, <a key="map" href={map}>{placeQuery(place)}</a>,
    basics.time, basics.practice, basics.stay,
  ];
  const extraFaq = extraNearbyFaq[place.slug]?.[locale];
  if (extraFaq) {
    questions.push(extraFaq[0]);
    answers.push(extraFaq[1]);
  }
  const tour = place.slug === "plaza-murillo" ? plazaMurilloTour[locale] : null;
  for (const [question, answer] of tour?.faq ?? []) {
    questions.push(question);
    answers.push(answer);
  }
  const schema = {
    "@context": "https://schema.org", "@type": "TouristAttraction",
    name, description, url, hasMap: map,
    address: { "@type": "PostalAddress", streetAddress: detail.address, addressLocality: detail.locality ?? "La Paz", addressCountry: "BO" },
    ...(photo ? { image: absoluteUrl(photo.image) } : {}),
  };
  return (
    <Guide locale={locale} slug={place.slug} title={name} description={description}
      heroLinks={<>
        <a href={map}>{copy.map} · {address}</a>
        <a href="#opening-hours">{hours}</a>
        {rating ? <a href={rating.url}>{ratingLabel}</a> : <a href={map}>{t.reviews}</a>}
      </>}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      {tour && (
        <section className={`nearby-info ${styles.tour}`} aria-labelledby="plaza-murillo-tour">
          <h2 id="plaza-murillo-tour" className="section-title">{tour.title}</h2>
          <p>{tour.itinerary}</p>
          <p><strong>{tour.independent}</strong></p>
          <p id="plaza-murillo-disclosure" className={styles.disclosure}>{tour.disclosure}</p>
          <a className={styles.action} href={plazaMurilloTourUrl} rel="sponsored"
            aria-describedby="plaza-murillo-disclosure">{tour.action}</a>
          <p><a href="https://www.viator.com/support/privacyPolicy">{tour.privacy}</a></p>
        </section>
      )}
      <section className="nearby-info" aria-labelledby="nearby-management">
        <h2 id="nearby-management" className="section-title">{copy.about} {name}</h2>
        <p><strong>{copy.manager}</strong> · {manager}</p>
        {visit?.operator && <p>{operator.text}</p>}
        <p>{detail.background[locale]}</p>
        <p><a href={detail.manager === "civic" || place.slug === "museo-nacional-de-arte" ? source : operator.source}>{t.source}</a></p>
      </section>
      <section>
        <h2 className="section-title">{basics.label("explore")}</h2>
        <p>{description}</p>
        <p>{arrival}</p>
      </section>
      <section>
        <h2 className="section-title">{t.plan}</h2>
        <p>{advice}</p>
        <p><strong>{basics.label("stop")}</strong> · {basics.time}</p>
      </section>
      <section>
        <h2 className="section-title">{basics.label("see")}</h2>
        <p>{detail.focus[locale]}</p>
      </section>
      <section>
        <h2 className="section-title">{t.info}</h2>
        <dl className="nearby-info">
          <div><dt>{basics.label("type")}</dt><dd>{basics.kind}</dd></div>
          <div><dt>{basics.label("locality")}</dt><dd>{detail.locality ? `${detail.locality}, La Paz, Bolivia` : "La Paz, Bolivia"}</dd></div>
          <div><dt>{t.address}</dt><dd>{address}</dd></div>
          <div><dt>{copy.manager}</dt><dd>{manager}</dd></div>
          <div><dt>{t.hours}</dt><dd>{hours}</dd></div>
          <div><dt>{t.tickets}</dt><dd>{admissionInfo}</dd></div>
          <div><dt>{basics.label("stop")}</dt><dd>{basics.time}</dd></div>
          <div><dt>{copy.reviews}</dt><dd><a href={rating?.url || map}>{ratingLabel || t.reviews}</a></dd></div>
        </dl>
        <a href={source}>{t.source}</a>
      </section>
      <section id="opening-hours">
        <h2 className="section-title">{t.hours}</h2>
        <p>{hours}</p>
        <a href={source}>{t.source}</a>
      </section>
      <section>
        <h2 className="section-title">{t.tickets}</h2>
        <p>{admissionInfo}</p>
      </section>
      <section>
        <h2 className="section-title">{t.transport}</h2>
        <p>{arrival}</p>
        <p><a href={placeDirections(place)}>{copy.directions}</a> · <a href={map}>{copy.map}</a></p>
      </section>
      <section>
        <h2 className="section-title">{copy.highlights}</h2>
        <h3>{basics.label("history")}</h3>
        <p>{detail.background[locale]}</p>
        <h3>{basics.label("form")}</h3>
        <p>{detail.form?.[locale] ?? detail.focus[locale]}</p>
        <h3>{basics.label("experience")}</h3>
        <p>{description}</p>
      </section>
      <section>
        <h2 className="section-title">{t.route}</h2>
        <ol>
          <li><a href={map}>{detail.address}</a></li>
          <li>{detail.walk?.[locale] ?? detail.focus[locale]}</li>
          {nextRoute && <li>{copy.continue} {nextLink}. <a href={nextRoute}>{onFoot ? copy.walk : copy.transfer}</a></li>}
        </ol>
      </section>
      <section>
        <h2 className="section-title">{basics.label("practice")}</h2>
        <p>{basics.practice}</p>
      </section>
      <section>
        <h2 className="section-title">{copy.photo}</h2>
        <p>{framing}</p>
        {photo && <p><a href={photo.source}>{t.photoSource}</a></p>}
      </section>
      <section>
        <h2 className="section-title">{basics.label("stay")}</h2>
        <p>{basics.stay}</p>
      </section>
      <section>
        <h2 className="section-title">{copy.reviews}</h2>
        <p><a href={rating?.url || map}>{ratingLabel || t.reviews}</a>{rating?.consultedOn && <> · {ratingChecked[locale]} {rating.consultedOn}</>}</p>
      </section>
      <section>
        <h2 className="section-title">{t.faq}</h2>
        {questions.map((question, index) => (
          <details key={question}><summary>{question}</summary><p>{answers[index]}</p></details>
        ))}
      </section>
      <section>
        <h2 className="section-title">{basics.label("navigation")}</h2>
        <address>{address}</address>
        <p><a href={map}>{copy.map}</a> · <a href={placeDirections(place)}>{copy.directions}</a></p>
      </section>
      {related.length > 0 && <section>
        <h2 className="section-title">{t.related}</h2>
        <PlaceCards places={related.slice(0, 3)} locale={locale} />
      </section>}
    </Guide>
  );
}
