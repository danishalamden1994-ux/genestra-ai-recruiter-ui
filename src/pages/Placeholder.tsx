import type { LucideIcon } from 'lucide-react'
import { EmptyState } from '../components/ui/EmptyState'
import { PageHeader } from '../components/ui/PageHeader'

type PlaceholderProps = {
  description: string
  emptyDescription: string
  emptyTitle: string
  icon: LucideIcon
  title: string
}

export default function Placeholder({
  description,
  emptyDescription,
  emptyTitle,
  icon,
  title,
}: PlaceholderProps) {
  return (
    <div className="page-content">
      <PageHeader description={description} eyebrow="Genestra AI Recruiter" title={title} />
      <section className="panel placeholder-panel">
        <EmptyState
          description={emptyDescription}
          icon={icon}
          title={emptyTitle}
        />
        <p className="placeholder-footnote">This area is reserved for a future development stage.</p>
      </section>
    </div>
  )
}
