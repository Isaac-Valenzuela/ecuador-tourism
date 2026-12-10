import { useState } from 'react'

interface SmartImageProps {
  src: string
  alt: string
  className?: string
  /** Text shown inside the fallback artwork if the photo fails to load. */
  fallbackLabel?: string
  loading?: 'lazy' | 'eager'
}

function buildFallback(label: string): string {
  const safe = label.replace(/[<>&"']/g, '')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
  <rect width="1200" height="800" fill="#e7e5e4"/>
  <path d="M0 620 L260 380 L420 520 L640 260 L900 560 L1050 440 L1200 560 L1200 800 L0 800 Z" fill="#d6d3d1"/>
  <path d="M0 700 L300 540 L560 660 L820 520 L1200 680 L1200 800 L0 800 Z" fill="#a8a29e" opacity="0.55"/>
  <circle cx="940" cy="200" r="56" fill="#065f46" opacity="0.18"/>
  <text x="600" y="420" text-anchor="middle" font-family="Georgia, serif" font-size="44" fill="#44403c">${safe}</text>
</svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

/**
 * An <img> that swaps to a neutral, locally generated illustration
 * when the remote photo cannot be loaded.
 */
export default function SmartImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
}: SmartImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const [loaded, setLoaded] = useState(false)
  const hasFailed = failedSrc === src
  const currentSrc = hasFailed ? buildFallback(fallbackLabel ?? alt) : src

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => {
        if (!hasFailed) setFailedSrc(src)
      }}
      className={`bg-stone-200 transition-opacity duration-500 ${
        loaded || hasFailed ? 'opacity-100' : 'opacity-0'
      } ${className}`}
    />
  )
}
