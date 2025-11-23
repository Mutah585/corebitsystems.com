// src/components/icons/LinkedInIcon.tsx
export default function LinkedInIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M1.5 12a10.5 10.5 0 1 0 21 0 10.5 10.5 0 1 0 -21 0" strokeLinejoin="round" />
      <path d="M6.25 17V7h2.5v10h-2.5Z" strokeLinejoin="round" />
      <path d="M10.75 17h2.5v-3.75a1.5 1.5 0 0 1 3 0V17h2.5v-3.75a4 4 0 0 0 -5.5 -3.71v-0.29h-2.5V17Z" strokeLinejoin="round" />
    </svg>
  )
}
