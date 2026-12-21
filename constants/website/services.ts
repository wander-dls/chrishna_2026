
export const SERVICES_PAGE = {
  hero: {
    eyebrow: "THE EXPERIENCE",
    heading: "Photography That Tells Your Story.",
    description:
      "From meaningful celebrations to everyday moments, we create timeless imagery that captures the people, emotions, and stories worth remembering.",
    image: "/images/placeholders/services/hero/wedding_2.jpeg",
    imageAlt: "A photographer capturing a meaningful moment",
  },

  introduction: {
    eyebrow: "WHAT WE OFFER",
    heading: "Every Story Deserves Its Own Perspective.",
    description:
      "Every session is an opportunity to create something meaningful. Whether you're celebrating a milestone, documenting a special occasion, or simply preserving life's beautiful moments, we're here to bring your vision to life.",
  },

  services: [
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

  packages: {
    eyebrow: "INVEST IN YOUR MEMORIES",
    heading: "Photography Packages",
    description:
      "Thoughtfully designed experiences to make preserving your memories simple and meaningful.",

    items: [
      {
        id: "essential",
        name: "Essential",
        description: "A beautiful introduction to professional photography.",
        price: "Starting at $250",
        features: [
          "Up to 1 hour of photography",
          "One photography location",
          "20 professionally edited images",
          "Private online gallery",
        ],
        featured: false,
        cta: "INQUIRE NOW",
      },
      {
        id: "signature",
        name: "Signature",
        description: "A little more time to capture every meaningful detail.",
        price: "Starting at $450",
        features: [
          "Up to 2 hours of photography",
          "Up to two locations",
          "40 professionally edited images",
          "Private online gallery",
          "Print release included",
        ],
        featured: true,
        cta: "INQUIRE NOW",
      },
      {
        id: "premium",
        name: "Premium",
        description: "A complete photography experience with extra flexibility.",
        price: "Starting at $750",
        features: [
          "Up to 4 hours of photography",
          "Multiple locations",
          "75 professionally edited images",
          "Private online gallery",
          "Print release included",
          "Priority gallery delivery",
        ],
        featured: false,
        cta: "INQUIRE NOW",
      },
    ],
  },

  process: {
    eyebrow: "THE PROCESS",
    heading: "From First Conversation to Final Gallery.",
    steps: [
      {
        number: "01",
        title: "Get in Touch",
        description:
          "Tell us about your vision, the occasion, and what you'd love to capture.",
      },
      {
        number: "02",
        title: "Plan Your Session",
        description:
          "We'll discuss the details and create a photography experience that fits your needs.",
      },
      {
        number: "03",
        title: "Enjoy the Experience",
        description:
          "Relax, be yourself, and let us capture the moments as they unfold.",
      },
      {
        number: "04",
        title: "Relive the Memories",
        description:
          "Receive your beautifully edited photographs through a private online gallery.",
      },
    ],
  },

  cta: {
    eyebrow: "LET'S CREATE SOMETHING MEANINGFUL",
    heading: "Let's Tell Your Story.",
    description:
      "Have a special moment in mind? We'd love to hear about it and help bring your vision to life.",
    buttonLabel: "START A CONVERSATION",
    href: "/Contact",
  },
} as const
