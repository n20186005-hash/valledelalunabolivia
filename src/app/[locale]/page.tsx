import { generateSchema } from "../schema";
import HomeClient from "./HomeClient";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSchema(locale)) }} />
      <HomeClient params={params} />
    </>
  );
}
