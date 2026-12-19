import { STATUS_LABEL, type Status } from "@/lib/capabilities";

export function StatusBadge({ status }: { status: Status }) {
  return <span className={`badge badge-${status}`}>{STATUS_LABEL[status]}</span>;
}
