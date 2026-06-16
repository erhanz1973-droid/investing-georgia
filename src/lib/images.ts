/** Local static image paths — no third-party CDN dependencies */

export const brandImages = {
  logo: "/images/logo.png",
} as const;

export const marketingImages = {
  hero: "/images/marketing/hero.png",
  batumiSkyline: "/images/developers/alliance-group/renaissance/hero.png",
  tbilisiOldTown: "/images/developers/alliance-group/highline/hero.png",
  aboutHero: "/images/marketing/about-hero.jpg",
  aboutTeam: "/images/marketing/about-team.jpg",
  allianceProjectsBanner: "/images/marketing/alliance-projects-banner.png",
} as const;

export const propertyImage = (slug: string, index: number) =>
  `/images/properties/${slug}-${index}.jpg`;
