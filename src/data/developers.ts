import type { Developer, DeveloperProject } from "@/types/developer";

const AG = "/images/developers/alliance-group";
const FILES = "/files/developers/alliance-group";
const VIDEOS = "/videos/developers/alliance-group";

const centropolis: DeveloperProject = {
  id: "centropolis",
  slug: "centropolis",
  name: "Alliance Centropolis",
  city: "batumi",
  district: "World Trade Center Batumi",
  status: "under-construction",
  shortDescription:
    "Bolgedeki ilk World Trade Center — premium yatirim apartmanlari, 5 yildizli Hyatt Centric otel, kumarhane ve A sinifi ticaret merkezi.",
  officialUrl: "https://centropolis.alliance.ge/tr/",
  heroImage: `${AG}/centropolis/hero.png`,
  gallery: [
    `${AG}/centropolis/hero.png`,
    `${AG}/centropolis/1.png`,
    `${AG}/centropolis/2.png`,
  ],
  floorPlans: [],
  floorPlanDownloads: [
    {
      label: "Proje brosuru (PDF)",
      url: `${FILES}/centropolis/brochure.pdf`,
    },
  ],
  videos: [
    { label: "Proje tanitimi 1", url: `${VIDEOS}/centropolis/tour-1.mp4` },
    { label: "Proje tanitimi 2", url: `${VIDEOS}/centropolis/tour-2.mp4` },
  ],
  brochures: [
    {
      label: "Alliance Centropolis — Ingilizce brosur",
      url: `${FILES}/centropolis/brochure.pdf`,
    },
  ],
  locationMapImage: `${AG}/centropolis/hero.png`,
  coordinates: { lat: 41.6538, lng: 41.6362 },
  investmentInformation: {
    startingPriceUsd: 85000,
    expectedRoiPercent: 12,
    rentalYieldPercent: 10,
    completionDate: "Devam ediyor",
    advantages: [
      "Bolgedeki ilk World Trade Center ve fuar merkezi",
      "5 yildizli Hyatt Centric Bulvari Batum Uluslararasi Oteli",
      "A sinifi ticaret ve alisveris merkezi + kumarhane",
      "Apartmanlar 28–74 m² arasi premium yatirim daireleri",
      "10.000 m² rekreasyon bolgesi, SPA, fitness, sinema",
      "Yer ustü ve 3 katli yeralti otoparki",
      "m² basina $1.750'den baslayan erken yatirimci fiyatlari",
      "Kripto para ile odeme imkani",
    ],
  },
  paymentPlans: [
    {
      label: "Centropolis — A Blok",
      details:
        "%20 pesinat · 60 ay %0 faizli sirket ici taksit · %30 son odeme",
    },
    {
      label: "Centropolis — B ve C Bloklar",
      details:
        "%20 pesinat · 30 ay %0 faizli sirket ici taksit · %30 son odeme",
    },
  ],
  brochureNotes: [
    "Baslangic fiyati: $85.000",
    "Daire tipleri: Studyo, 1+1, 2+1 (28–74 m²)",
    "Erken satis: %20 pesinat + 48 aya varan ic taksit",
    "Tamir isleri icin %0 ilk odeme secenegi",
    "24/7 resepsiyon, guvenlik, uluslararasi yonetim sirketi",
  ],
};

