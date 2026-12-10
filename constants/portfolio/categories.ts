export const PORTFOLIO_CATEGORIES = {
  weddings: {
    title: "Weddings",
    description: "Timeless moments and meaningful celebrations.",
  },
  lifestyle: {
    title: "Lifestyle",
    description: "Authentic personalities and individual stories.",
  },
  events: {
    title: "Events",
    description: "Preserving the atmosphere of special occasions.",
  },
} as const

export type PortfolioCategory = keyof typeof PORTFOLIO_CATEGORIES


export const FEATURED_WORK = {
  eyebrow: "A COLLECTION OF MOMENTS",
  heading: "Stories Worth Remembering",
  description:
    "Every photograph tells a story. Explore a collection of moments, emotions, and memories captured with intention.",

  categories: [
    {
      title: "Weddings",
      description: "Timeless moments and meaningful celebrations.",
      href: "/portfolio/weddings/",
      image: "/images/featured/sample-image.jpeg",
    },
    {
      title: "Lifestyle",
      description: "Authentic personalities and individual stories.",
      href: "/portfolio/lifestyle/",
      image: "/images/featured/sample-image-2.jpeg",
    },
    {
      title: "Events",
      description: "Preserving the atmosphere of special occasions.",
      href: "/portfolio/events",
      image: "/images/featured/sample-image-3.jpeg",
    },
  ],
}