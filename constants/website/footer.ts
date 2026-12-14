import { Label } from "@/components/ui/label";

export const FOOTER_CONTENT = {
  brand: {
    name: "Chrishna Photography",
    tagline: "EVERY STORY DESERVES TO BE SEEN.",
    description:
      "Capturing genuine moments and creating timeless imagery that tells your story.",
  },

  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Contact", href: "/contact" },
    { label: "Services", href: "/services"}
  ],

  portfolio: [
    { label: "Weddings", href: "/portfolio/weddings" },
    { label: "Lifestyle", href: "/portfolio/lifestyle" },
    { label: "Events", href: "/portfolio/events" },
  ],

  social: [
    {
      label: "Instagram",
      href: "https://www.instagram.com/",
    },
    {
        label: "Twitter/X",
        href: "https://www.twitter.com/"
    },
    {
        label: "Facebook",
        href: "https://www.facebook.com/"
    },
  ],

  copyright: "All rights reserved.",
}