const renaissance: DeveloperProject = {
  id: "renaissance",
  slug: "renaissance",
  name: "Alliance Renaissance",
  city: "batumi",
  district: "Kobuleti — Sahil Seridi",
  status: "under-construction",
  shortDescription:
    "Kobuleti'de denize 30 metre — bolgenin ilk yatirim, spor ve saglik (wellness) projesi. Yatirim, spor ve saglikli yasam bir arada.",
  officialUrl: "https://renaissance.alliance.ge/tr",
  heroImage: `${AG}/renaissance/hero.png`,
  gallery: [
    `${AG}/renaissance/hero.png`,
    `${AG}/renaissance/1.png`,
    `${AG}/renaissance/2.png`,
  ],
  floorPlans: [],
  floorPlanDownloads: [
    {
      label: "Single Room — Tip 01 (PDF)",
      url: `${FILES}/renaissance/single-room.pdf`,
    },
    {
      label: "Double Room — Tip 02 (PDF)",
      url: `${FILES}/renaissance/double-room.pdf`,
    },
    {
      label: "Triple Room — Tip 03 (PDF)",
      url: `${FILES}/renaissance/triple-room.pdf`,
    },
  ],
  videos: [
    { label: "Proje tanitimi 1", url: `${VIDEOS}/renaissance/tour-1.mp4` },
    { label: "Proje tanitimi 2", url: `${VIDEOS}/renaissance/tour-2.mp4` },
  ],
  brochures: [
    {
      label: "Alliance Renaissance — Proje brosuru (PDF)",
      url: `${FILES}/renaissance/brochure.pdf`,
    },
    {
      label: "Sports & Wellness — Ingilizce brosur (PDF)",
      url: `${FILES}/renaissance/sports-wellness.pdf`,
    },
  ],
  locationMapImage: `${AG}/renaissance/hero.png`,
  coordinates: { lat: 41.8203, lng: 41.7755 },
  investmentInformation: {
    startingPriceUsd: 90000,
    expectedRoiPercent: 13,
    rentalYieldPercent: 12,
    completionDate: "Devam ediyor",
    advantages: [
      "Kobuleti sahiline 30 metre — birinci sahil seridi",
      "Bolgenin ilk yatirim spor-saglik (wellness) kompleksi",
      "A, B ve C kuleler + 14 katli uluslararasi markali spor merkezi",
      "Sports & Wellness altyapisi — kriyoterapi, talasoterapi, spa ve daha fazlasi",
      "Yillik %12–14 yatirim getirisi potansiyeli",
      "Ozel sahil, infiniti havuz, Japon bahcesi",
      "Studyo daireler $90.000'den — yillik ~$7.523 kira geliri",
      "m² basina $1.600 baslangic bedeli",
    ],
  },
  paymentPlans: [
    {
      label: "Renaissance — A Blok",
      details:
        "%20 pesinat · 30 ay %0 faizli sirket ici taksit · %30 son odeme",
    },
    {
      label: "Renaissance — B Blok",
      details:
        "%20 pesinat · 50 ay %0 faizli sirket ici taksit · %30 son odeme",
    },
  ],
  brochureNotes: [
    "Studyo: 27–35 m², $90.000'den",
    "Single, Double ve Triple oda tipleri mevcut",
    "Sports & Wellness brosuru indirilebilir",
    "Yillik gelir potansiyeli: ~$7.523 (studio)",
    "Geri odeme suresi: ~6,5 yil",
    "Fiyat artis endeksi: %110–130",
    "2 proje tanitim videosu mevcut",
  ],
};

