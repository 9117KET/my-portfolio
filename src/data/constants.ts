// Site-wide facts: name, tagline, meta, navigation, contact links, CV.
// Every string here is public.

export const siteName = "Kinlo Tangiri";

/** The only h1 on the home page. */
export const tagline =
  "I turn manual work into software, and use AI where it helps.";

/** One title for the home page, in index.html and in Helmet. */
export const siteTitle =
  "Kinlo Tangiri, software engineer for AI applications and digitalisation";

export const siteDescription =
  "Software engineer in Germany. I build AI applications and digitalise manual work. B.Sc. Computer Science, M.Sc. Artificial Intelligence student at FAU.";

/** Canonical host, no trailing slash. */
export const siteUrl = "https://www.kinloephraim.com";

export interface NavLinkItem {
  label: string;
  to: string;
  /** Other path prefixes that mark this item as the current page. */
  alsoActiveOn?: string[];
}

/** Main navigation, in this order. "Download CV" is a separate button. */
export const navLinks: NavLinkItem[] = [
  { label: "Work", to: "/work" },
  { label: "Experience", to: "/experience" },
  { label: "Writing", to: "/writing", alsoActiveOn: ["/blog"] },
  { label: "Reading", to: "/reading" },
];

export const cvLink =
  "https://drive.google.com/file/d/1CM5guMhGqAP6IXEqFfAu2TynHD5r5rgu/view?usp=sharing";

export const email = "kinlotangiri1@gmail.com";

export interface Contact {
  id: "github" | "linkedin" | "x" | "email";
  name: string;
  link: string;
}

export const contacts: Contact[] = [
  { id: "email", name: "Email", link: `mailto:${email}` },
  {
    id: "linkedin",
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/kinlo-ephriam-tangiri-a70113218/",
  },
  { id: "github", name: "GitHub", link: "https://github.com/9117KET" },
  { id: "x", name: "X", link: "https://x.com/KinloEphriam" },
];

export function contactLink(id: Contact["id"]): string {
  const contact = contacts.find((c) => c.id === id);
  if (!contact) throw new Error(`No contact with id "${id}"`);
  return contact.link;
}
