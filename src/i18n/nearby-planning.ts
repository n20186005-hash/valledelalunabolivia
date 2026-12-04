import type { NearbyLocale, Place } from "@/lib/nearby";

const planning = {
  nature: {
    es: ["Pide que te dejen en el acceso que figura en el mapa. Acuerda la recogida antes de entrar, especialmente si el regreso depende de un vehículo.", "Reserva la salida para las horas de luz. Si el suelo está húmedo, quédate en los tramos firmes y evita las pendientes de tierra suelta.", "Desde el sendero, busca luz lateral y encuadra las formaciones en planos separados para que se distingan sus perfiles."],
    en: ["Ask to be dropped at the mapped access point. Arrange your pickup before starting, especially if you are relying on a car for the return.", "Go during daylight. On wet ground, stick to firm sections and avoid loose dirt slopes.", "From the trail, use side lighting and frame the formations at different distances so their outlines stand out."],
    zh: ["把地图上的入口给司机看，进谷前约好返程接车点。", "把徒步安排在白天。下雨后走地面坚实的路段，避开松土斜坡。", "站在步道上找侧光，让近处与远处的岩柱分层入镜。"],
    qu: ["Suyu siq'ipi yaykuna punkuta qhawachiy. Manaraq yaykuspa kutinaykipaq antawata wakichiy.", "Punchawlla puriy. Allpa lluchk'a kaptin sinchi ñanta akllay.", "Ñanmanta waqta k'anchaqta maskay; qaylla qaqakunata karu qaqakunawan kuska qhaway."],
  },
  museum: {
    es: ["Si vas a los museos de la calle Jaén, llega a pie desde el centro histórico y usa el nombre de cada museo para distinguir su puerta.", "Empieza por las piezas más ligadas al tema del museo y reserva el final para el patio, la fachada o la siguiente visita de la misma calle.", "Pregunta en la entrada por la fotografía en las salas. Para una toma exterior, busca un ángulo que deje paso a quienes entran."],
    en: ["For the museums on Calle Jaén, walk over from the historic centre and use each museum’s name to identify its own doorway.", "Start with objects tied closely to the museum’s theme. Leave time at the end for the courtyard, the façade or the next visit on the same street.", "Ask at the entrance about gallery photography. For an exterior shot, pick an angle that keeps the doorway clear."],
    zh: ["去哈恩街的博物馆可以从老城步行过去，到街上再按各馆名称找到对应入口。", "先看最贴合馆藏主题的展品，最后留些时间看内院或外墙，再接着逛同一条街。", "入馆先询问展厅能否拍照。拍外景时站到侧面，把门口留给进出游客。"],
    qu: ["Calle Jaénpi museokunaman llaqta chawpimanta chakillapi puriy; sapa museopa sutinta qhawaspa punkunta tariy.", "Museopa aswan hatun imankunata ñawpaqta qhaway. Qhipapi kanchata, wasipa uyanta utaq qatiq museota rikuy.", "Rikch'ayta ruray atikunchu nispa punkupi tapuy. Hawapi punkuta kichasqata saqiy."],
  },
  lookout: {
    es: ["Pide que te dejen en el acceso del mirador si quieres evitar la subida desde el fondo del valle. Planifica el descenso por calles principales.", "Lleva una capa para el viento y deja tiempo para mirar en direcciones distintas. En un día despejado, compara el perfil del valle con la montaña al fondo.", "Haz primero una panorámica desde la plataforma y luego una foto con una referencia cercana para mostrar la escala."],
    en: ["Ask to be dropped at the lookout entrance if you want to skip the climb from the valley floor. Plan to descend along main streets.", "Bring a wind layer and leave time to look in several directions. On a clear day compare the valley profile with the mountain behind it.", "Start with a panorama from the platform, then include a nearby feature to show the scale in a second shot."],
    zh: ["想少走上坡路，可以请司机在观景台入口下车。下山时沿主要街道走。", "带件挡风外套，在平台上多看几个方向。晴天可以对照山谷轮廓与远山。", "先在平台拍全景，再带上一个近处参照物表现城市的尺度。"],
    qu: ["Wayq'u urayninmanta wichariyta mana munaspayki, qhawanapa punkunpi uraykuy. Hatun ñankunamanta kutiy.", "Wayrapaq huk p'achata apay; sapa chimpaman qhaway. P'unchaw ch'uyachu kaptin wayq'uta karu urquwan tupachiy.", "Qhawana patamanta tukuy llaqtata qhaway; qhipata qaylla imata rikch'ayman churay."],
  },
  urban: {
    es: ["En el centro conviene acercarse a pie desde la visita anterior. Si llegas en coche, elige como destino la calle o plaza que aparece en la ficha.", "Empieza por el exterior, donde se entiende mejor la relación con el barrio. Si hay un servicio religioso, partido o función, deja libre la entrada.", "Retrocede hasta un punto peatonal donde el entorno entre en la imagen. Evita detenerte en la calzada o bloquear los accesos."],
    en: ["In the centre, walk over from your previous stop. If arriving by car, use the street or square in the address as your destination.", "Start outside, where the site’s relationship with the neighbourhood is easiest to see. Keep entrances clear during a service, match or performance.", "Step back to a pedestrian spot that brings the surroundings into frame. Stay out of the roadway and leave entrances clear."],
    zh: ["在市区可从上一站步行过来。坐车时，把信息表上的街道或广场设为目的地。", "先从外部看景点与街区的关系。遇上礼拜、比赛或演出时，给出入口留出空间。", "退到行人通行区，让周围街景一起入镜，避开车道和出入口。"],
    qu: ["Llaqta chawpipi ñawpaq watukusqaykimanta chakillapi puriy. Antawapi hamuspa ficha nisqapi kaq ñanta utaq kanchata maskay.", "Hawamanta qallariy, kitiwan imayna tinkusqanta qhawanaykipaq. Misa, pukllay utaq rikuchiy kaptin punkuta kichasqata saqiy.", "Chakillapi purina kitiman kutiy; ñan chawpipi ama sayaychu, punkutapas ama hark'aychu."],
  },
  south: {
    es: ["Marca el destino en la zona sur antes de salir. Si vienes de Mallasa, calcula el traslado por carretera y evita dar por hecho que se puede llegar a pie.", "Haz la visita como una parada propia. Deja margen para el traslado hacia el centro y agrupa las paradas de Cota Cota en el mismo recorrido.", "Mira el lugar desde dos lados antes de elegir encuadre. Si hay gente, usa un punto despejado y deja el paso libre."],
    en: ["Pin the southern destination before setting out. From Mallasa, plan the transfer by road and check the route before deciding to walk.", "Treat this as a distinct stop. Leave time to travel downtown and put your Cota Cota stops together in the same outing.", "Look at the site from two sides before choosing your angle. Find an open spot and leave room for others to pass."],
    zh: ["出门前先在地图上定位南区的目的地。从马亚萨过来可先查公路路线，再决定是否步行。", "把这里作为单独一站，给进城的车程留余量。科塔科塔同区景点可以排在同一趟。", "先从两侧观察再取景，人多时找开阔处，给别人留通道。"],
    qu: ["Manaraq lluqsispa La Pazpa urayninpi kitita maskay. Mallasamanta hamuspa ñanta qhawariy, chaymanta chakillapi rinaykita akllay.", "Kay kitita sapan watukuy. Llaqta chawpiman rinaykipaq pachata saqiy; Cota Cotapi kitikunata kuska watukuy.", "Iskay chimpamanta kitita qhaway. Runakuna kaptin kichasqa kitita akllay, ñanta kichasqata saqiy."],
  },
};

export function visitorPlan(place: Place, locale: NearbyLocale) {
  if (["valle-de-las-animas", "muela-del-diablo"].includes(place.slug)) return planning.nature[locale];
  if (["killi-killi", "el-monticulo", "laikakota", "faro-murillo"].includes(place.slug)) return planning.lookout[locale];
  if (place.zone === "Sur" || place.zone === "Mallasa") return planning.south[locale];
  if (place.area === "Calle Jaén" && place.slug !== "calle-jaen") return planning.museum[locale];
  return planning.urban[locale];
}
