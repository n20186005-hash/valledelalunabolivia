import type { NearbyLocale } from "./nearby";

type Visit = { hours: string; tickets?: string; operator?: string };
type LocalVisit = Record<NearbyLocale, Visit>;

export const nearbyVisit: Partial<Record<string, LocalVisit>> = {
  "parque-valle-del-sol": {
    es: { hours: "Horario de referencia: 09:00–17:00. Consulta el aviso del parque para el día de visita.", tickets: "Tarifas publicadas: adultos Bs 3,50 y menores Bs 1,50." },
    en: { hours: "Listed hours: 09:00–17:00. Check the park’s notice for the day of your visit.", tickets: "Published prices: adults Bs 3.50 and children Bs 1.50." },
    zh: { hours: "公布时段为 09:00–17:00，出发前查看当日园方公告。", tickets: "公布票价为成人 3.50、儿童 1.50 玻利维亚诺。" },
    qu: { hours: "Qillqasqa pacha: 09:00–17:00. Watukuq punchawpa willakuyninta qhaway.", tickets: "Hatun runakunapaq Bs 3,50, wawakunapaq Bs 1,50." },
  },
  "cementerio-general": {
    es: { hours: "Todos los días 08:00–16:00.", tickets: "Consulta en la entrada las condiciones para recorridos guiados." },
    en: { hours: "Daily 08:00–16:00.", tickets: "Ask at the entrance about arrangements for guided visits." },
    zh: { hours: "每日 08:00–16:00。", tickets: "导览安排可在入口咨询。" },
    qu: { hours: "Sapa punchaw 08:00–16:00.", tickets: "Punkupi pusasqa watukuykunamanta tapuy." },
  },
  "palacio-quemado": {
    es: { hours: "Visita la fachada de día. La visita interior es programada.", tickets: "La vista desde la plaza es gratuita." },
    en: { hours: "See the façade in daylight. Indoor visits are scheduled.", tickets: "Free to view from the square." },
    zh: { hours: "白天适合看外观，室内参观按预约安排。", tickets: "在广场观看外观免费。" },
    qu: { hours: "Punchawpi wasipa uyanta qhaway. Ukhuman yaykuyqa wakichisqa pachallapi.", tickets: "Kanchamanta qhawayqa qullqinnaqmi." },
  },
  "valle-de-las-animas": {
    es: { hours: "Acceso abierto. Planifica la salida antes de las 16:00.", tickets: "Entrada gratuita." },
    en: { hours: "Open access. Plan to leave by 16:00.", tickets: "Free admission." },
    zh: { hours: "对公众开放，建议在 16:00 前离开谷地。", tickets: "免费入场。" },
    qu: { hours: "Yaykuna kichasqa. 16:00 manaraq kaptin lluqsiy.", tickets: "Qullqinnaq yaykuy." },
  },
  "faro-murillo": {
    es: { hours: "Todos los días 07:00–21:00.", tickets: "Entrada Bs 2." },
    en: { hours: "Daily 07:00–21:00.", tickets: "Admission Bs 2." },
    zh: { hours: "每日 07:00–21:00。", tickets: "门票 2 玻利维亚诺。" },
    qu: { hours: "Sapa punchaw 07:00–21:00.", tickets: "Yaykuna qullqi Bs 2." },
  },
  "tambo-quirquincho": {
    es: { hours: "Mar–vie 09:00–12:30 y 14:30–19:00; sáb 09:00–17:00." },
    en: { hours: "Tue–Fri 09:00–12:30 and 14:30–19:00; Sat 09:00–17:00." },
    zh: { hours: "周二至周五 09:00–12:30、14:30–19:00，周六 09:00–17:00。" },
    qu: { hours: "Atipachawmanta ch'askachawkama 09:00–12:30, 14:30–19:00; k'uychichawpi 09:00–17:00." },
  },
  musef: {
    es: { hours: "Lun–vie 08:30–16:30; sáb–dom 09:00–13:00", tickets: "Nacionales y residentes Bs 5; extranjeros Bs 35; menores de 18 años gratis.", operator: "Fundación Cultural del Banco Central de Bolivia" },
    en: { hours: "Mon–Fri 08:30–16:30; Sat–Sun 09:00–13:00", tickets: "Bolivian nationals and residents Bs 5; international visitors Bs 35; under 18 free.", operator: "Cultural Foundation of the Central Bank of Bolivia" },
    zh: { hours: "周一至周五 08:30–16:30，周六及周日 09:00–13:00", tickets: "玻利维亚公民和居民 5 玻利维亚诺，外国游客 35，未满 18 岁免费。", operator: "玻利维亚中央银行文化基金会" },
    qu: { hours: "Killachawmanta ch'askachawkama 08:30–16:30; k'uychichawpi intichawpipas 09:00–13:00", tickets: "Boliviayuqkunapaq Bs 5; hawa suyukunamanta hamuqkunapaq Bs 35; 18 watamanta aswan sullk'akunapaq qullqinnaq.", operator: "Fundación Cultural del Banco Central de Bolivia" },
  },
  "museo-historia-natural": {
    es: { hours: "Lun–sáb 09:00–16:00, excepto feriados.", tickets: "Visitantes extranjeros Bs 12; tarifas nacionales según edad y categoría." },
    en: { hours: "Mon–Sat 09:00–16:00, except public holidays.", tickets: "International visitors Bs 12; domestic rates depend on age and category." },
    zh: { hours: "周一至周六 09:00–16:00，公共假日除外。", tickets: "外国游客 12 玻利维亚诺，本国游客按年龄和类别收费。" },
    qu: { hours: "Killachawmanta k'uychichawkama 09:00–16:00; raymi punchawkunapi wisq'asqa.", tickets: "Hawa suyukunamanta hamuqkunapaq Bs 12; kay suyumanta hamuqkunapaq watankuman hina." },
  },
  "museo-nacional-de-arte": {
    es: { hours: "Lun–vie 08:30–16:30; sáb 09:00–17:00; dom 09:00–13:00.", tickets: "Nacionales Bs 5; extranjeros Bs 35.", operator: "Fundación Cultural del Banco Central de Bolivia" },
    en: { hours: "Mon–Fri 08:30–16:30; Sat 09:00–17:00; Sun 09:00–13:00.", tickets: "Bolivian nationals Bs 5; international visitors Bs 35.", operator: "Cultural Foundation of the Central Bank of Bolivia" },
    zh: { hours: "周一至周五 08:30–16:30，周六 09:00–17:00，周日 09:00–13:00。", tickets: "玻利维亚公民 5 玻利维亚诺，外国游客 35。", operator: "玻利维亚中央银行文化基金会" },
    qu: { hours: "Killachawmanta ch'askachawkama 08:30–16:30; k'uychichawpi 09:00–17:00; intichawpi 09:00–13:00.", tickets: "Boliviamanta runakunapaq Bs 5; hawa suyukunamanta hamuqkunapaq Bs 35.", operator: "Fundación Cultural del Banco Central de Bolivia" },
  },
  "mallasa-zoologico": {
    es: { hours: "Mar–dom 10:00–15:00.", tickets: "Tarifas publicadas de Bs 5 y Bs 10 según edad. Mayores de 60 años gratis.", operator: "Bioparque Municipal Vesty Pakos" },
    en: { hours: "Tue–Sun 10:00–15:00.", tickets: "The published rates are Bs 5 and Bs 10 by age. Over 60s enter free.", operator: "Vesty Pakos Municipal Biopark" },
    zh: { hours: "周二至周日 10:00–15:00。", tickets: "按年龄分为 5 和 10 玻利维亚诺，超过 60 岁免费。", operator: "韦斯蒂·帕科斯市立生物公园" },
    qu: { hours: "Atipachawmanta intichawkama 10:00–15:00.", tickets: "Watankuman hina Bs 5 utaq Bs 10. 60 watamanta aswan machukunapaq qullqinnaq.", operator: "Bioparque Municipal Vesty Pakos" },
  },
  laikakota: {
    es: { hours: "Mar–vie 09:00–18:00; sáb–dom 09:00–18:30.", tickets: "Mayores Bs 3,50; menores Bs 1.", operator: "Gobierno Autónomo Municipal de La Paz" },
    en: { hours: "Tue–Fri 09:00–18:00; Sat–Sun 09:00–18:30.", tickets: "Adults Bs 3.50; children Bs 1.", operator: "Municipal Government of La Paz" },
    zh: { hours: "周二至周五 09:00–18:00，周六及周日 09:00–18:30。", tickets: "成人 3.50 玻利维亚诺，儿童 1。", operator: "拉巴斯市政府" },
    qu: { hours: "Atipachawmanta ch'askachawkama 09:00–18:00; k'uychichawpi intichawpipas 09:00–18:30.", tickets: "Hatun runakunapaq Bs 3,50; wawakunapaq Bs 1.", operator: "Gobierno Autónomo Municipal de La Paz" },
  },
};
