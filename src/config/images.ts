/** Local static image paths — no third-party CDN dependencies */

export const marketingImages = {
  hero: "/images/marketing/hero.jpg",
  batumiSkyline: "/images/marketing/batumi-skyline.jpg",
  tbilisiOldTown: "/images/marketing/tbilisi-old-town.jpg",
  aboutHero: "/images/marketing/about-hero.jpg",
  aboutTeam: "/images/marketing/about-team.jpg",
} as const;

export const propertyImage = (slug: string, index: number) =>
  `/images/properties/${slug}-${index}.jpg`;
