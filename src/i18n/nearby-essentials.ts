import type { NearbyLocale, Place } from "@/lib/nearby";

type Words = [es: string, en: string, zh: string, qu: string];
const position = { es: 0, en: 1, zh: 2, qu: 3 } as const;

const sections = {
  explore: ["Explora el lugar", "Explore the site", "探索景点", "Kitita riqsiy"],
  type: ["Tipo de lugar", "Type of site", "景点类型", "Ima laya kiti"],
  locality: ["Ciudad y país", "City and country", "城市与国家", "Llaqta, suyu"],
  stop: ["Tiempo sugerido", "Suggested visit length", "建议停留", "Suyana pacha"],
  see: ["Puntos destacados", "Highlights", "景点特色", "Aswan qhawana imakuna"],
  history: ["Historia", "History", "历史背景", "Ñawpa kawsay"],
  form: ["Qué observar", "What to look for", "建筑或景观细节", "Qhawana imakuna"],
  experience: ["Experiencia principal", "Main experience", "核心体验", "Hatun ruwana"],
  practice: ["Consejos en el lugar", "Tips on site", "游览须知", "Kitipi yuyarina"],
  stay: ["Dónde alojarse", "Where to stay", "住宿建议", "Maypi samana"],
  navigation: ["Dirección y mapa", "Address and map", "交通指南与地图", "Kiti, suyu siq'i"],
  venue: ["Programación y entradas", "Programme and tickets", "场次与购票", "Rikuchiy, yaykuna qullqi"],
  durationQuestion: ["¿Cuánto tiempo le dedico?", "How much time should I allow?", "留多久合适？", "Hayk'a pachata saqisaq?"],
  practicalQuestion: ["¿Qué debo tener en cuenta durante la visita?", "What should I keep in mind on site?", "现场游览要注意什么？", "Kitipi imataq yuyarinay?"],
  stayQuestion: ["¿En qué zona conviene alojarse?", "Which area makes a good base?", "住在哪个区域方便？", "May kitipi samanay allin?"],
} satisfies Record<string, Words>;

type Profile = { type: Words; time: string; practice: Words; hours: Words; tickets: Words };

const outdoor: Words = ["Visita de día para orientarte y encuadrar mejor.", "Visit in daylight for easier orientation and better views.", "推荐白天到访，方便辨认道路和取景。", "Punchawpi hamuy, ñanta rikunaykipaq."];
const notice: Words = ["Consulta los horarios de visita del recinto.", "See the venue’s visiting hours.", "参观时段见场馆公告。", "Museopa kichana pachanta qhaway."];
const admission: Words = ["Consulta las entradas en el recinto.", "Check admission at the venue.", "入场费用见场馆公告。", "Yaykuna qullqita kitipi tapuy."];
const free: Words = ["Paseo exterior gratuito.", "Free to explore outdoors.", "室外公共区域免费。", "Hawapi puriyqa qullqinnaqmi."];
const eventHours: Words = ["El acceso al interior sigue la programación de actos.", "Indoor access follows the event schedule.", "室内按活动场次开放。", "Ukhuman yaykuyqa rikuchiy pachaman hina."];
const eventTickets: Words = ["La entrada se compra para la función o el partido elegido.", "Buy admission for the performance or match you choose.", "室内活动按演出或赛事场次购票。", "Akllasqayki rikuchiy utaq pukllaypaq yaykuna qullqita quy."];

