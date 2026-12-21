export const sections = [
  { label: "Features", href: "/features/" },
  { label: "Business types", href: "/business/" },
  { label: "Tools", href: "/tools/" },
  { label: "Guides", href: "/guides/" },
] as const;

export const legal = [
  { label: "About BolCash", href: "/about/" },
  { label: "Contact and grievance", href: "/contact/" },
  { label: "Privacy policy", href: "/privacy/" },
  { label: "Delete my BolCash account", href: "/privacy/#delete-account" },
  { label: "Terms of use", href: "/terms/" },
] as const;

// The language hubs. Confirm each language before launch.
export const languages = [
  { code: "en", label: "English", href: "/" },
  { code: "hi", label: "हिन्दी", href: "/hi/" },
  { code: "te", label: "తెలుగు", href: "/te/" },
  { code: "ta", label: "தமிழ்", href: "/ta/" },
  { code: "kn", label: "ಕನ್ನಡ", href: "/kn/" },
] as const;
