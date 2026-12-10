import type { NearbyLocale } from "@/lib/nearby";

const city = "https://lapaz.bo/";
const operators: Record<string, { source: string; copy: Record<NearbyLocale, string> }> = {
  protected: {
    source: "https://lapaz.bo/smp/blog/wp-content/uploads/2024/04/Politica-municipal-UNIDADES-DE-CONSERVACION-26.04.2024-VF-1.pdf#page=75",
    copy: {
      es: "El Gobierno Autónomo Municipal de La Paz incluye este paisaje en su sistema de conservación como monumento natural.",
      en: "The Municipal Government of La Paz includes this landscape in its conservation system as a natural monument.",
      zh: "拉巴斯市政府将这一地貌列为自然纪念地，纳入市级保护体系。",
      qu: "La Paz llaqta kamachiy kay sallqa kitita amachana kiti hina qillqan.",
    },
  },
  "eagle-trail": {
    source: "https://sitservicios.lapaz.bo/biodiversidad/capitulo-2-flora-y-vegetacion/",
    copy: {
      es: "El Gobierno Autónomo Municipal de La Paz incorpora este sendero al circuito ecoturístico de Mallasa, ámbito de la Subalcaldía de Mallasa.",
      en: "La Paz’s municipal government includes this trail in the Mallasa ecotourism circuit, within the remit of the Mallasa submunicipal office.",
      zh: "拉巴斯市政府将这条步道纳入马亚萨生态旅游线路，属马亚萨分区政府辖区。",
      qu: "La Paz llaqta kamachiyqa kay ñanta Mallasapa sallqa watukuy ñanninman churan. Mallasa subalcaldíapa suyumpi kashan.",
    },
  },
  auquisamana: {
    source: "https://sitservicios.lapaz.bo/biodiversidad/pig-auquisamana/",
    copy: {
      es: "El Gobierno Autónomo Municipal de La Paz cuenta con un plan de gestión integral para el área protegida de Auquisamaña.",
      en: "The Municipal Government of La Paz has an integrated management plan for the Auquisamaña protected area.",
      zh: "奥基萨马尼亚保护区纳入拉巴斯市政府的综合管理规划。",
      qu: "La Paz llaqta kamachiyqa Auquisamaña amachana kitipaq huñusqa kamachiy yuyayniyuqmi.",
    },
  },
  bolognia: {
    source: "https://lapaz.bo/alcaldia-de-la-paz-interviene-area-protegida-en-bolognia-para-preservar-la-zona-y-paraliza-trabajos-irregulares/",
    copy: {
      es: "La Subalcaldía Sur y las unidades técnicas del Gobierno Municipal de La Paz intervienen en la protección del bosque.",
      en: "La Paz’s South Submunicipal Office and municipal technical units oversee protection of the forest.",
      zh: "拉巴斯市政府南区分区政府与市政技术部门负责森林保护工作。",
      qu: "La Pazpa Sur subalcaldían, llaqta kamachiypa técnico t’aqakunapas, sach’a sachata amachanku.",
    },
  },
  "san-miguel-parish": {
    source: "https://misas.uachatec.com.mx/horarios-de-misa-la-paz-bolivia/zona/sur/",
    copy: {
      es: "La iglesia es sede de la parroquia de San Miguel Arcángel de Calacoto.",
      en: "The church serves as the seat of Calacoto’s San Miguel Arcángel parish.",
      zh: "这座教堂是卡拉科托圣弥额尔堂区的主堂。",
      qu: "Kay yupaychana wasiqa Calacoto San Miguel Arcángel parroquiapa hatun wasinmi.",
    },
  },
  "aranjuez-area": {
    source: "https://www.conservation.org/docs/default-source/bolivia-documents/atlas-de-las-%C3%A1reas-protegidas-municipales-de-bolivia-2022.pdf#page=118",
    copy: {
      es: "El Gobierno Municipal de La Paz tutela el Parque de Aranjuez como área protegida municipal.",
      en: "The Municipal Government of La Paz has responsibility for the protected Parque de Aranjuez area.",
      zh: "阿兰胡埃斯公园属于拉巴斯市级保护区，由拉巴斯市政府负责保护。",
      qu: "La Paz llaqta kamachiy Aranjuez parki amachana kitita qhawan.",
    },
  },
  "achocalla": {
    source: "https://achocalla.com.bo/",
    copy: {
      es: "El municipio de Achocalla incluye la laguna en su oferta recreativa local.",
      en: "The Municipality of Achocalla includes the lagoon among its local recreation sites.",
      zh: "阿乔卡亚市政府将这片湖泊列为本地游憩点。",
      qu: "Achocalla llaqta kamachiy kay quchata samana kitikunaman churan.",
    },
  },
  "teleferico": {
    source: "https://www.miteleferico.bo/",
    copy: {
      es: "La empresa pública Mi Teleférico opera la estación.",
      en: "The public operator Mi Teleférico runs the station.",
      zh: "车站由公共运营商 Mi Teleférico 运营。",
      qu: "Mi Teleférico llapa runapa empresan kay sayanata purichin.",
    },
  },
  "san-pedro-parish": {
    source: "https://www.findglocal.com/BO/La-Paz/2268097353471590/Parroquia-San-Pedro---La-Paz",
    copy: {
      es: "La Parroquia San Pedro se encarga de la actividad litúrgica del templo.",
      en: "San Pedro Parish oversees worship at the church.",
      zh: "教堂的礼拜活动由圣佩德罗堂区负责。",
      qu: "San Pedro parroquia kay iglesiapa misankunata wakichin.",
    },
  },
  "coca-institute": {
    source: "https://www.correodelalba.org/2021/09/22/de-paseo-por-el-museo-de-la-coca-en-bolivia/",
    copy: {
      es: "Es un museo independiente fundado por Sdenka Silva y Jorge Hurtado.",
      en: "It is an independent museum founded by Sdenka Silva and Jorge Hurtado.",
      zh: "这是由斯登卡·席尔瓦和豪尔赫·乌尔塔多创办的独立博物馆。",
      qu: "Kay museoqa sapanmi. Sdenka Silva Jorge Hurtado ima qallarisqaku.",
    },
  },
  "solon-foundation": {
    source: "https://fundacionsolon.org/circuito-solon-xvii-larga-noche-de-museos/",
    copy: {
      es: "La Fundación Solón gestiona la casa museo.",
      en: "The Solón Foundation manages the house museum.",
      zh: "故居博物馆由索隆基金会管理。",
      qu: "Fundación Solón kay wasi museota qhawan.",
    },
  },
  "munarq-team": {
    source: "https://munarq.turismoyculturas.gob.bo/",
    copy: {
      es: "El Museo Nacional de Arqueología publica su programación y atiende las consultas desde su portal institucional.",
      en: "The National Museum of Archaeology publishes its programme and handles enquiries through its institutional website.",
      zh: "国家考古博物馆通过馆方网站发布展览安排和联系信息。",
      qu: "Bolivia ñawpa kawsay museoq llamk’aqkuna rikuchiy pachakunata web nisqanpi willanku.",
    },
  },
  "san-agustin-church": {
    source: "https://misas.uachatec.com.mx/templo/",
    copy: {
      es: "La parroquia de San Agustín de La Paz se ocupa de las celebraciones del templo.",
      en: "La Paz’s San Agustín parish oversees worship at the church.",
      zh: "教堂礼拜活动由拉巴斯圣奥古斯丁堂区负责。",
      qu: "La Pazpa San Agustín parroquian kay iglesiapa misankunata wakichin.",
    },
  },
  "pipiripi-municipal": {
    source: "https://lapaz.bo/agendajiwaki/instalan-una-red-de-sombra-en-el-arenero-del-museo-pipiripi/",
    copy: {
      es: "El Gobierno Autónomo Municipal de La Paz gestiona el espacio interactivo Pipiripi.",
      en: "The Municipal Government of La Paz runs the Pipiripi interactive centre.",
      zh: "皮皮里皮互动中心由拉巴斯市政府运营。",
      qu: "La Paz llaqta kamachiy Pipiripi pukllay kitita qhawan.",
    },
  },
  "bus-terminal-agency": {
    source: "https://sim.lapaz.bo/mof/2026/mof-2026/",
    copy: {
      es: "La Entidad Descentralizada Municipal Terminal de Buses La Paz administra la terminal.",
      en: "La Paz’s decentralised municipal bus terminal agency manages the station.",
      zh: "车站由拉巴斯市长途汽车站管理机构运营。",
      qu: "La Pazpa terminal antawa kamachiy t’aqan kay sayanata qhawan.",
    },
  },
  parks: {
    source: "https://sim.lapaz.bo/anuario/2021/cuadros/html/c03/eje03/c303010302.html",
    copy: {
      es: "La Empresa Municipal de Áreas Verdes, Parques y Forestación de La Paz (EMAVERDE) administra este espacio verde.",
      en: "La Paz’s municipal parks and green-space agency, EMAVERDE, manages this site.",
      zh: "这处公共绿地由拉巴斯市绿地、公园与林业管理机构 EMAVERDE 管理。",
      qu: "La Pazpa EMAVERDE nisqa llaqta kamachiy t'aqan kay q'umir kitita qhawan.",
    },
  },
  "mallasilla-municipal": {
    source: "https://sitservicios.lapaz.bo/sit/LUSU/docs/omd/distrito%2020/Ord.512.pdf#page=3",
    copy: {
      es: "El Gobierno Autónomo Municipal de La Paz regula el entorno del mirador mediante una ordenanza del distrito 20.",
      en: "The Municipal Government of La Paz regulates the area around the viewpoint through a District 20 ordinance.",
      zh: "拉巴斯市政府通过第 20 区条例管理观景台周边用地。",
      qu: "La Paz llaqta kamachiyqa distrito 20 kamachiywan qhawana muyuriq kitita kamachin.",
    },
  },
  civic: {
    source: city,
    copy: {
      es: "Este espacio público forma parte de la red urbana del Gobierno Autónomo Municipal de La Paz.",
      en: "This public site forms part of the urban network of the Municipal Government of La Paz.",
      zh: "这里属于拉巴斯市政府的公共空间体系。",
      qu: "Kay llapa runapaq kitiqa La Paz llaqta kamachiypa kiti huñunpi kashan.",
    },
  },
  cemetery: {
    source: "https://lapaz.bo/cementerios-de-la-paz-gamlp/",
    copy: {
      es: "La Entidad Descentralizada Municipal de Cementerios de La Paz gestiona el Cementerio General.",
      en: "La Paz’s municipal cemetery authority, the Entidad Descentralizada Municipal de Cementerios, runs the General Cemetery.",
      zh: "总公墓由拉巴斯市立公墓管理机构负责运营。",
      qu: "La Pazpa Entidad Descentralizada Municipal de Cementerios nisqa t'aqan hatun aya p'ampanata qhawan.",
    },
  },
  palace: {
    source: "https://lapaz.bo/turismo/centro-palacio-de-gobierno/",
    copy: {
      es: "El Palacio Quemado es el histórico Palacio de Gobierno del Estado boliviano. La Alcaldía indica que las visitas al interior son programadas.",
      en: "Palacio Quemado is Bolivia’s historic Government Palace. The city lists indoor visits as scheduled visits.",
      zh: "克马多宫是玻利维亚的历史政府宫。拉巴斯市旅游部门将室内参观列为预约安排。",
      qu: "Palacio Quemadoqa Bolivia suyupa ñawpa kamachiy wasinmi. Llaqta kamachiyqa ukhuman yaykuna watukuy pachata wakichisqa kananpaq nin.",
    },
  },
  chualluma: {
    source: "https://bolivianexpress.org/magazine-sub-item/1024",
    copy: {
      es: "Chualluma es un barrio residencial. Sus vecinos participaron en el proyecto de murales del programa Mi Barrio, Mi Hogar.",
      en: "Chualluma is a residential neighbourhood. Residents took part in its mural project under the Mi Barrio, Mi Hogar programme.",
      zh: "丘亚尤马是居民社区，当地居民参与了「我的街区，我的家」计划下的壁画项目。",
      qu: "Chuallumaqa runakuna tiyanku chay kitimi. Tiyakuqkuna Mi Barrio, Mi Hogar nisqa perqa siq'i llamk'aypi yanaparqanku.",
    },
  },
  "municipal-museum": {
    source: "https://lapaz.bo/agendajiwaki/contactos/",
    copy: {
      es: "Este recinto forma parte de la red de museos del Gobierno Autónomo Municipal de La Paz.",
      en: "The Municipal Government of La Paz operates this site through its municipal museum network.",
      zh: "这里由拉巴斯市政府通过市立博物馆体系管理。",
      qu: "La Paz llaqta kamachiy museo huñunta llamk'achispa kay museota qhawan.",
    },
  },
  fcbc: {
    source: "https://www.musef.gob.bo/",
    copy: {
      es: "El museo depende de la Fundación Cultural del Banco Central de Bolivia.",
      en: "The museum is part of the Cultural Foundation of the Central Bank of Bolivia.",
      zh: "博物馆隶属玻利维亚中央银行文化基金会。",
      qu: "Museoqa Fundación Cultural del Banco Central de Bolivia nisqa kamachiypa ukunpi kashan.",
    },
  },
  natural: {
    source: "https://www.gob.bo/entidades/museo-nacional-de-historia-natural",
    copy: {
      es: "La gestión corresponde al propio Museo Nacional de Historia Natural, una entidad pública descentralizada de Bolivia.",
      en: "The National Museum of Natural History runs the site as a decentralised Bolivian public institution.",
      zh: "这里由玻利维亚国家自然史博物馆自行管理，该馆是具独立管理职能的公共机构。",
      qu: "Museo Nacional de Historia Natural nisqa Bolivia suyupa sapan kamachiywan llamk'aq t'aqanmi; kikillan kayta qhawan.",
    },
  },
  arch: {
    source: "https://misas.uachatec.com.mx/horarios-de-misa-la-paz-bolivia/zona/central/",
    copy: {
      es: "Es la sede catedralicia de la Arquidiócesis de La Paz, que organiza el culto y la atención pastoral.",
      en: "The cathedral is the seat of the Archdiocese of La Paz, which oversees worship and pastoral services.",
      zh: "这里是天主教拉巴斯总教区的主教座堂，礼仪与牧灵事务由总教区负责。",
      qu: "Kay hatun iglesia La Pazpa Arquidiócesis nisqa uman tiyana; misata iñiy llamk'ayta ima paykuna wakichinku.",
    },
  },
  franc: {
    source: "https://lapaz.bo/turismo/centro/",
    copy: {
      es: "La basílica forma parte del conjunto franciscano de San Francisco. La comunidad religiosa atiende el templo y organiza el culto.",
      en: "The basilica belongs to the Franciscan complex of San Francisco. The religious community cares for the church and organises worship.",
      zh: "圣殿属于圣方济各会建筑群，教堂与礼拜事务由当地修会团体照管。",
      qu: "Basilicaqa San Franciscopa franciscano wasikunapa ukunpi kashan. Iñiq huñu iglesiata qhawan, misata wakichin.",
    },
  },
  parish: {
    source: "https://misas.uachatec.com.mx/horarios-de-misa-la-paz-bolivia/zona/central/",
    copy: {
      es: "La parroquia de Santo Domingo atiende el culto en este templo de la Arquidiócesis de La Paz.",
      en: "Santo Domingo parish oversees worship at this church in the Archdiocese of La Paz.",
      zh: "教堂属拉巴斯总教区，Santo Domingo 堂区负责这里的礼拜事务。",
      qu: "Santo Domingo parroquiaqa La Pazpa Arquidiócesis nisqanpi kay iglesiapa misanta wakichin.",
    },
  },
  market: {
    source: "https://lapaz.bo/turismo/centro/",
    copy: {
      es: "El Mercado Lanza es un mercado municipal. Los horarios de cada puesto corresponden a sus comerciantes.",
      en: "Lanza Market is a municipal market. Individual vendors set their own stall hours.",
      zh: "兰萨市场是市立市场，各摊位的营业时间由商户安排。",
      qu: "Lanzaqa llaqta kamachiypa qhatunmi. Sapa qhatuq kichana pachanta akllan.",
    },
  },
  "market-street": {
    source: "https://lapaz.bo/turismo/centro/",
    copy: {
      es: "Los comerciantes de Linares atienden sus propios puestos. El recorrido discurre por calles del centro histórico de La Paz.",
      en: "Linares merchants run their own stalls. The market route follows public streets through historic La Paz.",
      zh: "利纳雷斯街的摊位由各商户经营，游览路线沿拉巴斯老城的公共街道展开。",
      qu: "Linarespi qhatuqkuna sapa qhatunkuta qhawanku. Ñawpa La Pazpa llapa runapaq ñankunanta purinki.",
    },
  },
  sports: {
    source: "https://abi.bo/sedede-desmiente-cierre-temporal-del-hernando-siles-y-asegura-disponibilidad-para-actividades-deportivas/",
    copy: {
      es: "El Servicio Departamental de Deportes (SEDEDE) administra el estadio para el Gobierno Autónomo Departamental de La Paz.",
      en: "The Departmental Sports Service (SEDEDE) manages the stadium for the Departmental Government of La Paz.",
      zh: "体育场由拉巴斯省政府所属的省体育服务部门 SEDEDE 管理。",
      qu: "La Paz departamento kamachiypa SEDEDE nisqa pukllay t'aqan estadiota qhawan.",
    },
  },
  collection: {
    source: "https://historico.abi.bo/index.php/noticias/culturas/25444-ministerio-de-culturas-otorga-reconocimiento-postumo-a-ernesto-cavour",
    copy: {
      es: "El museo nació de la colección privada de Ernesto Cavour y el propio recinto atiende las consultas de visita.",
      en: "The museum grew out of Ernesto Cavour’s private collection. The museum handles enquiries about visits.",
      zh: "博物馆源于埃内斯托·卡沃尔的私人收藏，参观事宜可向馆方咨询。",
      qu: "Museoqa Ernesto Cavourpa sapan huñunmanta paqarirqan. Watukuy tapuykunata museopi kutichinku.",
    },
  },
  biopark: {
    source: "https://lapaz.bo/visita-guiada-y-educativa/",
    copy: {
      es: "El equipo del Bioparque Municipal Vesty Pakos gestiona el recinto y organiza las visitas educativas en Mallasa.",
      en: "The Vesty Pakos Municipal Biopark team manages the site and runs educational visits in Mallasa.",
      zh: "园区由韦斯蒂·帕科斯市立生物公园团队运营，马亚萨园区的教育参观也由该团队负责。",
      qu: "Vesty Pakospa llamk'aq huñun Mallasa k'itita qhawan, yachachina watukuykunata wakichin.",
    },
  },
};

