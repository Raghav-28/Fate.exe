export function HistoryNote({ names }: { names: string[] }) {
  if (names.length === 0) return null

  const shown = names.slice(0, 8)
  const extra = names.length - shown.length

  return (
    <p className="history-note">
      <span className="history-label">Seen before</span>
      {shown.join(' · ')}
      {extra > 0 ? ` · +${extra} more` : ''}
    </p>
  )
}
