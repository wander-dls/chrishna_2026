
import type { BehindTheLensImageLayout } from "@/types/website"

export const ABOUT_PAGE = {
  hero: {
    eyebrow: "BEHIND THE LENS",
    heading: "Every Story Deserves To Be Remembered.",
    description:
      "A little about the art, the vision, and the passion behind Chrishna Photography.",
      imageCaption: "Every frame holds a moment. Every moment tells a story.",
    image: "/images/placeholders/about/about-hero-img.jpeg",
    imageAlt: "A beautiful moment captured through photography",
  },

  story: {
    eyebrow: "OUR STORY",
    heading: "More Than Just Photography.",
    description:
      "Photography has always been about more than capturing beautiful images. It's about preserving the emotions, connections, and little details that make every moment unforgettable.",
    secondaryDescription:
      "At Chrishna Photography, every session is approached with creativity, intention, and a genuine appreciation for storytelling. From intimate celebrations to life's everyday milestones, the goal is to create imagery that feels natural, meaningful, and timeless.",
    closingStatement:
      "Because the most meaningful photographs aren't simply seen — they're felt, remembered, and cherished for years to come.",
    imageCaption: "Behind every photograph is a story worth telling.",
    image: "/images/placeholders/about/our-story-img.jpeg",
    imageAlt: "A photographer capturing a meaningful moment",
  },

  philosophy: {
    eyebrow: "OUR PHILOSOPHY",
    heading: "The Beauty Is in the Moments.",
    description:
      "The most meaningful photographs often come from the moments that happen naturally. A genuine smile, a quiet embrace, a shared laugh, or a fleeting glance. These are the moments worth preserving.",
    secondaryDescription:
      "Our approach is centered on creating an experience where people feel comfortable being themselves, allowing authentic emotions and meaningful connections to take center stage.",
    image: "/images/placeholders/about/philosophy-img.jpeg",
    imageAlt: "An authentic and emotional photography moment",
  },

  behindTheLens: {
    eyebrow: "BEHIND THE WORK",
    heading: "A Glimpse Behind the Lens.",
    description:
      "Every photograph is the result of thoughtful preparation, creative vision, and an appreciation for the details that make each story unique.",
    images: [
      {
        id: "photography-process",
        src: "/images/placeholders/about/behind-work-1.jpeg",
        alt: "A photographer capturing a special moment",
        layout: "featured"
      },
      {
        id: "creative-details",
        src: "/images/placeholders/about/behind-work-2.jpeg",
        alt: "Photography equipment and creative details",
        layout: "wide"
      },
      {
        id: "captured-moments",
        src: "/images/placeholders/about/behind-work-3.jpeg",
        alt: "A beautiful moment captured during a photography session",
        layout: "wide"
      },
    ],
  },

  values: {
    eyebrow: "WHAT MATTERS TO US",
    heading: "The Values Behind Every Frame.",
    description:
      "Our approach is guided by the things that make photography meaningful.",
    items: [
      {
        id: "authenticity",
        number: "01",
        title: "Authenticity",
        description:
          "Capturing genuine emotions and natural moments that reflect who you truly are.",
      },
      {
        id: "connection",
        number: "02",
        title: "Connection",
        description:
          "Creating meaningful experiences built around people, relationships, and shared moments.",
      },
      {
        id: "creativity",
        number: "03",
        title: "Creativity",
        description:
          "Approaching every session with an artistic eye and a thoughtful creative perspective.",
      },
      {
        id: "storytelling",
        number: "04",
        title: "Timeless Storytelling",
        description:
          "Creating photographs that remain meaningful long after the moment has passed.",
      },
    ],
  },

  cta: {
    eyebrow: "LET'S CREATE SOMETHING MEANINGFUL",
    heading: "Your Story Deserves to Be Remembered.",
    description:
      "Every story is unique, and we'd love the opportunity to help you tell yours.",
    buttonLabel: "GET IN TOUCH",
    href: "/Contact",
  },
} as const

export const IMAGE_LAYOUT: Record<BehindTheLensImageLayout, string> = {
  featured: "aspect-4/5 md:col-span-6 md:row-span-2",
  wide: "aspect-16/10 md:col-span-6",
  square: "aspect-square md:col-span-4"
}