import { propertyImage } from "@/config/images";
import type { Property } from "@/types/property";

export const properties: Property[] = [
  {
    id: "1",
    slug: "orbi-tower-sea-view-batumi",
    title: "Orbi Tower Sea View Residence",
    city: "batumi",
    district: "New Boulevard",
    type: "apartment",
    status: "available",
    priceUsd: 89000,
    pricePerSqmUsd: 1780,
    areaSqm: 50,
    bedrooms: 1,
    bathrooms: 1,
    floor: 28,
    totalFloors: 45,
    yearBuilt: 2022,
    shortDescription:
      "Premium sea-view apartment in Batumi's iconic Orbi Tower with hotel-style amenities.",
    description:
      "Experience luxury coastal living in one of Batumi's most recognized towers. This fully furnished one-bedroom apartment offers panoramic Black Sea views, 24/7 concierge, swimming pool, spa, and direct beach access. Ideal for short-term rental income with proven occupancy rates above 75% during peak season.",
    images: [
      propertyImage("orbi-tower-sea-view-batumi", 1),
      propertyImage("orbi-tower-sea-view-batumi", 2),
      propertyImage("orbi-tower-sea-view-batumi", 3),
    ],
    amenities: [
      "Swimming Pool",
      "Spa & Sauna",
      "24/7 Security",
      "Concierge",
      "Beach Access",
      "Fitness Center",
      "Underground Parking",
    ],
    features: ["Sea View", "Furnished", "Balcony", "Air Conditioning", "Smart Lock"],
    roiPercent: 12,
    rentalYieldPercent: 9.5,
    featured: true,
    coordinates: { lat: 41.6445, lng: 41.6417 },
    investmentHighlights: [
      "High tourist demand year-round",
      "Hotel management available",
      "No property tax for 5 years (new build)",
    ],
  },
  {
    id: "2",
    slug: "batumi-marina-penthouse",
    title: "Batumi Marina Penthouse",
    city: "batumi",
    district: "Port District",
    type: "penthouse",
    status: "available",
    priceUsd: 285000,
    pricePerSqmUsd: 2850,
    areaSqm: 100,
    bedrooms: 3,
    bathrooms: 2,
    floor: 32,
    totalFloors: 35,
    yearBuilt: 2023,
    shortDescription:
      "Exclusive penthouse with wraparound terrace overlooking the marina and Black Sea.",
    description:
      "A rare penthouse opportunity in Batumi's newest marina district. Floor-to-ceiling windows, private rooftop terrace, premium Italian finishes, and two dedicated parking spaces. Perfect for discerning investors seeking capital appreciation in Georgia's fastest-growing coastal market.",
    images: [
      propertyImage("batumi-marina-penthouse", 1),
      propertyImage("batumi-marina-penthouse", 2),
      propertyImage("batumi-marina-penthouse", 3),
    ],
    amenities: [
      "Private Terrace",
      "Marina Access",
      "Rooftop Lounge",
      "Smart Home",
      "EV Charging",
      "Wine Cellar",
    ],
    features: ["Marina View", "Private Elevator", "Designer Kitchen", "Jacuzzi"],
    roiPercent: 10,
    rentalYieldPercent: 7.2,
    featured: true,
    coordinates: { lat: 41.6468, lng: 41.6352 },
    investmentHighlights: [
      "Limited penthouse inventory",
      "Marina district premium growth",
      "Eligible for residency pathway",
    ],
  },
  {
    id: "3",
    slug: "old-town-batumi-studio",
    title: "Old Town Heritage Studio",
    city: "batumi",
    district: "Old Town",
    type: "studio",
    status: "available",
    priceUsd: 52000,
    pricePerSqmUsd: 1733,
    areaSqm: 30,
    bedrooms: 0,
    bathrooms: 1,
    floor: 3,
    totalFloors: 5,
    yearBuilt: 2019,
    shortDescription:
      "Charming studio in Batumi's historic Old Town, steps from restaurants and nightlife.",
    description:
      "A beautifully restored studio in Batumi's character-filled Old Town. High ceilings, exposed brick accents, and modern amenities make this an excellent entry-level investment. Strong Airbnb performance with average nightly rates of $45–65.",
    images: [
      propertyImage("old-town-batumi-studio", 1),
      propertyImage("old-town-batumi-studio", 2),
    ],
    amenities: ["High-Speed WiFi", "Fully Furnished", "Historic Building"],
    features: ["Old Town Location", "Renovated", "Rental Ready"],
    roiPercent: 14,
    rentalYieldPercent: 11,
    featured: false,
    coordinates: { lat: 41.6522, lng: 41.6367 },
    investmentHighlights: [
      "Low entry price point",
      "Strong short-term rental demand",
      "Heritage district appeal",
    ],
  },
  {
    id: "4",
    slug: "vake-luxury-apartment-tbilisi",
    title: "Vake Luxury Apartment",
    city: "tbilisi",
    district: "Vake",
    type: "apartment",
    status: "available",
    priceUsd: 195000,
    pricePerSqmUsd: 2437,
    areaSqm: 80,
    bedrooms: 2,
    bathrooms: 2,
    floor: 12,
    totalFloors: 18,
    yearBuilt: 2021,
    shortDescription:
      "Sophisticated two-bedroom in Tbilisi's most prestigious residential district.",
    description:
      "Located in the heart of Vake, Tbilisi's premier neighborhood for diplomats and executives. This apartment features oak flooring, Bosch appliances, floor heating, and views of Mtatsminda Park. Excellent long-term rental potential with expat and corporate tenants.",
    images: [
      propertyImage("vake-luxury-apartment-tbilisi", 1),
      propertyImage("vake-luxury-apartment-tbilisi", 2),
      propertyImage("vake-luxury-apartment-tbilisi", 3),
    ],
    amenities: [
      "Underground Parking",
      "Children's Playground",
      "24/7 Security",
      "Gym",
      "Concierge",
    ],
    features: ["Park View", "Floor Heating", "Premium Finishes", "Storage Room"],
    roiPercent: 8,
    rentalYieldPercent: 6.5,
    featured: true,
    coordinates: { lat: 41.7075, lng: 44.7661 },
    investmentHighlights: [
      "Tbilisi's top residential area",
      "Stable long-term rental market",
      "Capital appreciation track record",
    ],
  },
  {
    id: "5",
    slug: "saburtalo-investment-apartment",
    title: "Saburtalo Investment Apartment",
    city: "tbilisi",
    district: "Saburtalo",
    type: "apartment",
    status: "available",
    priceUsd: 118000,
    pricePerSqmUsd: 1967,
    areaSqm: 60,
    bedrooms: 2,
    bathrooms: 1,
    floor: 8,
    totalFloors: 16,
    yearBuilt: 2020,
    shortDescription:
      "Modern two-bedroom near Tbilisi State University with strong rental demand.",
    description:
      "A smart investment in Saburtalo, Tbilisi's largest and most dynamic district. Close to universities, metro, and shopping centers. High tenant demand from students and young professionals ensures consistent occupancy.",
    images: [
      propertyImage("saburtalo-investment-apartment", 1),
      propertyImage("saburtalo-investment-apartment", 2),
    ],
    amenities: ["Metro Nearby", "Shopping Mall", "Parking", "Balcony"],
    features: ["City View", "New Build", "Ready to Rent"],
    roiPercent: 9,
    rentalYieldPercent: 7.8,
    featured: false,
    coordinates: { lat: 41.7225, lng: 44.7378 },
    investmentHighlights: [
      "University district — constant demand",
      "Metro connectivity",
      "Affordable price per sqm",
    ],
  },
  {
    id: "6",
    slug: "mtatsminda-panorama-villa",
    title: "Mtatsminda Panorama Villa",
    city: "tbilisi",
    district: "Mtatsminda",
    type: "villa",
    status: "reserved",
    priceUsd: 420000,
    pricePerSqmUsd: 2625,
    areaSqm: 160,
    bedrooms: 4,
    bathrooms: 3,
    floor: 1,
    totalFloors: 2,
    yearBuilt: 2022,
    shortDescription:
      "Stunning villa with panoramic Tbilisi skyline views from Mtatsminda hillside.",
    description:
      "An exceptional villa perched on Mtatsminda hillside offering breathtaking views of Tbilisi's old city and modern skyline. Private garden, wine cellar, home office, and premium security. A trophy asset for high-net-worth international investors.",
    images: [
      propertyImage("mtatsminda-panorama-villa", 1),
      propertyImage("mtatsminda-panorama-villa", 2),
      propertyImage("mtatsminda-panorama-villa", 3),
    ],
    amenities: [
      "Private Garden",
      "Wine Cellar",
      "Home Office",
      "Security System",
      "Garage (2 cars)",
    ],
    features: ["Panoramic View", "Private Pool", "Smart Home", "Fireplace"],
    roiPercent: 7,
    rentalYieldPercent: 5.5,
    featured: true,
    coordinates: { lat: 41.6958, lng: 44.7905 },
    investmentHighlights: [
      "Ultra-premium location",
      "Limited villa supply in Tbilisi",
      "Strong capital preservation",
    ],
  },
  {
    id: "7",
    slug: "batumi-boulevard-commercial",
    title: "Boulevard Commercial Unit",
    city: "batumi",
    district: "Boulevard",
    type: "commercial",
    status: "available",
    priceUsd: 165000,
    pricePerSqmUsd: 3300,
    areaSqm: 50,
    bedrooms: 0,
    bathrooms: 1,
    floor: 1,
    totalFloors: 8,
    yearBuilt: 2021,
    shortDescription:
      "Prime ground-floor commercial space on Batumi's main tourist boulevard.",
    description:
      "High-footfall commercial unit on Batumi Boulevard, ideal for retail, café, or service business. Existing tenant lease available with 8% annual yield. Excellent for investors seeking commercial income in Georgia's tourism capital.",
    images: [
      propertyImage("batumi-boulevard-commercial", 1),
      propertyImage("batumi-boulevard-commercial", 2),
    ],
    amenities: ["Street Frontage", "High Foot Traffic", "Existing Tenant"],
    features: ["Boulevard Location", "Lease Income", "Corner Unit"],
    roiPercent: 11,
    rentalYieldPercent: 8,
    featured: false,
    coordinates: { lat: 41.6512, lng: 41.6389 },
    investmentHighlights: [
      "Tourist boulevard location",
      "Existing lease income",
      "Commercial diversification",
    ],
  },
  {
    id: "8",
    slug: "vera-designer-apartment",
    title: "Vera Designer Apartment",
    city: "tbilisi",
    district: "Vera",
    type: "apartment",
    status: "available",
    priceUsd: 158000,
    pricePerSqmUsd: 2257,
    areaSqm: 70,
    bedrooms: 2,
    bathrooms: 1,
    floor: 5,
    totalFloors: 7,
    yearBuilt: 2018,
    shortDescription:
      "Designer-renovated apartment in Tbilisi's trendy Vera district.",
    description:
      "A meticulously renovated apartment in Vera, known for its art galleries, cafés, and creative community. Custom kitchen, designer lighting, and a private balcony overlooking tree-lined streets. Popular with expats and digital nomads.",
    images: [
      propertyImage("vera-designer-apartment", 1),
      propertyImage("vera-designer-apartment", 2),
    ],
    amenities: ["Designer Renovation", "Balcony", "Storage"],
    features: ["Vera District", "Expat Favorite", "Walkable Neighborhood"],
    roiPercent: 9,
    rentalYieldPercent: 7,
    featured: false,
    coordinates: { lat: 41.7012, lng: 44.7845 },
    investmentHighlights: [
      "Trendy central location",
      "Expat rental market",
      "Designer premium",
    ],
  },
];

export function getPropertyBySlug(slug: string): Property | undefined {
  return properties.find((p) => p.slug === slug);
}

export function getFeaturedProperties(): Property[] {
  return properties.filter((p) => p.featured);
}

export function filterProperties(filters: {
  city?: string;
  type?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: string;
  query?: string;
}): Property[] {
  return properties.filter((p) => {
    if (filters.city && filters.city !== "all" && p.city !== filters.city)
      return false;
    if (filters.type && filters.type !== "all" && p.type !== filters.type)
      return false;
    if (filters.minPrice && p.priceUsd < filters.minPrice) return false;
    if (filters.maxPrice && p.priceUsd > filters.maxPrice) return false;
    if (
      filters.bedrooms &&
      filters.bedrooms !== "all" &&
      p.bedrooms !== Number(filters.bedrooms)
    )
      return false;
    if (filters.query) {
      const q = filters.query.toLowerCase();
      const haystack =
        `${p.title} ${p.district} ${p.city} ${p.type}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}
