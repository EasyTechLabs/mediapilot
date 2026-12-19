/**
 * Capability status register. Keep this truthful: it is the public statement
 * of what MediaPilot does today. Update a status only when the underlying
 * capability has actually changed.
 *
 * Status meanings:
 *  - "in-use":      implemented, tested and used in the owner's own operation
 *  - "built-off":   implemented and tested, but switched off / not yet activated
 *  - "experimental":works in limited tests; not relied on for production output
 *  - "planned":     designed or intended, not built
 *  - "not-offered": deliberately not provided under the current design
 */

export type Status = "in-use" | "built-off" | "experimental" | "planned" | "not-offered";

export const STATUS_LABEL: Record<Status, string> = {
  "in-use": "In use",
  "built-off": "Built — not activated",
  experimental: "Experimental",
  planned: "Planned",
  "not-offered": "Not offered by design",
};

export type Capability = {
  name: string;
  summary: string;
  status: Status;
  note?: string;
};

export type CapabilityGroup = { title: string; items: Capability[] };

export const CAPABILITIES: CapabilityGroup[] = [
  {
    title: "Research and planning",
    items: [
      {
        name: "Topic research",
        summary: "Gathers public sources on a topic and drafts a sourced research brief for the owner.",
        status: "in-use",
        note: "May use a remote AI provider, but only for public information.",
      },
      {
        name: "Content planning",
        summary: "Turns approved research into a content plan for a specific channel.",
        status: "in-use",
        note: "Runs on local models only.",
      },
    ],
  },
  {
    title: "Creation",
    items: [
      {
        name: "Script preparation",
        summary: "Drafts scripts from approved sources. Every script is reviewed by a person before use.",
        status: "in-use",
        note: "Runs on local models only; AI drafts are never treated as final.",
      },
      {
        name: "AI narration",
        summary: "Generates voice narration from an approved script on the owner's own computer.",
        status: "experimental",
        note: "Validated in limited tests with memory safeguards.",
      },
      {
        name: "Video assembly",
        summary: "Combines visuals, narration and text overlays into a draft video for review.",
        status: "experimental",
      },
      {
        name: "AI music generation",
        summary: "Original background music generated locally.",
        status: "experimental",
        note: "Not currently used for published material.",
      },
    ],
  },
  {
    title: "Review, approval and rights",
    items: [
      {
        name: "Human approval workflow",
        summary:
          "Each significant step waits for an explicit owner decision. An approval is bound to the exact content it covers.",
        status: "in-use",
      },
      {
        name: "Rights and provenance register",
        summary:
          "Records the source, licence and evidence for every component of a video. Publishing is blocked until rights are verified.",
        status: "in-use",
      },
      {
        name: "Owner control by WhatsApp",
        summary: "Lets the owner review and approve items from their phone.",
        status: "built-off",
        note: "Currently switched off.",
      },
    ],
  },
  {
    title: "YouTube",
    items: [
      {
        name: "Channel connection",
        summary:
          "Connects a YouTube channel with Google OAuth, using three narrowly scoped permissions. Each channel has its own separate connection.",
        status: "built-off",
        note: "No channel is connected at present.",
      },
      {
        name: "Private uploads",
        summary: "Uploads an approved video to the connected channel as private.",
        status: "built-off",
        note: "The upload switch is off; when on, uploads are always private.",
      },
      {
        name: "Public publishing through the API",
        summary: "Making a video public or scheduling it automatically.",
        status: "not-offered",
        note: "The owner makes videos public manually in YouTube Studio.",
      },
      {
        name: "Performance summaries",
        summary: "Reads YouTube Analytics for the owner's channel and returns short summaries to the owner.",
        status: "built-off",
        note: "Available once a channel is connected.",
      },
      {
        name: "Performance-led improvement",
        summary: "Using analytics to suggest improvements to future content plans.",
        status: "planned",
      },
    ],
  },
];
