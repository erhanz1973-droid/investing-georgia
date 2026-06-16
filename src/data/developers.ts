import type { Developer, DeveloperProject } from "@/types/developer";

const AG_BASE = "/images/developers/alliance-group";

export const developers: Developer[] = [
  {
    id: "alliance-group",
    slug: "alliance-group",
    name: "Alliance Group",
    logo: `${AG_BASE}/logo.svg`,
    headline:
      "Gurcistan'in En Buyuk Gayrimenkul Gelistiricilerinden — 200+ Tamamlanan Proje",
    description:
      "Alliance Group, 2008 yilinda kurulan Gurcistan'in oncu gayrimenkul gelistirme sirketlerinden biridir. Batum'daki deniz kenarinda landmark projeler ve Tiflis'te premium konut kompleksleriyle taninen firma, yabanci yatirimcilar icin guvenilir ortak konumundadir. Gurcistan hukumeti destekli vergi tesvik alanlarinda faaliyet gosteren Alliance Group projeleri; yuksek kira getirisi, esnek odeme planlari ve profesyonel yonetim hizmetiyle one cikar.",
    projects: [
      {
        id: "alliance-residence-batumi",
        slug: "alliance-residence-batumi",
        name: "Alliance Residence Batumi",
        city: "batumi",
        district: "New Boulevard",
        status: "under-construction",
        heroImage: `${AG_BASE}/alliance-residence-batumi-1.jpg`,
        gallery: [
          `${AG_BASE}/alliance-residence-batumi-1.jpg`,
          `${AG_BASE}/alliance-residence-batumi-2.jpg`,
          `${AG_BASE}/alliance-residence-batumi-3.jpg`,
        ],
        floorPlans: [
          `${AG_BASE}/alliance-residence-batumi-1.jpg`,
        ],
        locationMapImage: `${AG_BASE}/alliance-residence-batumi-2.jpg`,
        locationMapEmbedUrl: undefined,
        coordinates: { lat: 41.6445, lng: 41.6380 },
        investmentInformation: {
          startingPriceUsd: 74000,
          expectedRoiPercent: 13,
          rentalYieldPercent: 10,
          completionDate: "Q2 2026",
          advantages: [
            "Batum Bulvari'na 2 dakika yurume mesafesi",
            "Karadeniz manzarali daireler",
            "Otel yonetim secenegi — elinize gecen hazir kira geliri",
            "Kira garantisi: Ilk 2 yil %8 yillik gelir",
            "Sifir emlak vergisi (Ilk 5 yil, yeni bina)",
            "Turk pasaportu ile tam mulkiyet haki",
          ],
        },
        paymentPlans: [
          {
            label: "Nakitten Indirimli",
            details:
              "Tam bedeli pesinat odemede %7 indirim. Satinalma sozlesmesinde %100 odeme.",
          },
          {
            label: "Yapi Sureci Taksiti",
            details:
              "Sozlesme imzasinda %30 + kalan %70 teslim tarihine kadar 18 ay taksit (faizsiz).",
          },
          {
            label: "Uzun Donem Plan",
            details:
              "Sozlesme imzasinda %20 + 36 ay boyunca esit taksitler (yillik %3 faiz).",
          },
        ],
        brochureNotes: [
          "1+1 daireler: 48-60 m², baslangic $74.000",
          "2+1 daireler: 80-100 m², baslangic $118.000",
          "Studio: 32-40 m², baslangic $52.000",
          "Yuzme havuzu, spa, 24/7 guvenlik, otopark",
          "Teslim: 2026 Q2",
        ],
      },
      {
        id: "alliance-skyline-gonio",
        slug: "alliance-skyline-gonio",
        name: "Alliance Skyline Gonio",
        city: "batumi",
        district: "Gonio",
        status: "pre-sale",
        heroImage: `${AG_BASE}/alliance-skyline-gonio-1.jpg`,
        gallery: [
          `${AG_BASE}/alliance-skyline-gonio-1.jpg`,
          `${AG_BASE}/alliance-skyline-gonio-2.jpg`,
          `${AG_BASE}/alliance-skyline-gonio-3.jpg`,
        ],
        floorPlans: [
          `${AG_BASE}/alliance-skyline-gonio-1.jpg`,
        ],
        locationMapImage: `${AG_BASE}/alliance-skyline-gonio-2.jpg`,
        locationMapEmbedUrl: undefined,
        coordinates: { lat: 41.5670, lng: 41.5895 },
        investmentInformation: {
          startingPriceUsd: 58000,
          expectedRoiPercent: 15,
          rentalYieldPercent: 11,
          completionDate: "Q4 2027",
          advantages: [
            "Gonio yeni gelisim bolgesinde on satis fiyatlari",
            "Plaj alanina 300 metre",
            "Butik otel kavrami — dusuktasrif doluluk oranlari",
            "Turk yatirimcilara ozel on satis odeme plani",
            "Gurcistan oturum izni basvuru destegi",
          ],
        },
        paymentPlans: [
          {
            label: "On Satis Ozel Fiyati",
            details:
              "Ilk 20 unite icin on satis fiyati gecerlidir. Sozlesme imzasinda %25 depozito.",
          },
          {
            label: "Esnek Taksit",
            details:
              "Sozlesme imzasinda %30 + 48 aya yayilan esit taksitler (faizsiz).",
          },
        ],
        brochureNotes: [
          "Studio: 30-38 m², baslangic $58.000",
          "1+1: 52-68 m², baslangic $86.000",
          "Ozel plaj alani, resepsiyon, 24/7 guvenlik",
          "Teslim: 2027 Q4",
          "On satis: Sinirli unite mevcut",
        ],
      },
    ],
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
