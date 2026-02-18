import React from 'react'
import ContentCard from './ContentCard'

interface ContentSectionProps {
  onItemClick: (type: string) => void
}

const ContentSection: React.FC<ContentSectionProps> = ({ onItemClick }) => {
  return (
    <div>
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
          Content
        </p>
      </div>

      {/* Cards grid */}
      <div style={{ padding: '0 24px' }}>
        {/* Row 1: Flow, Link, Video */}
        <div style={{ display: 'flex', gap: '16px' }}>
          <div style={{ flex: '1 1 0', minWidth: 0 }}>
            <ContentCard type="flow" label="Flow" onClick={() => onItemClick('flow')} />
          </div>
          <div style={{ flex: '1 1 0', minWidth: 0 }}>
            <ContentCard type="link" label="Link" onClick={() => onItemClick('link')} />
          </div>
          <div style={{ flex: '1 1 0', minWidth: 0 }}>
            <ContentCard type="video" label="Video" onClick={() => onItemClick('video')} />
          </div>
        </div>

        {/* Row 2: Text */}
        <div style={{ marginTop: '16px', width: 'calc((100% - 32px) / 3)' }}>
          <ContentCard type="text" label="Text" onClick={() => onItemClick('text')} />
        </div>
      </div>
    </div>
  )
}

export default ContentSection
