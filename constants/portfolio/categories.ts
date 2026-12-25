export const PORTFOLIO_HEADING = {
  eyebrow: "THE ART OF STORYTELLING",
  heading: "Every Story Deserves to Be Seen.",
  description: "Explore a collection of meaningful moments, genuine connections, and timeless imagery. From intimate celebrations to personal portraits, discover the stories captured through our lens."
}



export const PORTFOLIO_CATEGORIES_INFO = {
  weddings: {
    eyebrow: "EXPLORE OUR WEDDING COLLECTION",
    title: "Weddings",
    description: "Timeless moments and meaningful celebrations.",
  },
  lifestyle: {
    eyebrow: "EXPLORE OUR LIFESTYLE COLLECTION",
    title: "Lifestyle",
    description: "Authentic personalities and individual stories.",
  },
  events: {
    eyebrow: "EXPLORE OUR EVENTS COLLECTION",
    title: "Events",
    description: "Preserving the atmosphere of special occasions.",
  },
  corporate: {
    eyebrow: "EXPLORE OUR CORPORATE COLLECTION",
    title: "Corporate",
    description: "Professional imagery that captures people, brands, and business stories.",
  },
  portraits: {
    eyebrow: "EXPLORE OUR PORTRAIT COLLECTION",
    title: "Portraits",
    description: "Capturing individuality, personality, and personal stories."
  },
  family: {
    eyebrow: "EXPLORE OUR FAMILY COLLECTION",
    title: "Family",
    description: "Preserving the connections and moments that bring families together."
  },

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
      linkLabel: "VISIT GALLERY"
    },
  {
      title: "Lifestyle",
      description: "Authentic personalities and individual stories.",
      image: "/images/placeholders/portfolio/categories/lifestyle_portrait.jpeg",
      imageAlt: "Natural lifestyle photography session",
      href: "/Portfolio/lifestyle",
      linkLabel: "VISIT GALLERY"
    },
    {
      title: "Events",
      description: "Preserving the atmosphere of special occasions.",
      image: "/images/placeholders/portfolio/categories/events_photo.jpeg",
      imageAlt: "Photographer documenting a special event",
      href: "/Portfolio/events",
      linkLabel: "VISIT GALLERY"
    },
    {
      title: "Corporate",
      description: "Professional photography for businesses, teams, and personal brands.",
      image: "/images/placeholders/portfolio/categories/corporate_photography.jpeg",
      imageAlt: "Professional corporate photography",
      href: "/Portfolio/corporate",
      linkLabel: "VISIT GALLERY"
    },
    {
      title: "Portraits",
      description: "Capturing individuality, personality, and personal stories.",
      image: "/images/placeholders/portfolio/categories/personal_portrait.jpeg",
      imageAlt: "Professional portrait photography",
      href: "/Portfolio/portraits",
      linkLabel: "VISIT GALLERY"
    },
    {
      title: "Family",
      description: "Preserving the connections and moments that bring families together.",
      image: "/images/placeholders/services/service/family_portrait.jpeg",
      imageAlt: "Family sharing a joyful moment together",
      href: "/Portfolio/family",
      linkLabel: "VISIT GALLERY"
    }
  ]
} as const

export type PortfolioCategory = keyof typeof PORTFOLIO_CATEGORIES 