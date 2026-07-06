import type React from 'react'

const SVG_ICONS: Record<string, React.ReactNode> = {
  toothbrush: (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor">
      <rect x="9.5" y="7" width="5" height="15" rx="1.5" />
      <rect x="7.5" y="2" width="9" height="6" rx="2" />
      <rect x="8.5" y="3" width="1.5" height="4" rx="0.3" />
      <rect x="11" y="3" width="1.5" height="4" rx="0.3" />
      <rect x="13.5" y="3" width="1.5" height="4" rx="0.3" />
    </svg>
  ),
}

export function Icon({
  name,
  className,
  fill,
  style,
}: {
  name: string
  className?: string
  fill?: boolean
  style?: React.CSSProperties
}) {
  if (name in SVG_ICONS) {
    return (
      <span className={className} style={style}>
        {SVG_ICONS[name]}
      </span>
    )
  }
  return (
    <span
      className={`material-symbols-outlined ${className ?? ''}`}
      style={{ ...(fill ? { fontVariationSettings: "'FILL' 1" } : {}), ...style }}
    >
      {name}
    </span>
  )
}
