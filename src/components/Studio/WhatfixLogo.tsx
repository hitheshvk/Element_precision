import React from 'react'

interface WhatfixLogoProps {
  size?: number
  className?: string
}

/* Decorative Comp17 geometric artwork — matches Figma triangular/diamond composition */
const WhatfixLogo: React.FC<WhatfixLogoProps> = ({ size = 107, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 107 107"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
    >
      {/* Upper-right orange/red diamond shape */}
      <path d="M65.5 0L107 42H65.5V0Z" fill="#E45913" />
      <path d="M65.5 0L107 0V42" fill="#F58857" />

      {/* Bottom-left darker triangle */}
      <path d="M0 65L42 65V107L0 65Z" fill="#7B2D4E" />
      <path d="M0 65L0 107L42 107" fill="#5C1A3B" />

      {/* Center teal/green diamond accent */}
      <rect x="35" y="25" width="25" height="25" rx="3" transform="rotate(15 47.5 37.5)" fill="#00BFA6" opacity="0.7" />

      {/* Small orange accent diamond */}
      <rect x="50" y="10" width="14" height="14" rx="2" transform="rotate(45 57 17)" fill="#F58857" opacity="0.85" />
    </svg>
  )
}

export default WhatfixLogo
