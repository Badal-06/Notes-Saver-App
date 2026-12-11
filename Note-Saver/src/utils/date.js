export function formatDate(date) {
  if (!date) return 'Just now'

  const parsedDate = new Date(date)
  if (Number.isNaN(parsedDate.getTime())) return 'Just now'

  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(parsedDate)
}
