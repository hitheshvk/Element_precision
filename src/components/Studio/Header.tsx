import React from 'react'
import { MoreVertical, X } from 'lucide-react'
import WhatfixLogo from './WhatfixLogo'

interface HeaderProps {
  onClose?: () => void
}

const Header: React.FC<HeaderProps> = ({ onClose }) => {
  return (
    <div className="relative overflow-hidden" style={{ height: '160px', flexShrink: 0 }}>
      {/* Background gradient — matches Figma's Rectangle 14586 */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, #FFF8F5 0%, #FEE2D6 35%, #F6F0EC 60%, #F2F2F8 100%)',
        }}
      />

      {/* Top right action buttons */}
      <div className="absolute flex items-center z-10" style={{ top: '8px', right: '4px' }}>
        <button
          className="flex items-center justify-center transition-colors"
          style={{ width: '32px', height: '32px', borderRadius: '4px', color: '#6B697B' }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.05)')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
        >
          <MoreVertical size={16} />
        </button>
        {onClose && (
          <button
            onClick={onClose}
            className="flex items-center justify-center transition-colors"
            style={{ width: '32px', height: '32px', borderRadius: '4px', color: '#6B697B' }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.05)')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Decorative Comp17 geometric shape — positioned top-right, rotated 180° */}
      <div
        className="absolute pointer-events-none"
        style={{
          right: '-24px',
          top: '40px',
          width: '107px',
          height: '107px',
          transform: 'rotate(180deg)',
        }}
      >
        <WhatfixLogo size={107} />
      </div>

      {/* Title text */}
      <div className="relative" style={{ zIndex: 1, paddingLeft: '24px', paddingRight: '24px', paddingTop: '32px' }}>
        <h1
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 700,
            fontSize: '22px',
            lineHeight: '30px',
            letterSpacing: '0px',
            color: '#3D3C52',
            maxWidth: '280px',
          }}
        >
          <span style={{ color: '#E45913' }}>Studio:</span>
          {' '}Guide. Track. Get feedback. In context. All in one place.
        </h1>
      </div>
    </div>
  )
}

export default Header
