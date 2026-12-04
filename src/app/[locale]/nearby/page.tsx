import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { nearbyCopy } from "@/i18n/nearby-copy";
import { isNearbyLocale, nearbyAlternates, nearbyPath, nearbyPlaces } from "@/lib/nearby";
import { absoluteUrl } from "@/site-config";
import { Guide, PlaceCards } from "./Guide";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isNearbyLocale(locale)) notFound();
  const t = nearbyCopy[locale];
  const url = absoluteUrl(nearbyPath(locale));
  return {
    title: t.index, description: t.intro,
    alternates: { canonical: url, languages: nearbyAlternates() },
    openGraph: { title: t.index, description: t.intro, url },
    twitter: { card: "summary", title: t.index, description: t.intro },
  };
}

export default async function NearbyIndex({ params }: Props) {
  const { locale } = await params;
  if (!isNearbyLocale(locale)) notFound();
  const t = nearbyCopy[locale];
  const groups = [
    { zones: ["Mallasa", "Sur"], name: { es: "Mallasa y el sur", en: "Mallasa and southern La Paz", zh: "马亚萨与拉巴斯南部", qu: "Mallasa, La Pazpa uraynin" } },
    { zones: ["Centro"], name: { es: "Centro histórico y Miraflores", en: "Historic centre and Miraflores", zh: "老城与米拉弗洛雷斯", qu: "Ñawpa llaqta chawpi, Miraflores" } },
    { zones: ["Cotahuma", "Miradores"], name: { es: "Sopocachi y miradores", en: "Sopocachi and lookouts", zh: "索波卡奇与城市观景台", qu: "Sopocachi, qhawanakuna" } },
  ];
  return (
    <Guide locale={locale} title={t.index} description={t.intro}>
      {groups.map((group) => (
        <section key={group.name.es}>
          <h2 className="section-title">{group.name[locale]}</h2>
          <PlaceCards places={nearbyPlaces.filter((place) => group.zones.includes(place.zone))} locale={locale} />
        </section>
      ))}
    </Guide>
  );
}
