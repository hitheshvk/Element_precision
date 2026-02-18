import React from 'react'
import { Monitor, Pause } from 'lucide-react'
import type { CapturedPage } from './RecordingMode'

interface RecordingPanelProps {
  pages: CapturedPage[]
}

/**
 * Minimal right‑side panel shown during manual recording.
 * Displays a live feed of captured pages so the user knows it's working,
 * while keeping focus on the web application.
 */
const RecordingPanel: React.FC<RecordingPanelProps> = ({ pages }) => {
  return (
    <div
      className="flex flex-col h-full"
      style={{ backgroundColor: '#FCFCFD', width: '100%' }}
    >
      {/* Header */}
      <div
        style={{
          padding: '20px 20px 16px',
          borderBottom: '1px solid #ECECF3',
          flexShrink: 0,
        }}
      >
        <div className="flex items-center" style={{ gap: '8px', marginBottom: '6px' }}>
          <div
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: '#EF4444',
              animation: 'pulse-rec 1.5s ease-in-out infinite',
            }}
          />
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: '14px',
              color: '#3D3C52',
            }}
          >
            Recording your walkthrough
          </span>
        </div>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '13px',
            lineHeight: '18px',
            color: '#6B697B',
          }}
        >
          Navigate your web app on the left.
          <br />
          Each page you visit appears here.
        </p>
      </div>

      {/* Live captured pages feed */}
      <div className="flex-1 overflow-y-auto" style={{ padding: '12px 16px' }}>
        {pages.length === 0 ? (
          /* Empty state */
          <div
            className="flex flex-col items-center justify-center"
            style={{ height: '100%', textAlign: 'center', padding: '24px' }}
          >
            <div
              className="flex items-center justify-center"
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '16px',
                backgroundColor: '#F2F2F8',
                marginBottom: '14px',
              }}
            >
              <Monitor size={24} color="#9998A7" strokeWidth={1.5} />
            </div>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                fontSize: '14px',
                color: '#3D3C52',
                marginBottom: '4px',
              }}
            >
              Waiting for navigation…
            </p>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '12px',
                lineHeight: '17px',
                color: '#9998A7',
                maxWidth: '200px',
              }}
            >
              Click on links and buttons in your web app to start capturing pages.
            </p>
          </div>
        ) : (
          /* Captured pages list */
          <div className="flex flex-col" style={{ gap: '6px' }}>
            {pages.map((page, index) => (
              <div
                key={page.id}
                className="flex items-center"
                style={{
                  padding: '8px 10px',
                  borderRadius: '8px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #ECECF3',
                  gap: '10px',
                  animation: 'slide-in 0.3s ease-out',
                }}
              >
                {/* Number */}
                <div
                  className="flex items-center justify-center"
                  style={{
                    width: '22px',
                    height: '22px',
                    borderRadius: '6px',
                    backgroundColor: '#F2F2F8',
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    fontSize: '10px',
                    color: '#6B697B',
                    flexShrink: 0,
                  }}
                >
                  {index + 1}
                </div>

                {/* Thumbnail */}
                <div
                  style={{
                    width: '32px',
                    height: '22px',
                    borderRadius: '3px',
                    background: page.thumbnail,
                    flexShrink: 0,
                  }}
                />

                {/* Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                      fontSize: '12px',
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
                      fontSize: '10px',
                      color: '#9998A7',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {page.url}
                  </p>
                </div>

                {/* Checkmark */}
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  style={{ flexShrink: 0 }}
                >
                  <circle cx="7" cy="7" r="7" fill="#22C55E" />
                  <path
                    d="M4 7l2 2 4-4"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer hint */}
      <div
        style={{
          padding: '12px 16px',
          borderTop: '1px solid #ECECF3',
          flexShrink: 0,
        }}
      >
        <div
          className="flex items-center"
          style={{
            gap: '8px',
            padding: '10px 12px',
            backgroundColor: '#F6F6F9',
            borderRadius: '8px',
          }}
        >
          <span style={{ fontSize: '14px' }}>💡</span>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '11px',
              lineHeight: '15px',
              color: '#525066',
            }}
          >
            Visit different sections — settings, reports, user pages — for the most useful walkthrough.
          </p>
        </div>
      </div>

      <style>{`
        @keyframes pulse-rec {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        @keyframes slide-in {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

export default RecordingPanel

