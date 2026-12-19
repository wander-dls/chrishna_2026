export const PORTFOLIO_HEADING = {
  eyebrow: "THE ART OF STORYTELLING",
  heading: "Every Story Deserves to Be Seen.",
  description: "Explore a collection of meaningful moments, genuine connections, and timeless imagery. From intimate celebrations to personal portraits, discover the stories captured through our lens."

}

export const PORTFOLIO_CATEGORIES_INFO = {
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
  portraits: {
    title: "Portraits",
    description: "Capturing individuality, personality, and personal stories."
  },
  family: {
    title: "Family",
    description: "Preserving the connections and moments that bring families together."
  }

} as const

export type PortfolioCategoryInfo = keyof typeof PORTFOLIO_CATEGORIES_INFO

export const PORTFOLIO_CATEGORIES = {
  categories: [
    {
      title: "Weddings",
      description: "Timeless moments and meaningful celebrations.",
      image: "/images/placeholders/portfolio/categories/wedding_photography.jpeg",
      imageAlt: "Wedding couple sharing a romantic moment",
      href: "/Portfolio/weddings",
    },
  {
      title: "Lifestyle",
      description: "Authentic personalities and individual stories.",
      image: "/images/placeholders/lifestyle_portrait.jpeg",
      imageAlt: "Natural lifestyle photography session",
      href: "/Portfolio/lifestyle",
    },
    {
      title: "Events",
      description: "Preserving the atmosphere of special occasions.",
      image: "/images/placeholders/events_photo.jpeg",
      imageAlt: "Photographer documenting a special event",
      href: "/Portfolio/events",
    },
    {
      title: "Portraits",
      description: "Capturing individuality, personality, and personal stories.",
      image: "/images/placeholders/portfolio/categories/personal_portrait.jpeg",
      imageAlt: "Professional portrait photography",
      href: "/Portfolio/portraits",
    },
    {
      title: "Family",
      description: "Preserving the connections and moments that bring families together.",
      image: "/images/placeholders/services/service/family_portrait.jpeg",
      imageAlt: "Family sharing a joyful moment together",
      href: "/Portfolio/family",
    },
  ]
} as const

export type PortfolioCategory = keyof typeof PORTFOLIO_CATEGORIES