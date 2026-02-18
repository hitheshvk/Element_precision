import React, { useState, useEffect } from 'react'
import type { CapturedPage } from './RecordingMode'

interface ProcessingScreenProps {
  pages: CapturedPage[]
  onComplete: () => void
}

const tips = [
  'Flows guide users step-by-step through complex tasks',
  'Smart-tips provide contextual help right where users need it',
  'Beacons draw attention to new or important features',
  'You can customize every walkthrough after it\'s generated',
  'Analytics will show you how users engage with your content',
]

const ProcessingScreen: React.FC<ProcessingScreenProps> = ({ pages, onComplete }) => {
  const [progress, setProgress] = useState(0)
  const [currentTip, setCurrentTip] = useState(0)
  const [phase, setPhase] = useState<'analyzing' | 'generating' | 'finalizing'>('analyzing')

  const estimatedSeconds = Math.max(pages.length * 8, 20)
  const estimatedMinutes = Math.ceil(estimatedSeconds / 60)

  // Progress simulation
  useEffect(() => {
    const totalDuration = 8000 // 8 seconds simulation
    const interval = 50
    let elapsed = 0

    const timer = setInterval(() => {
      elapsed += interval
      const p = Math.min((elapsed / totalDuration) * 100, 100)

      // Add some natural-feeling pauses
      const adjustedProgress = p < 30
        ? p * 1.2
        : p < 70
        ? 30 + (p - 30) * 0.8
        : 30 + 32 + (p - 70) * 1.27

      setProgress(Math.min(adjustedProgress, 100))

      if (p < 35) setPhase('analyzing')
      else if (p < 75) setPhase('generating')
      else setPhase('finalizing')

      if (p >= 100) {
        clearInterval(timer)
        setTimeout(onComplete, 600)
      }
    }, interval)

    return () => clearInterval(timer)
  }, [onComplete])

  // Tip rotation
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % tips.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  const phaseLabel = {
    analyzing: 'Analyzing pages...',
    generating: 'Generating content...',
    finalizing: 'Finalizing your walkthrough...',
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
                backgroundColor: s <= 3 ? '#E45913' : '#ECECF3',
              }}
            />
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center" style={{ padding: '0 32px' }}>
        {/* Progress ring */}
        <div className="relative" style={{ width: '120px', height: '120px', marginBottom: '28px' }}>
          <svg width="120" height="120" viewBox="0 0 120 120">
            {/* Background ring */}
            <circle
              cx="60" cy="60" r="52"
              fill="none"
              stroke="#ECECF3"
              strokeWidth="6"
            />
            {/* Progress ring */}
            <circle
              cx="60" cy="60" r="52"
              fill="none"
              stroke="#E45913"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 52}`}
              strokeDashoffset={`${2 * Math.PI * 52 * (1 - progress / 100)}`}
              transform="rotate(-90 60 60)"
              style={{ transition: 'stroke-dashoffset 150ms ease-out' }}
            />
          </svg>
          {/* Percentage text */}
          <div
            className="absolute flex flex-col items-center justify-center"
            style={{ inset: 0 }}
          >
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 700,
                fontSize: '28px',
                color: '#3D3C52',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {Math.round(progress)}%
            </span>
          </div>
        </div>

        {/* Phase label */}
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 600,
            fontSize: '16px',
            color: '#3D3C52',
            marginBottom: '4px',
            textAlign: 'center',
          }}
        >
          {phaseLabel[phase]}
        </p>

        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '13px',
            color: '#6B697B',
            marginBottom: '28px',
            textAlign: 'center',
          }}
        >
          Processing {pages.length} pages • ~{estimatedMinutes} min remaining
        </p>

        {/* Phase steps */}
        <div className="w-full" style={{ maxWidth: '260px', marginBottom: '32px' }}>
          {(['analyzing', 'generating', 'finalizing'] as const).map((p, i) => {
            const isActive = p === phase
            const isDone = ['analyzing', 'generating', 'finalizing'].indexOf(phase) > i
            return (
              <div key={p} className="flex items-center" style={{ gap: '10px', marginBottom: i < 2 ? '12px' : 0 }}>
                {/* Status dot */}
                <div
                  style={{
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: isDone ? '#22C55E' : isActive ? '#E45913' : '#ECECF3',
                    transition: 'background-color 300ms',
                    flexShrink: 0,
                  }}
                >
                  {isDone ? (
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 5l2.5 2.5L8 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : isActive ? (
                    <div
                      style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        backgroundColor: '#FFFFFF',
                        animation: 'pulse-dot 1s ease-in-out infinite',
                      }}
                    />
                  ) : (
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#DFDDE7' }} />
                  )}
                </div>
                {/* Label */}
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: isDone || isActive ? 500 : 400,
                    fontSize: '13px',
                    color: isDone ? '#22C55E' : isActive ? '#3D3C52' : '#9998A7',
                    transition: 'color 300ms',
                  }}
                >
                  {p === 'analyzing' && 'Analyzing page structure'}
                  {p === 'generating' && 'Generating walkthrough content'}
                  {p === 'finalizing' && 'Creating video & PDF'}
                </span>
              </div>
            )
          })}
        </div>

        {/* Tip carousel */}
        <div
          style={{
            padding: '14px 18px',
            backgroundColor: '#F6F6F9',
            borderRadius: '10px',
            maxWidth: '300px',
            width: '100%',
          }}
        >
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: '10px',
              letterSpacing: '0.5px',
              color: '#9998A7',
              marginBottom: '6px',
              textTransform: 'uppercase',
            }}
          >
            💡 Did you know?
          </p>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '13px',
              lineHeight: '18px',
              color: '#525066',
              transition: 'opacity 300ms',
            }}
          >
            {tips[currentTip]}
          </p>
        </div>
      </div>

      <style>{`
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </div>
  )
}

export default ProcessingScreen

