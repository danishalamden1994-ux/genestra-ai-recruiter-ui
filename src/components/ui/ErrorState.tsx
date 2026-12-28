import { AlertCircle } from 'lucide-react'

export function ErrorState({ title = 'Something went wrong', description }: { title?: string; description: string }) {
  return (
    <div className="error-state" role="alert">
      <AlertCircle aria-hidden="true" size={20} />
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  )
}
