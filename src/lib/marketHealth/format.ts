export function formatUsd(value: number | null): string {
  if (value === null || Number.isNaN(value)) return 'Unavailable'
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: value >= 1000 ? 0 : 2,
  }).format(value)
}

export function formatPct(value: number | null): string {
  if (value === null || Number.isNaN(value)) return 'Unavailable'
  return `${value.toFixed(value >= 10 ? 1 : 2)}%`
}

export function formatBpsAsPct(value: number | null): string {
  if (value === null || Number.isNaN(value)) return 'Unavailable'
  return `${(value / 100).toFixed(1)}%`
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}
