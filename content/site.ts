export const site = {
  name: "Torbay Sweeps",
  legalName: "Torbay Sweeps",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://torbaysweeps.co.uk").replace(/\/$/, ""),
  phone: "07770 014140",
  phoneHref: "tel:07770014140",
  phoneE164: "+447770014140",
  email: "peter@torbaysweeps.co.uk",
  areas: ["Brixham", "Paignton", "Torquay", "South Hams"],
  socials: {
    facebook: "https://facebook.com/torbaysweeps/",
    instagram: "https://www.instagram.com/torbaysweeps/",
  },
  credit: { name: "Tango Brown", url: "https://tangobrown.com" },
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Services", href: "/#services", hasMenu: true },
  { label: "FAQs", href: "/information/" },
  { label: "Contact", href: "/contact/" },
] as const;
