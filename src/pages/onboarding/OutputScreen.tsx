import React, { useState, useEffect } from 'react'
import {
  Play,
  Download,
  FileText,
  Video,
  ArrowRight,
  CheckCircle2,
  Share2,
  Copy,
  ExternalLink,
} from 'lucide-react'
import type { CapturedPage } from './RecordingMode'

interface OutputScreenProps {
  pages: CapturedPage[]
  onStartCreating: () => void
}

const OutputScreen: React.FC<OutputScreenProps> = ({ pages, onStartCreating }) => {
  const [showConfetti, setShowConfetti] = useState(true)
  const [copied, setCopied] = useState(false)
  const [activeTab, setActiveTab] = useState<'video' | 'pdf'>('video')

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 3000)
    return () => clearTimeout(timer)
  }, [])

  const handleCopyLink = () => {
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex flex-col h-full" style={{ backgroundColor: '#FCFCFD' }}>
      {/* Header */}
      <div style={{ padding: '24px 24px 0', flexShrink: 0 }}>
        {/* Step indicator — all complete */}
        <div className="flex items-center" style={{ gap: '6px', marginBottom: '20px' }}>
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              style={{
                height: '3px',
                flex: 1,
                borderRadius: '2px',
                backgroundColor: '#22C55E',
              }}
            />
          ))}
        </div>

        {/* Success header */}
        <div className="flex items-center" style={{ gap: '10px', marginBottom: '4px' }}>
          <CheckCircle2 size={24} color="#22C55E" fill="#22C55E" stroke="white" strokeWidth={2} />
          <h2
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 700,
              fontSize: '20px',
              lineHeight: '28px',
              color: '#3D3C52',
            }}
          >
            Your walkthrough is ready!
          </h2>
        </div>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '14px',
            lineHeight: '20px',
            color: '#6B697B',
            marginTop: '2px',
          }}
        >
          Generated from {pages.length} pages. Preview, download, or share.
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto" style={{ padding: '20px 24px' }}>
        {/* Tab switcher */}
        <div
          className="flex"
          style={{
            backgroundColor: '#F2F2F8',
            borderRadius: '8px',
            padding: '3px',
            marginBottom: '16px',
          }}
        >
          {(['video', 'pdf'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="flex items-center justify-center"
              style={{
                flex: 1,
                height: '36px',
                borderRadius: '6px',
                border: 'none',
                backgroundColor: activeTab === tab ? '#FFFFFF' : 'transparent',
                boxShadow: activeTab === tab ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                fontSize: '13px',
                color: activeTab === tab ? '#3D3C52' : '#6B697B',
                cursor: 'pointer',
                gap: '6px',
                transition: 'all 150ms',
              }}
            >
              {tab === 'video' ? <Video size={14} /> : <FileText size={14} />}
              {tab === 'video' ? 'Video' : 'PDF Guide'}
            </button>
          ))}
        </div>

        {/* Video preview */}
        {activeTab === 'video' && (
          <div>
            {/* Video player mock */}
            <div
              className="relative flex items-center justify-center overflow-hidden"
              style={{
                height: '180px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #1F1F32 0%, #3D3C52 100%)',
                marginBottom: '12px',
              }}
            >
              {/* Page thumbnails as video frames */}
              <div className="flex items-center" style={{ gap: '4px' }}>
                {pages.slice(0, 4).map((page, i) => (
                  <div
                    key={page.id}
                    style={{
                      width: '56px',
                      height: '40px',
                      borderRadius: '4px',
                      background: page.thumbnail,
                      opacity: 0.6 + i * 0.1,
                      transform: `scale(${0.85 + i * 0.05})`,
                    }}
                  />
                ))}
              </div>

              {/* Play button overlay */}
              <button
                className="absolute flex items-center justify-center"
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  backdropFilter: 'blur(4px)',
                  border: '2px solid rgba(255,255,255,0.3)',
                  cursor: 'pointer',
                }}
              >
                <Play size={20} color="white" fill="white" />
              </button>

              {/* Duration badge */}
              <div
                className="absolute flex items-center"
                style={{
                  bottom: '10px',
                  right: '10px',
                  backgroundColor: 'rgba(0,0,0,0.5)',
                  borderRadius: '4px',
                  padding: '3px 8px',
                }}
              >
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '11px',
                    fontWeight: 500,
                    color: '#FFFFFF',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {Math.max(pages.length * 12, 30)}s
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex" style={{ gap: '8px', marginBottom: '16px' }}>
              <button
                className="flex items-center justify-center"
                style={{
                  flex: 1,
                  height: '40px',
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
                <Download size={14} />
                Download
              </button>
              <button
                onClick={handleCopyLink}
                className="flex items-center justify-center"
                style={{
                  flex: 1,
                  height: '40px',
                  borderRadius: '8px',
                  border: '1px solid #DFDDE7',
                  backgroundColor: '#FFFFFF',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 500,
                  fontSize: '13px',
                  color: copied ? '#22C55E' : '#3D3C52',
                  cursor: 'pointer',
                  gap: '6px',
                  transition: 'color 150ms',
                }}
              >
                {copied ? <CheckCircle2 size={14} /> : <Copy size={14} />}
                {copied ? 'Copied!' : 'Copy link'}
              </button>
              <button
                className="flex items-center justify-center"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '8px',
                  border: '1px solid #DFDDE7',
                  backgroundColor: '#FFFFFF',
                  color: '#3D3C52',
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                <Share2 size={14} />
              </button>
            </div>
          </div>
        )}

        {/* PDF preview */}
        {activeTab === 'pdf' && (
          <div>
            {/* PDF mock */}
            <div
              className="relative overflow-hidden"
              style={{
                borderRadius: '12px',
                border: '1px solid #DFDDE7',
                backgroundColor: '#FFFFFF',
                marginBottom: '12px',
              }}
            >
              {/* PDF header */}
              <div
                className="flex items-center"
                style={{
                  padding: '12px 16px',
                  borderBottom: '1px solid #F2F2F8',
                  gap: '10px',
                }}
              >
                <FileText size={16} color="#E45913" />
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    fontSize: '13px',
                    color: '#3D3C52',
                  }}
                >
                  Walkthrough Guide.pdf
                </span>
              </div>

              {/* PDF page previews */}
              <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {pages.slice(0, 3).map((page, i) => (
                  <div key={page.id} className="flex items-center" style={{ gap: '10px' }}>
                    <div
                      style={{
                        width: '48px',
                        height: '32px',
                        borderRadius: '4px',
                        background: page.thumbnail,
                        flexShrink: 0,
                      }}
                    />
                    <div>
                      <p
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontWeight: 500,
                          fontSize: '12px',
                          color: '#3D3C52',
                        }}
                      >
                        Step {i + 1}: {page.title}
                      </p>
                      <p
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '11px',
                          color: '#9998A7',
                        }}
                      >
                        Navigate to {page.url}
                      </p>
                    </div>
                  </div>
                ))}
                {pages.length > 3 && (
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '11px',
                      color: '#6B697B',
                      textAlign: 'center',
                      padding: '4px 0',
                    }}
                  >
                    + {pages.length - 3} more steps
                  </p>
                )}
              </div>
            </div>

            {/* PDF actions */}
            <div className="flex" style={{ gap: '8px', marginBottom: '16px' }}>
              <button
                className="flex items-center justify-center"
                style={{
                  flex: 1,
                  height: '40px',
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
                <Download size={14} />
                Download PDF
              </button>
              <button
                className="flex items-center justify-center"
                style={{
                  flex: 1,
                  height: '40px',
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
                <ExternalLink size={14} />
                Open full view
              </button>
            </div>
          </div>
        )}

        {/* Background config info */}
        <div
          style={{
            padding: '14px 16px',
            backgroundColor: '#F0FBF9',
            borderRadius: '10px',
            border: '1px solid #C8F0EA',
          }}
        >
          <div className="flex items-start" style={{ gap: '10px' }}>
            <div
              className="flex items-center justify-center"
              style={{
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                backgroundColor: '#22C55E',
                flexShrink: 0,
                marginTop: '1px',
              }}
            >
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M2 5l2.5 2.5L8 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  fontSize: '13px',
                  color: '#3D3C52',
                  marginBottom: '2px',
                }}
              >
                Technical setup in progress
              </p>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '12px',
                  lineHeight: '17px',
                  color: '#525066',
                }}
              >
                We're configuring your workspace in the background. You can start creating content right away — no need to wait.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div
        style={{
          padding: '16px 24px 24px',
          flexShrink: 0,
          borderTop: '1px solid #ECECF3',
        }}
      >
        <button
          onClick={onStartCreating}
          className="flex items-center justify-center"
          style={{
            width: '100%',
            height: '48px',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: '#E45913',
            color: '#FFFFFF',
            fontFamily: "'Inter', sans-serif",
            fontWeight: 600,
            fontSize: '15px',
            cursor: 'pointer',
            gap: '8px',
            transition: 'background-color 150ms',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#C44410')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#E45913')}
        >
          Start creating content
          <ArrowRight size={18} />
        </button>
      </div>

      {/* Confetti animation */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 100 }}>
          {Array.from({ length: 24 }).map((_, i) => (
            <div
              key={i}
              className="absolute"
              style={{
                left: `${10 + Math.random() * 80}%`,
                top: '-10px',
                width: `${6 + Math.random() * 6}px`,
                height: `${6 + Math.random() * 6}px`,
                borderRadius: Math.random() > 0.5 ? '50%' : '2px',
                backgroundColor: ['#E45913', '#F58857', '#00BFA6', '#0975D7', '#22C55E', '#7B2D4E'][i % 6],
                animation: `confetti-fall ${1.5 + Math.random() * 2}s ease-out forwards`,
                animationDelay: `${Math.random() * 0.5}s`,
                transform: `rotate(${Math.random() * 360}deg)`,
              }}
            />
          ))}
        </div>
      )}

      <style>{`
        @keyframes confetti-fall {
          0% {
            opacity: 1;
            transform: translateY(0) rotate(0deg) scale(1);
          }
          100% {
            opacity: 0;
            transform: translateY(600px) rotate(720deg) scale(0.3);
          }
        }
      `}</style>
    </div>
  )
}

export default OutputScreen

