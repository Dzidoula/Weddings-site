export default function SectionDivider({ flip = false, className = '' }) {
  return (
    <div className={`-mb-1 ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1440 120"
        className={`h-16 w-full md:h-24 ${flip ? 'rotate-180' : ''}`}
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0,64 C240,120 480,0 720,32 C960,64 1200,120 1440,64 L1440,120 L0,120 Z"
        />
      </svg>
    </div>
  )
}