const profiles = {
  cemetery: {
    type: ["Cementerio y patrimonio funerario", "Cemetery and funerary heritage", "公墓与陵墓建筑", "Aya p’ampana, ñawpa aya wasikuna"],
    time: "45–60",
    practice: ["Deja paso a las familias y evita fotografiar ceremonias.", "Give visiting families space and avoid photographing ceremonies.", "给祭扫家属留出通道，避免拍摄仪式。", "Watukuq ayllukunata ama hark’aychu; ayapa ruwayninta ama siq’iychu."],
    hours: notice, tickets: admission,
  },
  palace: {
    type: ["Palacio de gobierno histórico", "Historic government palace", "历史政府宫", "Ñawpa kamachiy wasi"],
    time: "15–30",
    practice: ["Observa el exterior desde la plaza y deja despejados los accesos.", "View the exterior from the square and keep entrances clear.", "在广场看外观，给宫门出入口留出通道。", "Kanchamanta wasipa uyanta qhaway; punkukunata kichasqata saqiy."],
    hours: eventHours, tickets: eventTickets,
  },
  hillside: {
    type: ["Mirador en ladera", "Hillside viewpoint", "山坡观景台", "Qhatapi qhawana"],
    time: "45–75",
    practice: ["Vuelve por el camino de subida y evita cruzar por tierra suelta.", "Retrace the uphill path and avoid shortcuts over loose ground.", "沿原上坡路返回，避免从松土坡抄近路。", "Kikin wichay ñanmanta kutiy; t’iwu allpata ama chimpaychu."],
    hours: outdoor, tickets: admission,
  },
  trail: {
    type: ["Paisaje natural y sendero", "Natural landscape and trail", "自然地貌与步道", "Sallqa pacha, purina ñan"],
    time: "90–150",
    practice: ["Lleva agua y calzado de suela firme. Acuerda el regreso antes de entrar y conserva tiempo suficiente para la vuelta por el mismo acceso.", "Bring water and shoes with good grip. Arrange the return before setting out and leave enough daylight to retrace the approach.", "带饮水和抓地力好的鞋。入谷前约好回程，并给原路折返预留白昼时间。", "Unuta, allpa hap'iq usutata apay. Manaraq yaykuspa kutinaykita wakichiy; kikin ñanmanta punchawllapi kutiy."],
    hours: outdoor, tickets: admission,
  },
  garden: {
    type: ["Parque o jardín", "Park or garden", "公园或园林", "Parki utaq t'ika kancha"],
    time: "30–60",
    practice: ["Sigue el sendero alrededor del agua y deja los pasos estrechos libres al parar para una foto.", "Stay on the path around the water and keep narrow sections clear when taking photos.", "沿水边步道走，在窄处拍照时给其他游客留出通道。", "Unupa qayllanpi ñanta qatipay; rikch'ay ruraspa k'iti ñanta kichasqata saqiy."],
    hours: notice, tickets: admission,
  },
  museum: {
    type: ["Museo y salas de exposición", "Museum and exhibition galleries", "博物馆与展厅", "Museo, rikuchina wasikuna"],
    time: "45–75",
    practice: ["Empieza por la colección principal y guarda tiempo para las salas pequeñas. Pregunta en recepción antes de fotografiar vitrinas.", "Start with the main collection and save time for smaller galleries. Ask at reception before photographing display cases.", "先看主展，再给小展厅留时间。拍展柜前先问前台。", "Ñawpaqta hatun huñuta qhaway, huch'uy rikuchinakunapaq pachata saqiy. Vitrinata manaraq rikch'ayta ruraspa tapuy."],
    hours: notice, tickets: admission,
  },
  square: {
    type: ["Espacio público urbano", "Public urban space", "城市公共空间", "Llapa runapaq llaqta kiti"],
    time: "20–40",
    practice: ["Recorre primero el perímetro para ubicar las fachadas y los cruces. Si hay un acto, deja despejados los accesos.", "Walk the perimeter first to locate façades and crossings. Keep entrances clear during public events.", "先沿外围找建筑立面和过街点。广场有活动时，给出入口留出通道。", "Ñawpaqta muyuriq ñanta puriy, wasikunapa uyanta chimpanakunata riqsinaykipaq. Huñunakuy kaptin punkukunata kichasqata saqiy."],
    hours: outdoor, tickets: free,
  },
  church: {
    type: ["Templo católico y patrimonio arquitectónico", "Catholic church and architectural heritage", "天主教堂与建筑遗产", "Católico iglesia, ñawpa wasi"],
    time: "20–40",
    practice: ["Empieza por la portada. En el interior guarda silencio durante el culto y pregunta antes de fotografiar.", "Start at the main doorway. Inside, keep quiet during worship and ask before taking photos.", "先看正门石雕。礼拜时在室内保持安静，拍照前先询问。", "Hatun punkumanta qallariy. Misa kaptin ch'inlla kay; rikch'ayta manaraq ruraspa tapuy."],
    hours: ["El interior sigue los horarios litúrgicos del templo.", "Interior access follows the church’s service times.", "室内参观按堂区礼仪时段安排。", "Ukhuman yaykuyqa misapa pachanman hina."],
    tickets: free,
  },
  market: {
    type: ["Mercado y comercio local", "Market and local shops", "市场与本地商铺", "Llaqtapa qhatun"],
    time: "30–60",
    practice: ["Pregunta antes de fotografiar los puestos y deja libre el pasillo mientras comparas productos.", "Ask before photographing stalls and keep the aisle clear while comparing goods.", "拍摊位前先征得同意。挑东西时靠边站，把过道留给来往的人。", "Qhatuta manaraq rikch'ayta ruraspa tapuy. Imakunata tupachispa ñanta kichasqata saqiy."],
    hours: ["Cada puesto trabaja con su propio horario. Visita durante el día.", "Individual stalls set their own hours. Plan a daytime visit.", "摊位各有营业时段，推荐白天到访。", "Sapa qhatuq kichana pachanta akllan. Punchawpi hamuy."],
    tickets: ["Paga únicamente por lo que compres o consumas.", "Pay for what you buy or order.", "购物或用餐按各商户标价付费。", "Rantisqaykillapaq qullqita quy."],
  },
  lookout: {
    type: ["Mirador urbano", "Urban viewpoint", "城市观景台", "Llaqtapa qhawanan"],
    time: "25–45",
    practice: ["Usa la plataforma y quédate del lado interior de la baranda. Elige el regreso antes de que baje la luz.", "Use the viewing platform and stay inside the railing. Decide how to return before the light fades.", "在观景平台栏杆内侧取景，趁天亮规划返程。", "Qhawana patapi sayay; hark'anapa ukhunpi kay. Manaraq tutayaptin kutinaykita akllay."],
    hours: outdoor, tickets: admission,
  },
  events: {
    type: ["Recinto de espectáculos", "Event venue", "演出或赛事场馆", "Rikuchiy utaq pukllay wasi"],
    time: "15–30",
    practice: ["Si tienes entrada, mira el acceso y la hora de apertura indicados en el billete. Deja tiempo para el control de entrada.", "If you have a ticket, check the gate and opening time shown on it. Allow time for entry checks.", "持票入场时先看票面入口和开放时间，给检票留出余量。", "Ticketniyuq kaspayki, punkuta kichana pachata ima qhaway. Yaykunaykipaq pachata saqiy."],
    hours: eventHours, tickets: eventTickets,
  },
  biopark: {
    type: ["Bioparque de fauna silvestre", "Wildlife biopark", "野生动物生物公园", "Sallqa uywakunapa parkin"],
    time: "60–90",
    practice: ["Sigue los circuitos habilitados y observa en silencio. Conserva la distancia indicada y deja que el equipo del parque alimente a los animales.", "Follow marked routes and observe quietly. Keep the posted distance and leave feeding to park staff.", "沿开放路线轻声参观，遵守标示距离，喂食由园方负责。", "Señalyuq ñankunata puriy, ch'inlla qhaway. Killkapi nisqa karuta saqiy; uywakunata parque llamk'aqkuna mikuchinku."],
    hours: notice, tickets: admission,
  },
} satisfies Record<string, Profile>;

