"use client";

import { useLang } from "@/components/LangProvider";

const weatherLinkCopy = {
  es: ["Clima en La Paz", "Consulta el pronóstico de SENAMHI Bolivia"],
  en: ["Weather in La Paz", "Check the forecast from Bolivia’s SENAMHI"],
  zh: ["拉巴斯天气", "查看玻利维亚国家气象局（SENAMHI）预报"],
  qu: ["La Pazpi pacha", "SENAMHI Bolivia nisqapi pachamanta willayta qhaway"],
};

export function WeatherWidget() {
  const { locale } = useLang();
  const [title, link] = weatherLinkCopy[locale];

  return (
    <div className="bring-section" style={{ marginTop: "2rem" }}>
      <h3 className="bring-title">{title}</h3>
      <a href="https://sena.senamhi.gob.bo/" style={{ textDecoration: "underline" }}>{link}</a>
    </div>
  );
}
