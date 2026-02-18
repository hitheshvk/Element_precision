import React from 'react'
import ContentCard from './ContentCard'

interface WidgetsSectionProps {
  onItemClick: (type: string) => void
}

const WidgetsSection: React.FC<WidgetsSectionProps> = ({ onItemClick }) => {
  return (
    <div style={{ marginTop: '24px' }}>
      {/* Section header */}
      <div style={{ padding: '12px 24px' }}>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 600,
            fontSize: '14px',
            lineHeight: '20px',
            color: '#3D3C52',
          }}
        >
          Widgets
        </p>
      </div>

      {/* Cards grid */}
      <div style={{ padding: '0 24px' }}>
        {/* Row 1: Beacon, Smart-tip, Popup */}
        <div style={{ display: 'flex', gap: '16px' }}>
          <div style={{ flex: '1 1 0', minWidth: 0 }}>
            <ContentCard type="beacon" label="Beacon" onClick={() => onItemClick('beacon')} />
          </div>
          <div style={{ flex: '1 1 0', minWidth: 0 }}>
            <ContentCard type="smart-tip" label="Smart-tip" onClick={() => onItemClick('smart-tip')} />
          </div>
          <div style={{ flex: '1 1 0', minWidth: 0 }}>
            <ContentCard type="popup" label="Popup" onClick={() => onItemClick('popup')} />
          </div>
        </div>

        {/* Row 2: Launchers */}
        <div style={{ marginTop: '16px', width: 'calc((100% - 32px) / 3)', paddingBottom: '24px' }}>
          <ContentCard type="launchers" label="Launchers" onClick={() => onItemClick('launchers')} />
        </div>
      </div>
    </div>
  )
}

export default WidgetsSection
