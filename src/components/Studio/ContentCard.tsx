import React from 'react'

interface ContentCardProps {
  type: string
  label: string
  onClick?: () => void
}

/* SVG icons matching the Figma Whatfix Studio design — color #6B697B, consistent 20x20 viewBox */
const FlowIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#6B697B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="5" cy="3" r="1.5" fill="#6B697B" stroke="none" />
    <path d="M5 4.5v2" />
    <path d="M5 6.5a4.5 4.5 0 0 0 4.5 4.5h1a4.5 4.5 0 0 1 4.5 4.5" />
    <path d="M15 15.5v1" />
    <circle cx="15" cy="18" r="1.5" fill="#6B697B" stroke="none" />
  </svg>
)

const LinkIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B697B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </svg>
)

const VideoIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B697B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polygon points="10,8 16,12 10,16" fill="#6B697B" stroke="none" />
  </svg>
)

const TextIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B697B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M7 8h10" />
    <path d="M7 12h10" />
    <path d="M7 16h6" />
  </svg>
)

const BeaconIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B697B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="2" fill="#6B697B" stroke="none" />
    <path d="M7.05 7.05a7 7 0 0 0 0 9.9" />
    <path d="M16.95 7.05a7 7 0 0 1 0 9.9" />
    <path d="M4.22 4.22a11 11 0 0 0 0 15.56" />
    <path d="M19.78 4.22a11 11 0 0 1 0 15.56" />
  </svg>
)

const SmartTipIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B697B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="3" width="16" height="18" rx="2" />
    <path d="M8 8h8" />
    <path d="M8 12h8" />
    <path d="M8 16h4" />
  </svg>
)

const PopupIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B697B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M3 9h18" />
    <rect x="7" y="13" width="10" height="5" rx="1" />
  </svg>
)

const LaunchersIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B697B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="4" width="7" height="7" rx="1.5" />
    <rect x="13" y="4" width="7" height="7" rx="1.5" />
    <rect x="4" y="13" width="7" height="7" rx="1.5" />
    <rect x="13" y="13" width="7" height="7" rx="1.5" />
  </svg>
)

const iconMap: Record<string, React.FC> = {
  flow: FlowIcon,
  link: LinkIcon,
  video: VideoIcon,
  text: TextIcon,
  beacon: BeaconIcon,
  'smart-tip': SmartTipIcon,
  popup: PopupIcon,
  launchers: LaunchersIcon,
}

const ContentCard: React.FC<ContentCardProps> = ({ type, label, onClick }) => {
  const Icon = iconMap[type] || TextIcon

  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center overflow-hidden cursor-pointer"
      style={{
        height: '96px',
        width: '100%',
        borderRadius: '8px',
        border: '1px solid #DFDDE7',
        backgroundColor: '#FFFFFF',
        transition: 'border-color 150ms, box-shadow 150ms',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = '#C5C3D1'
        e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = '#DFDDE7'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      {/* Top icon area */}
      <div
        className="w-full flex items-center justify-center"
        style={{
          height: '60px',
          backgroundColor: '#FCFCFD',
        }}
      >
        <Icon />
      </div>
      {/* Label area */}
      <div
        className="flex items-center justify-center w-full"
        style={{
          height: '36px',
          borderTop: '1px solid #F2F2F8',
        }}
      >
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 500,
            fontSize: '14px',
            lineHeight: '20px',
            color: '#2B2B40',
          }}
        >
          {label}
        </span>
      </div>
    </button>
  )
}

export default ContentCard
