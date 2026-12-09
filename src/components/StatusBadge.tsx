import type { ProjectStatus } from '../types'

const LABELS: Record<ProjectStatus, string> = {
  shipped: 'Shipped',
  'in-progress': 'In Progress',
  archived: 'Archived',
}

export default function StatusBadge({ status }: { status: ProjectStatus }) {
  return <span className={`badge badge-${status}`}>{LABELS[status] ?? status}</span>
}