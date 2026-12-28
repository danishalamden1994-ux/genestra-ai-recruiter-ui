export function LoadingState({ label = 'Loading content' }: { label?: string }) {
  return (
    <div aria-label={label} aria-live="polite" className="loading-state" role="status">
      <span aria-hidden="true" className="loading-indicator" />
      <span>{label}</span>
    </div>
  )
}
