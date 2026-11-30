// The arc device: a large, cropped segment of the O ring in thin gold line.
// Use once per page, never as a repeating pattern.
export default function Arc({ className = '' }) {
  return (
    <svg className={`arc ${className}`} viewBox="0 0 800 800" fill="none" aria-hidden="true">
      <circle cx="400" cy="400" r="380" stroke="var(--line)" strokeWidth="1" />
      <path d="M612 85A380 380 0 0 1 760 520" stroke="var(--oren-gold)" strokeWidth="2" />
    </svg>
  )
}
