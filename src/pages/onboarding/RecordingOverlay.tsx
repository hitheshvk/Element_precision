import React, { useState, useEffect } from 'react'
import { Square, ChevronDown, ChevronUp, Minimize2, Maximize2 } from 'lucide-react'
import type { CapturedPage } from './RecordingMode'

interface RecordingOverlayProps {
  pages: CapturedPage[]
  onFinish: () => void
}

/**
 * Floating recording controls overlaid on the web application (left side).
 * Anchored to top‑center of the browser viewport.
 * Collapsible to a tiny pill when the user wants more screen space.
 */
const RecordingOverlay: React.FC<RecordingOverlayProps> = ({ pages, onFinish }) => {
  const [elapsed, setElapsed] = useState(0)
  const [collapsed, setCollapsed] = useState(false)
  const [lastCapture, setLastCapture] = useState<string | null>(null)

  // Timer
  useEffect(() => {
    const interval = setInterval(() => setElapsed((e) => e + 1), 1000)
    return () => clearInterval(interval)
  }, [])

  // Toast when new page captured
  useEffect(() => {
    if (pages.length > 0) {
      const latest = pages[pages.length - 1]
      setLastCapture(latest.title)
      const timeout = setTimeout(() => setLastCapture(null), 2500)
      return () => clearTimeout(timeout)
    }
  }, [pages.length])

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${m}:${sec.toString().padStart(2, '0')}`
  }

  const minPages = 3
  const isReady = pages.length >= minPages

  return (
    <>
      {/* ── Main floating bar ── */}
      <div
        style={{
          position: 'absolute',
          top: '12px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 50,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          pointerEvents: 'none', /* allow clicks through the container */
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: collapsed ? '8px' : '12px',
            backgroundColor: '#1F1F32',
            borderRadius: collapsed ? '100px' : '14px',
            padding: collapsed ? '6px 14px' : '10px 16px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.28), 0 2px 8px rgba(0,0,0,0.18)',
            pointerEvents: 'auto',
            transition: 'all 250ms cubic-bezier(.4,0,.2,1)',
          }}
        >
          {/* Pulsing record dot */}
          <div style={{ position: 'relative', width: '10px', height: '10px', flexShrink: 0 }}>
            <div
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                backgroundColor: '#EF4444',
                animation: 'pulse-rec 1.5s ease-in-out infinite',
              }}
            />
          </div>

          {!collapsed && (
            <>
              {/* Recording label */}
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  fontSize: '12px',
                  color: '#FFFFFF',
                  whiteSpace: 'nowrap',
                }}
              >
                Recording
              </span>

              {/* Separator */}
              <div style={{ width: '1px', height: '16px', backgroundColor: '#3D3C52' }} />

              {/* Timer */}
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 500,
                  fontSize: '12px',
                  color: '#9998A7',
                  fontVariantNumeric: 'tabular-nums',
                  whiteSpace: 'nowrap',
                }}
              >
                {formatTime(elapsed)}
              </span>

              {/* Separator */}
              <div style={{ width: '1px', height: '16px', backgroundColor: '#3D3C52' }} />

              {/* Page count pill */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: '#3D3C52',
                  borderRadius: '100px',
                  padding: '4px 12px 4px 8px',
                }}
              >
                <div
                  style={{
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    backgroundColor: '#E45913',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 700,
                    fontSize: '10px',
                    color: '#FFFFFF',
                  }}
                >
                  {pages.length}
                </div>
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 500,
                    fontSize: '11px',
                    color: '#DFDDE7',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {pages.length === 1 ? 'page' : 'pages'}
                </span>
              </div>

              {/* Separator */}
              <div style={{ width: '1px', height: '16px', backgroundColor: '#3D3C52' }} />

              {/* Stop / I'm done button */}
              <button
                onClick={onFinish}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  height: '30px',
                  padding: '0 14px',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: isReady ? '#EF4444' : '#3D3C52',
                  color: isReady ? '#FFFFFF' : '#9998A7',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  fontSize: '12px',
                  cursor: 'pointer',
                  transition: 'background-color 150ms',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={(e) => {
                  if (isReady) e.currentTarget.style.backgroundColor = '#DC2626'
                }}
                onMouseLeave={(e) => {
                  if (isReady) e.currentTarget.style.backgroundColor = '#EF4444'
                }}
              >
                <Square size={9} fill="currentColor" />
                I'm done
              </button>
            </>
          )}

          {/* Collapse / expand toggle */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            style={{
              width: '24px',
              height: '24px',
              borderRadius: '6px',
              border: 'none',
              backgroundColor: 'transparent',
              color: '#6B697B',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            {collapsed ? <Maximize2 size={12} /> : <Minimize2 size={12} />}
          </button>
        </div>

        {/* ── Progress hint ── */}
        {!collapsed && !isReady && (
          <div
            style={{
              backgroundColor: 'rgba(31,31,50,0.85)',
              backdropFilter: 'blur(6px)',
              borderRadius: '8px',
              padding: '6px 14px',
              pointerEvents: 'auto',
            }}
          >
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '11px',
                color: '#DFDDE7',
              }}
            >
              Visit at least {minPages} pages for best results ({pages.length}/{minPages})
            </span>
            {/* Mini progress bar */}
            <div
              style={{
                marginTop: '4px',
                height: '2px',
                borderRadius: '2px',
                backgroundColor: '#3D3C52',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: `${Math.min((pages.length / minPages) * 100, 100)}%`,
                  backgroundColor: '#E45913',
                  borderRadius: '2px',
                  transition: 'width 400ms ease-out',
                }}
              />
            </div>
          </div>
        )}

        {!collapsed && isReady && (
          <div
            style={{
              backgroundColor: 'rgba(34,197,94,0.12)',
              backdropFilter: 'blur(6px)',
              borderRadius: '8px',
              padding: '6px 14px',
              border: '1px solid rgba(34,197,94,0.25)',
              pointerEvents: 'auto',
            }}
          >
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '11px',
                color: '#16a34a',
                fontWeight: 500,
              }}
            >
              ✓ Great coverage! Click "I'm done" when ready.
            </span>
          </div>
        )}
      </div>

      {/* ── Page‑captured toast ── */}
      {lastCapture && (
        <div
          style={{
            position: 'absolute',
            bottom: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 50,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: '#1F1F32',
            borderRadius: '10px',
            padding: '10px 18px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
            animation: 'toast-up 0.3s ease-out',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              backgroundColor: '#22C55E',
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '12px',
              fontWeight: 500,
              color: '#FFFFFF',
              whiteSpace: 'nowrap',
            }}
          >
            Page captured: {lastCapture}
          </span>
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '11px',
              color: '#6B697B',
              whiteSpace: 'nowrap',
            }}
          >
            #{pages.length}
          </span>
        </div>
      )}

      <style>{`
        @keyframes pulse-rec {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.8); }
        }
        @keyframes toast-up {
          from { opacity: 0; transform: translateX(-50%) translateY(10px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
      `}</style>
    </>
  )
}

export default RecordingOverlay

