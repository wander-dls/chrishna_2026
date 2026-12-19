import { siInstagram, siX, siFacebook } from "simple-icons"

export const CONTACT_CONTENT = {
  hero: {
    eyebrow: "GET IN TOUCH",
    heading: "Let's Tell Your Story.",
    description:
      "Whether you're planning a wedding, celebrating a milestone, or simply looking to preserve meaningful moments, we'd love to hear from you. Tell us a little about your vision, and let's create something unforgettable together.",
    image: "/images/placeholders/form/temp-form-pic.jpeg",
    imageAlt: "Photography portfolio preview",
  },
  information: {
    eyebrow: "LET'S CONNECT",
    heading: "We'd Love to Hear From You.",
    description:
      "Every meaningful photograph begins with a conversation. Tell us about the moments you want to preserve, and let's create something beautiful together.",
  },
  socials: [
    {
      label: "Instagram",
      href: "https://www.instagram.com/",
      icon: siInstagram
    },
    {
        label: "Twitter/X",
        href: "https://www.twitter.com/",
        icon: siX
    },
    {
        label: "Facebook",
        href: "https://www.facebook.com/",
        icon: siFacebook
    },
  ],
} as const

