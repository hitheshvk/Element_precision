import React, { useState } from 'react'
import { X, ArrowRight, GripVertical, RotateCcw } from 'lucide-react'
import type { CapturedPage } from './RecordingMode'

interface PagesReviewProps {
  pages: CapturedPage[]
  onConfirm: (pages: CapturedPage[]) => void
  onRecordMore: () => void
}

const PagesReview: React.FC<PagesReviewProps> = ({ pages: initialPages, onConfirm, onRecordMore }) => {
  const [pages, setPages] = useState<CapturedPage[]>(initialPages)
  const [removedPages, setRemovedPages] = useState<CapturedPage[]>([])

  const removePage = (id: string) => {
    const page = pages.find((p) => p.id === id)
    if (page) {
      setRemovedPages((prev) => [...prev, page])
      setPages((prev) => prev.filter((p) => p.id !== id))
    }
  }

  const undoRemove = () => {
    if (removedPages.length > 0) {
      const lastRemoved = removedPages[removedPages.length - 1]
      setRemovedPages((prev) => prev.slice(0, -1))
      setPages((prev) => [...prev, lastRemoved])
    }
  }

  return (
    <div className="flex flex-col h-full" style={{ backgroundColor: '#FCFCFD' }}>
      {/* Header */}
      <div style={{ padding: '24px 24px 0', flexShrink: 0 }}>
        {/* Step indicator */}
        <div className="flex items-center" style={{ gap: '6px', marginBottom: '20px' }}>
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              style={{
                height: '3px',
                flex: 1,
                borderRadius: '2px',
                backgroundColor: s <= 2 ? '#E45913' : '#ECECF3',
              }}
            />
          ))}
        </div>

        <h2
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 700,
            fontSize: '20px',
            lineHeight: '28px',
            color: '#3D3C52',
          }}
        >
          Review your pages
        </h2>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '14px',
            lineHeight: '20px',
            color: '#6B697B',
            marginTop: '4px',
          }}
        >
          {pages.length} {pages.length === 1 ? 'page' : 'pages'} captured. Remove any you don't need.
        </p>
      </div>

      {/* Pages list */}
      <div className="flex-1 overflow-y-auto" style={{ padding: '16px 24px' }}>
        <div className="flex flex-col" style={{ gap: '8px' }}>
          {pages.map((page, index) => (
            <div
              key={page.id}
              className="flex items-center"
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '8px',
                border: '1px solid #DFDDE7',
                padding: '10px 12px',
                gap: '10px',
                transition: 'box-shadow 150ms',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)')}
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = 'none')}
            >
              {/* Drag handle */}
              <GripVertical size={14} color="#DFDDE7" style={{ flexShrink: 0, cursor: 'grab' }} />

              {/* Number badge */}
              <div
                className="flex items-center justify-center"
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '6px',
                  backgroundColor: '#F2F2F8',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  fontSize: '11px',
                  color: '#6B697B',
                  flexShrink: 0,
                }}
              >
                {index + 1}
              </div>

              {/* Thumbnail */}
              <div
                style={{
                  width: '40px',
                  height: '28px',
                  borderRadius: '4px',
                  background: page.thumbnail,
                  flexShrink: 0,
                }}
              />

              {/* Info */}
              <div className="flex-1" style={{ minWidth: 0 }}>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 500,
                    fontSize: '13px',
                    lineHeight: '18px',
                    color: '#3D3C52',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {page.title}
                </p>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '11px',
                    color: '#9998A7',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {page.url}
                </p>
              </div>

              {/* Remove button */}
              <button
                onClick={() => removePage(page.id)}
                className="flex items-center justify-center"
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: 'transparent',
                  cursor: 'pointer',
                  color: '#9998A7',
                  flexShrink: 0,
                  transition: 'background-color 150ms, color 150ms',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#FEE2D6'
                  e.currentTarget.style.color = '#E45913'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent'
                  e.currentTarget.style.color = '#9998A7'
                }}
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>

        {/* Undo removed */}
        {removedPages.length > 0 && (
          <button
            onClick={undoRemove}
            className="flex items-center"
            style={{
              marginTop: '12px',
              padding: '6px 12px',
              borderRadius: '6px',
              border: 'none',
              backgroundColor: '#F2F2F8',
              cursor: 'pointer',
              gap: '6px',
              fontFamily: "'Inter', sans-serif",
              fontSize: '12px',
              fontWeight: 500,
              color: '#6B697B',
            }}
          >
            <RotateCcw size={12} />
            Undo remove ({removedPages.length})
          </button>
        )}
      </div>

      {/* Footer */}
      <div
        style={{
          padding: '16px 24px 24px',
          flexShrink: 0,
          display: 'flex',
          gap: '12px',
          borderTop: '1px solid #ECECF3',
        }}
      >
        <button
          onClick={onRecordMore}
          style={{
            flex: '0 0 auto',
            height: '44px',
            padding: '0 16px',
            borderRadius: '8px',
            border: '1px solid #DFDDE7',
            backgroundColor: '#FFFFFF',
            color: '#3D3C52',
            fontFamily: "'Inter', sans-serif",
            fontWeight: 500,
            fontSize: '13px',
            cursor: 'pointer',
            transition: 'background-color 150ms',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#F6F6F9')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#FFFFFF')}
        >
          + Record more
        </button>
        <button
          onClick={() => onConfirm(pages)}
          disabled={pages.length === 0}
          className="flex items-center justify-center"
          style={{
            flex: 1,
            height: '44px',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: pages.length === 0 ? '#DFDDE7' : '#E45913',
            color: pages.length === 0 ? '#9998A7' : '#FFFFFF',
            fontFamily: "'Inter', sans-serif",
            fontWeight: 600,
            fontSize: '14px',
            cursor: pages.length === 0 ? 'not-allowed' : 'pointer',
            gap: '8px',
            transition: 'background-color 150ms',
          }}
          onMouseEnter={(e) => { if (pages.length > 0) e.currentTarget.style.backgroundColor = '#C44410' }}
          onMouseLeave={(e) => { if (pages.length > 0) e.currentTarget.style.backgroundColor = '#E45913' }}
        >
          Looks good, continue
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  )
}

export default PagesReview

