export const STEPS = [
  {
    key: "research",
    title: "Research",
    who: "AI-assisted",
    body: "Public sources are gathered and summarised into a research brief with references.",
  },
  {
    key: "plan",
    title: "Plan",
    who: "AI-assisted",
    body: "A channel-specific content plan is drafted from the approved research.",
  },
  {
    key: "create",
    title: "Create",
    who: "AI-assisted",
    body: "Scripts, narration, visuals and a draft video are prepared on the owner's computer.",
  },
  {
    key: "review",
    title: "Review",
    who: "Owner",
    body: "The owner checks the content, the facts and the rights record for every component.",
  },
  {
    key: "approve",
    title: "Approve",
    who: "Owner",
    body: "An explicit approval is recorded and bound to the exact content it covers.",
  },
  {
    key: "publish",
    title: "Publish",
    who: "Owner",
    body: "The approved video is uploaded as private. The owner makes it public in YouTube Studio.",
  },
  {
    key: "analyse",
    title: "Analyse",
    who: "AI-assisted",
    body: "YouTube Analytics is read for the owner's channel and summarised for the owner.",
  },
] as const;

export function WorkflowRail() {
  return (
    <ol className="workflow" aria-label="MediaPilot workflow">
      {STEPS.map((s, i) => (
        <li key={s.key} className={`workflow-step${s.who === "Owner" ? " is-owner" : ""}`}>
          <span className="workflow-index" aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3>{s.title}</h3>
          <p className="workflow-who">{s.who === "Owner" ? "Owner decision" : "AI-assisted, owner-supervised"}</p>
          <p>{s.body}</p>
        </li>
      ))}
    </ol>
  );
}
