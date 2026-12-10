import type { NearbyLocale } from "@/lib/nearby";

type LocalQuestion = Record<NearbyLocale, [question: string, answer: string]>;

export const extraNearbyFaq: Partial<Record<string, LocalQuestion>> = {
  "parque-valle-del-sol": {
    es: ["¿Dónde bajo si vengo en coche?", "Pide la entrada del Parque Valle del Sol en la carretera a Río Abajo, frente al Bioparque Vesty Pakos."],
    en: ["Where should I get dropped off?", "Ask for the Valle del Sol Park entrance on the Río Abajo road, opposite Vesty Pakos Biopark."],
    zh: ["坐车到哪里下车？", "请司机沿里奥阿瓦霍公路开到太阳谷公园入口，在韦斯蒂·帕科斯生物公园对面下车。"],
    qu: ["Antawapi hamuspa maypitaq uraykusaq?", "Río Abajo ñanpi, Vesty Pakos bioparquepa chimpampi, Valle del Sol parkipa punkunta maskay."],
  },
  "mirador-mallasilla": {
    es: ["¿Cómo encuentro la subida final?", "Usa Cotapata como referencia y busca la figura blanca en lo alto. Baja por el mismo camino."],
    en: ["How do I find the final climb?", "Use Cotapata as your reference and look for the white figure uphill. Return along the same path."],
    zh: ["最后一段上坡怎么找？", "以科塔帕塔街为参照，辨认坡顶的白色雕像。下山沿原路返回。"],
    qu: ["Qhipa wichayta imaynataq tarisaq?", "Cotapata ñanta maskay, wichaypi yuraq Cristota qhaway. Kikin ñanmanta kutiy."],
  },
  "cementerio-general": {
    es: ["¿Qué estación del teleférico me deja cerca?", "Baja en Cementerio, en la Línea Roja, y continúa a pie hasta la avenida Baptista 1199."],
    en: ["Which cable car station is closest?", "Get off at Cementerio on the Red Line, then walk to Avenida Baptista 1199."],
    zh: ["搭缆车在哪一站下？", "搭红线到公墓站，再步行至巴蒂斯塔大道 1199 号。"],
    qu: ["May teleférico sayanapitaq uraykusaq?", "Puka teleféricopa Cementerio sayananpi uraykuy; Baptista ñan 1199-kama chakillapi puriy."],
  },
  "palacio-quemado": {
    es: ["¿Puedo ver el palacio sin reservar?", "Sí. Desde la plaza Murillo puedes ver la fachada y el balcón central. La visita interior se programa aparte."],
    en: ["Can I see the palace without booking?", "Yes. View the façade and central balcony from Plaza Murillo. Indoor visits are scheduled separately."],
    zh: ["没有预约可以看克马多宫吗？", "可以在穆里略广场看外墙和中央阳台，室内参观另按预约安排。"],
    qu: ["Mana pachata mañakuspa wasita qhawayta atisaqchu?", "Arí. Murillo kanchamanta wasipa uyanta chawpi balcontawan qhaway. Ukhuman yaykuyqa sapan wakichisqa."],
  },
  "calle-sagarnaga": {
    es: ["¿Por dónde empiezo si quiero ver la pendiente completa?", "Empieza en la plaza San Francisco y sube por Sagárnaga hasta el cruce con Linares."],
    en: ["Where should I start to see the full slope?", "Start at Plaza San Francisco and walk up Sagárnaga to the Linares junction."],
    zh: ["想走完整段坡路，从哪里开始？", "从圣方济各广场出发，沿萨加纳加街上行，到利纳雷斯街口。"],
    qu: ["Tukuy wichayta purinaypaq maymanta qallariyman?", "San Francisco kanchamanta qallariy, Sagárnaga ñanta Linares tinkunankama wichariy."],
  },
  "chualluma": {
    es: ["¿El teleférico sustituye el paseo a pie?", "La Línea Roja da una vista del conjunto. Para ver los murales de cerca, recorre a pie las calles y escaleras públicas."],
    en: ["Can I see the murals just by riding the cable car?", "The Red Line gives an overview. To see individual murals up close, take the public streets and steps on foot."],
    zh: ["只坐缆车能看清壁画吗？", "红线适合看街区全景。想看清单幅壁画，要沿公共街道和台阶步行。"],
    qu: ["Teleféricollapichu perqa siq’ikunata qhawasaq?", "Puka teleféricomanta tukuy kitita qhaway. Sapa perqa siq’ita qayllamanta qhawanaykipaq, llapa runapa ñankunanta chakillapi puriy."],
  },
  "parque-urbano-central": {
    es: ["¿Dónde empiezo el paseo si vengo desde Miraflores?", "Usa la entrada de avenida del Ejército y sigue los senderos habilitados hacia las zonas verdes y deportivas."],
    en: ["Where should I start if I come from Miraflores?", "Enter from Avenida del Ejército and follow the open paths toward the green spaces and sports areas."],
    zh: ["从米拉弗洛雷斯过来，从哪里开始逛？", "从军队大道一侧进入，沿开放步道走向绿地和运动区。"],
    qu: ["Mirafloresmanta hamuspa maymanta qallariyman?", "Avenida del Ejército nisqamanta yaykuy. Kichasqa ñankunata q’umir kitikunaman pukllana pampakunaman qatipay."],
  },
};
