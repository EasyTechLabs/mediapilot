/**
 * Single source of truth for site identity and owner-supplied details.
 *
 * Every value set to `null` below is an UNRESOLVED OWNER DECISION (see
 * OWNER_DECISIONS.md). While any value is null, the pages render a clearly
 * visible placeholder and a "draft" notice, and `npm run check:release`
 * fails. Do not replace a null with a guess: only the owner can supply these.
 */

export const SITE = {
  name: "MediaPilot",
  brand: "EasyTechLabs",
  url: "https://mediapilot.esytol.com",
  tagline: "Owner-controlled AI media production",
  description:
    "MediaPilot is an AI-assisted media production and channel-management platform in which every publishing decision stays with the channel owner. Uploads are private; the owner decides what becomes public.",
  sourceRepository: "https://github.com/EasyTechLabs/mediapilot",
} as const;

export type OwnerField = {
  /** Value supplied by the owner, or null while unresolved. */
  value: string | null;
  /** Human-readable label shown in the placeholder. */
  label: string;
  /** Optional provisional note (never presented as confirmed). */
  provisional?: string;
};

export const OWNER: Record<
  | "operatorName"
  | "brandStatus"
  | "supportEmail"
  | "privacyEmail"
  | "jurisdiction"
  | "address"
  | "effectiveDate"
  | "deletionTimeframe"
  | "retentionPeriod",
  OwnerField
> = {
  operatorName: { value: null, label: "legal operator name" },
  brandStatus: {
    value: null,
    label: "legal status of EasyTechLabs (registered entity, trading name or project brand)",
  },
  supportEmail: { value: null, label: "public support email address" },
  privacyEmail: { value: null, label: "privacy contact email address" },
  jurisdiction: {
    value: null,
    label: "governing law and jurisdiction",
    provisional: "provisionally India",
  },
  address: { value: null, label: "business or correspondence address (if required)" },
  effectiveDate: { value: null, label: "effective date" },
  deletionTimeframe: { value: null, label: "deletion completion timeframe" },
  retentionPeriod: { value: null, label: "confirmed retention period" },
};

/** True only when every owner field has a confirmed value. */
export const RELEASE_READY = Object.values(OWNER).every((f) => f.value !== null);

export const LAST_REVIEWED = "19 December 2026";

export const NAV = [
  { href: "/features", label: "Product" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/security", label: "Security" },
  { href: "/privacy", label: "Privacy" },
  { href: "/contact", label: "Contact" },
] as const;

export const LEGAL_NAV = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/data-deletion", label: "Data Deletion" },
  { href: "/security", label: "Security" },
  { href: "/contact", label: "Contact" },
] as const;

/** External references used on legal pages (official Google/YouTube URLs). */
export const EXTERNAL = {
  googlePermissions: "https://myaccount.google.com/permissions",
  googlePrivacy: "https://policies.google.com/privacy",
  youtubeTerms: "https://www.youtube.com/t/terms",
  googleApiUserDataPolicy: "https://developers.google.com/terms/api-services-user-data-policy",
  youtubeStudio: "https://studio.youtube.com",
} as const;
