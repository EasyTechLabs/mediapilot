import { OWNER, type OwnerField } from "@/lib/site";

type Props = {
  field: keyof typeof OWNER;
  /** Render the confirmed value as a mailto link (for email fields). */
  asEmail?: boolean;
};

/**
 * Renders an owner-supplied value, or a highly visible placeholder while the
 * value is unresolved. The `data-owner-placeholder` attribute is counted by
 * scripts/check-site.mjs, which blocks a release while any remain.
 */
export function Owner({ field, asEmail = false }: Props) {
  const f: OwnerField = OWNER[field];
  if (f.value !== null) {
    return asEmail ? <a href={`mailto:${f.value}`}>{f.value}</a> : <>{f.value}</>;
  }
  return (
    <mark className="placeholder" data-owner-placeholder={field}>
      [Owner to confirm: {f.label}
      {f.provisional ? ` — ${f.provisional}` : ""}]
    </mark>
  );
}
