import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { SearchX } from 'lucide-react'

type EmptyStateProps = {
  title: string
  description: string
  icon?: LucideIcon
  action?: ReactNode
  compact?: boolean
}

export function EmptyState({ title, description, icon: Icon = SearchX, action, compact = false }: EmptyStateProps) {
  return (
    <div className={`empty-state ${compact ? 'empty-state-compact' : ''}`}>
      <div aria-hidden="true" className="empty-state-icon"><Icon size={22} strokeWidth={1.7} /></div>
      <h3>{title}</h3>
      <p>{description}</p>
      {action && <div className="empty-state-action">{action}</div>}
    </div>
  )
}