const trails = new Set(["valle-de-las-animas", "muela-del-diablo", "sendero-del-aguila", "bosquecillo-auquisamana", "bosque-bolognia", "penones-aranjuez", "laguna-pacajes"]);
const gardens = new Set(["jardin-japones", "laguna-cota-cota", "parque-valle-del-sol", "parque-urbano-central", "parque-bartolina-sisa", "parque-las-cholas", "parque-gimnasio-achumani", "jardin-botanico"]);
const lookouts = new Set(["killi-killi", "el-monticulo", "laikakota", "faro-murillo", "mirador-alto-seguencoma", "mirador-jacha-kollo"]);
const churches = new Set(["catedral-metropolitana", "basilica-san-francisco", "iglesia-santo-domingo", "iglesia-san-miguel-calacoto", "iglesia-san-pedro", "iglesia-san-agustin"]);

export function nearbyEssentials(place: Place, locale: NearbyLocale) {
  const p = position[locale];
  const slug = place.slug;
  const theatreOrStadium = ["teatro-municipal", "estadio-hernando-siles"].includes(slug);
  const profile = trails.has(slug) ? profiles.trail
    : gardens.has(slug) ? profiles.garden
    : lookouts.has(slug) ? profiles.lookout
    : slug === "mirador-mallasilla" ? profiles.hillside
    : slug === "cementerio-general" ? profiles.cemetery
    : slug === "palacio-quemado" ? profiles.palace
    : churches.has(slug) ? profiles.church
    : theatreOrStadium ? profiles.events
    : slug === "mallasa-zoologico" ? profiles.biopark
    : slug.startsWith("mercado-") ? profiles.market
    : slug.startsWith("museo-") || ["musef", "tambo-quirquincho", "casa-murillo", "munarq", "pipiripi", "casa-museo-solon"].includes(slug) ? profiles.museum
    : profiles.square;
  const stay: Words = place.zone === "Sur" || place.zone === "Mallasa"
    ? ["Calacoto o San Miguel son buenas bases para agrupar esta visita con Mallasa y Cota Cota. Elige alojamiento con acceso sencillo a un punto de recogida.", "Use Calacoto or San Miguel as a base for combining this visit with Mallasa and Cota Cota. Look for lodging with an easy pickup point.", "想把这里和马亚萨、科塔科塔排在同一天，可以住卡拉科托或圣米格尔，优先选门口方便上车的住处。", "Calacoto utaq San Miguelpi samay; chaymanta Mallasa Cota Cotawan kuska watukuy. Antawaman facil siqana samana wasita akllay."]
    : place.zone === "Cotahuma" || place.zone === "Miradores"
      ? ["Sopocachi sirve de base para visitas de barrio y miradores. Si prefieres evitar pendientes al final del día, busca alojamiento en una avenida y vuelve en coche.", "Sopocachi makes a base for neighbourhood walks and viewpoints. If you want to avoid a climb at the end of the day, stay on a main avenue and take a car back.", "把街区散步和观景台串起来，可住索波卡奇。想少走晚间回程的坡路，选靠主干道的住处，回程坐车。", "Sopocachipi samay, kiti puriyta qhawanakunata huñunaykipaq. Ch'isipi mana wicharinaykipaq hatun ñan qayllapi samay, antawapi kutiy."]
      : ["Busca alojamiento en el centro histórico para enlazar los paseos a pie. Si priorizas llegar en coche a la puerta, elige una avenida con punto de descenso y entra al casco antiguo a pie.", "Stay in the historic centre if your plan is to link sights on foot. If doorstep vehicle access matters, choose a main avenue with a drop-off point and walk into the old town.", "以步行串游为主，可住历史中心。更在意车能到门口，就选靠主干道、方便下车的住处，再步行进入老城。", "Ñawpa llaqta chawpipi samay, kitikunaman chakillapi purinaykipaq. Antawamanta uraykunayki kaptin hatun ñanpi samana wasita akllay."];
  const unit: Words = ["minutos", "minutes", "分钟", "minutukuna"];
  const outside: Words = ["en el exterior", "outside", "（仅逛外部）", "hawallapi"];
  return {
    label: (key: keyof typeof sections) => sections[key][p],
    kind: profile.type[p], hours: profile.hours[p], tickets: profile.tickets[p],
    time: `${profile.time} ${unit[p]}${theatreOrStadium ? ` ${outside[p]}` : ""}`,
    practice: profile.practice[p], stay: stay[p],
    linkAdmission: profile.tickets === admission || profile.tickets === eventTickets,
  };
}
