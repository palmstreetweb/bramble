export interface SocialLink {
  name: string;
  href: string;
}

export interface BrandPalette {
  accent: string;
  onAccent: string;
  bg: string;
  ink: string;
  inkMuted: string;
}

export interface BusinessDetails {
  name: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  url: string;
  socials: SocialLink[];
  brand: BrandPalette;
}

export const business: BusinessDetails = {
  name: "Bramble",
  tagline: "A flower studio in Greenpoint. Weekly subscriptions, weddings, and Saturday market stand at McCarren Park.",
  email: "hello@bramble.palmstreetweb.design",
  phone: "(718) 555-0114",
  address: "94 Java Street, Brooklyn, NY 11222",
  url: "https://bramble.palmstreetweb.design",
  socials: [
    { name: "Instagram", href: "https://instagram.com/bramble.bk" },
    { name: "TikTok", href: "https://tiktok.com/@bramble.bk" },
    { name: "Newsletter", href: "https://bramble.substack.com" },
  ],
  brand: {
    accent: "#C76A82",
    onAccent: "#FBF6F0",
    bg: "#FBF6F0",
    ink: "#2A2228",
    inkMuted: "#7B6770",
  },
};