export function operatorFor(key: string, locale: NearbyLocale) {
  const operator = operators[key];
  return { source: operator.source, text: operator.copy[locale] };
}

export const detailCopy = {
  es: { about: "Sobre", manager: "Quién lo gestiona", highlights: "Historia y detalles que merece la pena mirar", continue: "Continúa hacia", walk: "Trazar ruta a pie", transfer: "Consultar el traslado", directions: "Ruta desde el Valle de la Luna", map: "Abrir en Google Maps", photo: "Punto de fotografía", reviews: "Opiniones de visitantes", combine: "¿Con qué otra visita lo puedo combinar?", landmark: "¿Qué pongo en la aplicación de mapas?" },
  en: { about: "About", manager: "Who manages this site", highlights: "History and details to look for", continue: "Continue to", walk: "Map the walk", transfer: "Check the road transfer", directions: "Route from Valle de la Luna", map: "Open in Google Maps", photo: "Photography viewpoint", reviews: "Visitor reviews", combine: "What can I visit next?", landmark: "What should I enter in my map app?" },
  zh: { about: "关于", manager: "景点管理主体", highlights: "历史与观察重点", continue: "下一站可安排", walk: "查看步行路线", transfer: "查看乘车路线", directions: "从月亮谷出发", map: "在 Google 地图打开", photo: "拍摄机位", reviews: "游客评价", combine: "这里适合和哪一站一起游览？", landmark: "导航时应该输入什么地名？" },
  qu: { about: "Kay kitimanta", manager: "Pitaq kay kitita qhawan", highlights: "Ñawpa kawsay, qhawana imakuna", continue: "Qatiq kiti", walk: "Chakillapi purina ñanta qhaway", transfer: "Antawapi purina ñanta qhaway", directions: "Killa Qhichwamanta hamuna ñan", map: "Google Maps nisqapi kichay", photo: "Rikch'ay ruwana kiti", reviews: "Watukuqkunapa niynin", combine: "Maymantataq qhipata risaq?", landmark: "Suyu siq'ipi ima sutita qillqasaq?" },
};
