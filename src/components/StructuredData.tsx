"use client";

import React from "react";
import { useLang } from "@/components/LangProvider";
import type { FAQItem } from "@/i18n/translations";

// 这里只输出 FAQPage。
// TouristAttraction / WebSite 实体统一由 src/app/schema.ts 在 layout 中输出，
// 避免同一景点出现两份互相冲突的 JSON-LD。
export function StructuredData() {
  const { t } = useLang();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": t.faq.items.map((item: FAQItem) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
    />
  );
}