const allianceHighline: DeveloperProject = {
  id: "alliance-highline",
  slug: "alliance-highline",
  name: "Alliance Highline",
  city: "tbilisi",
  district: "Vake — Tamarashvili",
  status: "under-construction",
  shortDescription:
    "Tiflis'in cok yonlu landmark projesi Alliance Highline; baskentin merkezi ile uc ana bulvarin kesisim noktasinda yer alir. A ve B kulelerde tamamlanmis premium yatirim apartmanlari sunulurken, C kule Tiflis'in ilk Wyndham Grand Residences markali konutlarina ev sahipligi yapar — dunyanin en buyuk yonetim sirketi Aimbridge Hospitality tarafindan yonetilir.",
  officialUrl: "https://alliance.ge/en/projects/alliance-highline",
  heroImage: `${AG}/highline/hero.png`,
  gallery: [
    `${AG}/highline/hero.png`,
    `${AG}/highline/1.png`,
    `${AG}/highline/2.png`,
  ],
  floorPlans: [],
  floorPlanDownloads: [
    {
      label: "Proje brosuru (PDF)",
      url: `${FILES}/highline/brochure.pdf`,
    },
  ],
  videos: [
    { label: "Proje tanitimi", url: `${VIDEOS}/highline/tour-1.mp4` },
  ],
  brochures: [
    {
      label: "Alliance Highline — Ingilizce brosur",
      url: `${FILES}/highline/brochure.pdf`,
    },
  ],
  locationMapImage: `${AG}/highline/hero.png`,
  coordinates: { lat: 41.7152, lng: 44.7458 },
  investmentInformation: {
    startingPriceUsd: 120000,
    expectedRoiPercent: 11,
    rentalYieldPercent: 9,
    completionDate: "Devam ediyor",
    advantages: [
      "Toplam yatirim degeri: $130.000.000",
      "Tiflis merkez ile uc ana bulvarin kesisim noktasinda prestijli konum",
      "A ve B kuleler: tamamlanmis premium yatirim apartmanlari",
      "C kule: Wyndham Hotels & Resorts markali Wyndham Grand Residences Tbilisi",
      "Tiflis'teki ilk branded residence konsepti — 5 yildizli statu",
      "Aimbridge Hospitality yonetimi — dunyanin en buyuk yonetim sirketi",
      "Vake Parki ve cevre mahallelere yakin",
      "Kripto para ile odeme imkani",
    ],
  },
  paymentPlans: [
    {
      label: "Odeme plani",
      details:
        "Detayli odeme plani icin satis ofisimizle iletisime gecin. Esnek sirket ici taksit secenekleri mevcuttur.",
    },
  ],
  brochureNotes: [
    "Durum: Devam ediyor (On-going)",
    "Toplam yatirim degeri: $130.000.000",
    "Wyndham Grand Residences Tbilisi — C kule",
    "A ve B kuleler: yatirim apartmanlari",
    "Aimbridge Hospitality profesyonel yonetim",
  ],
};

export const developers: Developer[] = [
  {
    id: "alliance-group",
    slug: "alliance-group",
    name: "Alliance Group",
    logo: `${AG}/logo.svg`,
    headline:
      "Gurcistan'in En Buyuk Gayrimenkul Gelistiricilerinden — 200+ Tamamlanan Proje",
    description:
      "Alliance Group, 2008 yilinda kurulan Gurcistan'in oncu gayrimenkul gelistirme sirketlerinden biridir. Centropolis, Renaissance ve Alliance Highline gibi landmark multifonksiyonel projeleriyle Batum, Kobuleti ve Tiflis'te; Hyatt, Wyndham Grand gibi global markalarla is birligi yaparak yabanci yatirimcilar icin guvenilir ortak konumundadir.",
    projects: [centropolis, renaissance, allianceHighline],
  },
];

export function getDeveloperBySlug(slug: string): Developer | undefined {
  return developers.find((d) => d.slug === slug);
}

export function getProjectBySlug(
  developerSlug: string,
  projectSlug: string,
): DeveloperProject | undefined {
  const dev = getDeveloperBySlug(developerSlug);
  return dev?.projects.find((p) => p.slug === projectSlug);
}

export const statusLabels: Record<DeveloperProject["status"], string> = {
  "pre-sale": "On Satis",
  "under-construction": "Insaat Asamasi",
  ready: "Teslime Hazir",
};

export const statusColors: Record<DeveloperProject["status"], string> = {
  "pre-sale": "text-amber-700 bg-amber-50 border-amber-200",
  "under-construction": "text-blue-700 bg-blue-50 border-blue-200",
  ready: "text-emerald-700 bg-emerald-50 border-emerald-200",
};

export function cityDisplayName(city: DeveloperProject["city"], district?: string): string {
  if (district?.toLowerCase().includes("kobuleti")) return "Kobuleti";
  if (city === "batumi") return "Batum";
  return "Tiflis";
}
