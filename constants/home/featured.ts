export const FEATURED_WORK = {
  eyebrow: "A COLLECTION OF MOMENTS",
  heading: "Stories Worth Remembering",
  description:
    "Every photograph tells a story. Explore a collection of moments, emotions, and memories captured with intention.",

  categories: [
    {
      id: "weddings",
      title: "Wedding Photography",
      description:
        "From the anticipation of getting ready to the final dance, we capture the emotions, details, and unforgettable moments of your wedding day.",
      image: "/images/placeholders/services/service/wedding_photography.jpeg",
      imageAlt: "Wedding couple sharing a romantic moment",
      href: "/Portfolio/weddings",
    },
    {
      id: "lifestyle",
      title: "Lifestyle Photography",
      description:
        "Natural, relaxed photography that captures authentic personalities, meaningful connections, and everyday stories.",
      image: "/images/placeholders/lifestyle_portrait.jpeg",
      imageAlt: "Natural lifestyle photography session",
      href: "/Portfolio/lifestyle",
    },
    {
      id: "events",
      title: "Event Photography",
      description:
        "Thoughtfully documented celebrations and special occasions, preserving the atmosphere and moments you'll want to revisit.",
      image: "/images/placeholders/events_photo.jpeg",
      imageAlt: "Photographer documenting a special event",
      href: "/Portfolio/events",
    },
    {
      id: "corporate",
      title: "Corporate Photography",
      description: "Professional imagery that brings your brand, team, and vision into focus. From polished headshots to authentic workplace moments.",
      image: "/images/placeholders/portfolio/categories/corporate_photography.jpeg",
      imageAlt: "Professional corporate photography",
      href: "/Portfolio/corporate",
    },
    {
      id: "portraits",
      title: "Portrait Photography",
      description:
        "Personalized portrait sessions that celebrate individuality, confidence, and the moments that make you who you are.",
      image: "/images/placeholders/services/service/personal_portrait.jpeg",
      imageAlt: "Professional portrait photography",
      href: "/Portfolio/portraits",
    },
    {
      id: "family",
      title: "Family Photography",
      description:
        "Preserve the connections, laughter, and little moments that make your family unique with timeless photographs.",
      image: "/images/placeholders/services/service/family_portrait.jpeg",
      imageAlt: "Family sharing a joyful moment together",
      href: "/Portfolio/family",
    },
  ],
} as const

export type FeaturedWork = keyof typeof FEATURED_WORK