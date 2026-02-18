import React, { useState, useEffect, useCallback, useRef } from 'react'
import { Pause, Play, Square, Globe, ArrowRight, Settings2 } from 'lucide-react'
import type { CapturedPage } from './RecordingMode'
import { SIMULATED_PAGES } from './RecordingMode'

interface AutoCrawlPanelProps {
  onFinish: (pages: CapturedPage[]) => void
  /** Called whenever a new page is discovered so parent can update the browser */
  onPageDiscovered?: (page: CapturedPage) => void
}

type CrawlStatus = 'initializing' | 'crawling' | 'paused' | 'done'

/**
 * Auto‑Crawl panel.  The system automatically discovers pages in the web app
 * without the user having to navigate manually.
 *
 * This is the right‑panel experience.  The browser (left side) shows
 * pages being "visited" automatically.
 */
const AutoCrawlPanel: React.FC<AutoCrawlPanelProps> = ({ onFinish, onPageDiscovered }) => {
  const [status, setStatus] = useState<CrawlStatus>('initializing')
  const [pages, setPages] = useState<CapturedPage[]>([])
  const [currentUrl, setCurrentUrl] = useState('')
  const [linksFound, setLinksFound] = useState(0)
  const [elapsed, setElapsed] = useState(0)
  const crawlTimer = useRef<ReturnType<typeof setInterval> | null>(null)
  const tickTimer = useRef<ReturnType<typeof setInterval> | null>(null)
  const indexRef = useRef(0)

  // Start crawling after initialization delay
  useEffect(() => {
    const timeout = setTimeout(() => setStatus('crawling'), 2000)
    return () => clearTimeout(timeout)
  }, [])

  // Elapsed timer
  useEffect(() => {
    if (status === 'crawling') {
      tickTimer.current = setInterval(() => setElapsed((e) => e + 1), 1000)
    } else if (tickTimer.current) {
      clearInterval(tickTimer.current)
    }
    return () => { if (tickTimer.current) clearInterval(tickTimer.current) }
  }, [status])

  // Auto‑discover pages one by one
  useEffect(() => {
    if (status === 'crawling') {
      crawlTimer.current = setInterval(() => {
        const i = indexRef.current
        if (i >= SIMULATED_PAGES.length) {
          setStatus('done')
          return
        }

        const sim = SIMULATED_PAGES[i]
        const newPage: CapturedPage = {
          id: String(Date.now()),
          title: sim.title,
          url: sim.url,
          timestamp: Date.now(),
          thumbnail: sim.thumbnail,
        }

        setPages((prev) => [...prev, newPage])
        setCurrentUrl(sim.url)
        setLinksFound((prev) => prev + Math.floor(Math.random() * 8) + 3)
        onPageDiscovered?.(newPage)
        indexRef.current += 1
      }, 2200) // discover a page every ~2.2s
    } else if (crawlTimer.current) {
      clearInterval(crawlTimer.current)
    }
    return () => { if (crawlTimer.current) clearInterval(crawlTimer.current) }
  }, [status, onPageDiscovered])

  const togglePause = useCallback(() => {
    setStatus((s) => (s === 'crawling' ? 'paused' : 'crawling'))
  }, [])

  const handleStop = useCallback(() => {
    setStatus('done')
  }, [])

  const handleContinue = useCallback(() => {
    onFinish(pages)
  }, [onFinish, pages])

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${m}:${sec.toString().padStart(2, '0')}`
  }

  return (
    <div className="flex flex-col h-full" style={{ backgroundColor: '#FCFCFD' }}>
      {/* Header */}
      <div
        style={{
          padding: '20px 20px 16px',
          borderBottom: '1px solid #ECECF3',
          flexShrink: 0,
        }}
      >
        <div className="flex items-center justify-between" style={{ marginBottom: '6px' }}>
          <div className="flex items-center" style={{ gap: '8px' }}>
            {status === 'crawling' && (
              <div
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: '#00897B',
                  animation: 'pulse-crawl 1.2s ease-in-out infinite',
                }}
              />
            )}
            {status === 'initializing' && (
              <div
                style={{
                  width: '14px',
                  height: '14px',
                  border: '2px solid #ECECF3',
                  borderTopColor: '#00897B',
                  borderRadius: '50%',
                  animation: 'spin 0.7s linear infinite',
                }}
              />
            )}
            {status === 'paused' && (
              <Pause size={14} color="#F59E0B" />
            )}
            {status === 'done' && (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="7" fill="#22C55E" />
                <path d="M4 7l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: '14px',
                color: '#3D3C52',
              }}
            >
              {status === 'initializing' && 'Initializing crawler…'}
              {status === 'crawling' && 'Auto‑discovering pages'}
              {status === 'paused' && 'Crawl paused'}
              {status === 'done' && 'Discovery complete'}
            </span>
          </div>

          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 500,
              fontSize: '12px',
              color: '#9998A7',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {formatTime(elapsed)}
          </span>
        </div>

        {/* Current URL crawling indicator */}
        {(status === 'crawling' || status === 'paused') && currentUrl && (
          <div
            className="flex items-center"
            style={{
              gap: '6px',
              marginTop: '8px',
              padding: '6px 10px',
              backgroundColor: '#F2F2F8',
              borderRadius: '6px',
              overflow: 'hidden',
            }}
          >
            <Globe size={11} color="#9998A7" style={{ flexShrink: 0 }} />
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '11px',
                color: '#6B697B',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {currentUrl}
            </span>
          </div>
        )}

        {/* Stats row */}
        <div className="flex items-center" style={{ gap: '16px', marginTop: '12px' }}>
          <Stat label="Pages found" value={pages.length} color="#E45913" />
          <Stat label="Links scanned" value={linksFound} color="#0975D7" />
        </div>

        {/* Controls */}
        {status !== 'done' && status !== 'initializing' && (
          <div className="flex items-center" style={{ gap: '8px', marginTop: '14px' }}>
            <button
              onClick={togglePause}
              className="flex items-center justify-center"
              style={{
                flex: 1,
                height: '36px',
                borderRadius: '8px',
                border: '1px solid #DFDDE7',
                backgroundColor: '#FFFFFF',
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                fontSize: '13px',
                color: '#3D3C52',
                cursor: 'pointer',
                gap: '6px',
              }}
            >
              {status === 'crawling' ? <Pause size={13} /> : <Play size={13} />}
              {status === 'crawling' ? 'Pause' : 'Resume'}
            </button>
            <button
              onClick={handleStop}
              className="flex items-center justify-center"
              style={{
                height: '36px',
                padding: '0 16px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#EF4444',
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: '13px',
                color: '#FFFFFF',
                cursor: 'pointer',
                gap: '6px',
              }}
            >
              <Square size={10} fill="white" />
              Stop
            </button>
          </div>
        )}
      </div>

      {/* Pages feed */}
      <div className="flex-1 overflow-y-auto" style={{ padding: '12px 16px' }}>
        {pages.length === 0 ? (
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
                backgroundColor: '#E0F7F4',
                marginBottom: '14px',
              }}
            >
              <Globe size={24} color="#00897B" strokeWidth={1.5} />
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
              Scanning your app…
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
              We're analyzing links and discovering pages automatically.
            </p>
          </div>
        ) : (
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
                  animation: 'slide-in 0.35s ease-out',
                }}
              >
                <div
                  className="flex items-center justify-center"
                  style={{
                    width: '22px',
                    height: '22px',
                    borderRadius: '6px',
                    backgroundColor: '#E0F7F4',
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    fontSize: '10px',
                    color: '#00897B',
                    flexShrink: 0,
                  }}
                >
                  {index + 1}
                </div>
                <div
                  style={{
                    width: '32px',
                    height: '22px',
                    borderRadius: '3px',
                    background: page.thumbnail,
                    flexShrink: 0,
                  }}
                />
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
                    }}
                  >
                    {page.url}
                  </p>
                </div>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0 }}>
                  <circle cx="7" cy="7" r="7" fill="#22C55E" />
                  <path d="M4 7l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            ))}

            {/* Scanning next indicator */}
            {status === 'crawling' && (
              <div
                className="flex items-center"
                style={{
                  padding: '8px 10px',
                  borderRadius: '8px',
                  border: '1px dashed #DFDDE7',
                  gap: '10px',
                }}
              >
                <div
                  style={{
                    width: '14px',
                    height: '14px',
                    border: '2px solid #ECECF3',
                    borderTopColor: '#00897B',
                    borderRadius: '50%',
                    animation: 'spin 0.7s linear infinite',
                    flexShrink: 0,
                    marginLeft: '4px',
                  }}
                />
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '11px',
                    color: '#9998A7',
                  }}
                >
                  Discovering next page…
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Done footer */}
      {status === 'done' && pages.length > 0 && (
        <div
          style={{
            padding: '16px 20px 24px',
            borderTop: '1px solid #ECECF3',
            flexShrink: 0,
          }}
        >
          <div
            style={{
              padding: '10px 14px',
              backgroundColor: '#F0FBF9',
              borderRadius: '8px',
              border: '1px solid #C8F0EA',
              marginBottom: '14px',
            }}
          >
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '12px',
                lineHeight: '17px',
                color: '#525066',
              }}
            >
              Found <strong>{pages.length} pages</strong> across your application. You can review and remove pages in the next step.
            </p>
          </div>
          <button
            onClick={handleContinue}
            className="flex items-center justify-center"
            style={{
              width: '100%',
              height: '44px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: '#E45913',
              color: '#FFFFFF',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: '14px',
              cursor: 'pointer',
              gap: '8px',
              transition: 'background-color 150ms',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#C44410')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#E45913')}
          >
            Review pages
            <ArrowRight size={16} />
          </button>
        </div>
      )}

      <style>{`
        @keyframes pulse-crawl {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.8); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes slide-in {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

/* ── Stat mini component ── */
const Stat: React.FC<{ label: string; value: number; color: string }> = ({ label, value, color }) => (
  <div>
    <span
      style={{
        fontFamily: "'Inter', sans-serif",
        fontWeight: 700,
        fontSize: '18px',
        color,
        fontVariantNumeric: 'tabular-nums',
      }}
    >
      {value}
    </span>
    <span
      style={{
        fontFamily: "'Inter', sans-serif",
        fontWeight: 400,
        fontSize: '11px',
        color: '#9998A7',
        marginLeft: '4px',
      }}
    >
      {label}
    </span>
  </div>
)

export default AutoCrawlPanel

