import React, { useState } from 'react'
import { ArrowRight, Monitor, MousePointer2, Sparkles, Zap, Globe } from 'lucide-react'

export type CaptureMode = 'manual' | 'auto'

interface WelcomeModalProps {
  onStart: (mode: CaptureMode) => void
}

const steps = [
  {
    icon: Monitor,
    title: 'Walk through your app',
    description:
      'Navigate through the pages of your web application — visit as many sections as you can.',
    color: '#0975D7',
    bgColor: '#EBF4FF',
  },
  {
    icon: MousePointer2,
    title: 'We capture every page',
    description:
      "As you browse, we'll quietly record each page you visit. No technical setup needed.",
    color: '#00897B',
    bgColor: '#E0F7F4',
  },
  {
    icon: Sparkles,
    title: 'Get instant content',
    description:
      "We'll generate a video walkthrough and PDF guide from your flow. Ready to share in minutes.",
    color: '#E45913',
    bgColor: '#FFF3ED',
  },
]

const WelcomeModal: React.FC<WelcomeModalProps> = ({ onStart }) => {
  const [currentStep, setCurrentStep] = useState(0)
  const [showModeChoice, setShowModeChoice] = useState(false)

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      setShowModeChoice(true)
    }
  }

  const step = steps[currentStep]

  /* ──────────────────────────────────────────────
     Screen 2 — Choose Manual vs Auto‑Crawl
  ────────────────────────────────────────────── */
  if (showModeChoice) {
    return (
      <div className="flex flex-col h-full" style={{ backgroundColor: '#FCFCFD' }}>
        {/* Header */}
        <div style={{ padding: '24px 24px 0', flexShrink: 0 }}>
          <div className="flex items-center" style={{ marginBottom: '4px' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M13 3L20 10H13V3Z" fill="#E45913" />
              <path d="M13 3L20 3L20 10" fill="#F58857" />
              <path d="M4 14L11 14V21L4 14Z" fill="#E45913" />
              <path d="M4 14L4 21L11 21" fill="#C44410" />
            </svg>
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: '13px',
                color: '#6B697B',
                marginLeft: '6px',
                letterSpacing: '0.3px',
              }}
            >
              STUDIO ONBOARDING
            </span>
          </div>
          <h2
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 700,
              fontSize: '20px',
              lineHeight: '28px',
              color: '#3D3C52',
              marginTop: '14px',
            }}
          >
            How should we capture your app?
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: '14px',
              lineHeight: '20px',
              color: '#6B697B',
              marginTop: '4px',
            }}
          >
            Pick the approach that works best for you.
          </p>
        </div>

        {/* Mode cards */}
        <div className="flex-1 flex flex-col" style={{ padding: '24px' }}>
          {/* ── Manual ── */}
          <button
            onClick={() => onStart('manual')}
            className="relative text-left"
            style={{
              padding: '20px',
              borderRadius: '12px',
              border: '1.5px solid #DFDDE7',
              backgroundColor: '#FFFFFF',
              cursor: 'pointer',
              marginBottom: '14px',
              transition: 'border-color 150ms, box-shadow 150ms',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#0975D7'
              e.currentTarget.style.boxShadow = '0 2px 12px rgba(9,117,215,0.10)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#DFDDE7'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            {/* Recommended badge */}
            <span
              style={{
                position: 'absolute',
                top: '-9px',
                right: '16px',
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: '10px',
                letterSpacing: '0.4px',
                color: '#0975D7',
                backgroundColor: '#EBF4FF',
                padding: '2px 8px',
                borderRadius: '100px',
              }}
            >
              RECOMMENDED
            </span>

            <div className="flex items-start" style={{ gap: '14px' }}>
              <div
                className="flex items-center justify-center"
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  backgroundColor: '#EBF4FF',
                  flexShrink: 0,
                }}
              >
                <MousePointer2 size={22} color="#0975D7" strokeWidth={1.5} />
              </div>
              <div>
                <h3
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    fontSize: '15px',
                    color: '#3D3C52',
                    marginBottom: '4px',
                  }}
                >
                  I'll walk through my app
                </h3>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '13px',
                    lineHeight: '18px',
                    color: '#6B697B',
                  }}
                >
                  Navigate your web app as you normally would. We record every page you visit in real-time.
                </p>
                <div
                  className="flex items-center"
                  style={{ gap: '12px', marginTop: '10px' }}
                >
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '11px',
                      color: '#9998A7',
                    }}
                  >
                    ⏱ ~2–5 min
                  </span>
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '11px',
                      color: '#9998A7',
                    }}
                  >
                    🎯 Best accuracy
                  </span>
                </div>
              </div>
            </div>
          </button>

          {/* ── Auto‑Crawl ── */}
          <button
            onClick={() => onStart('auto')}
            className="relative text-left"
            style={{
              padding: '20px',
              borderRadius: '12px',
              border: '1.5px solid #DFDDE7',
              backgroundColor: '#FFFFFF',
              cursor: 'pointer',
              transition: 'border-color 150ms, box-shadow 150ms',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#00897B'
              e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,137,123,0.10)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#DFDDE7'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            <div className="flex items-start" style={{ gap: '14px' }}>
              <div
                className="flex items-center justify-center"
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  backgroundColor: '#E0F7F4',
                  flexShrink: 0,
                }}
              >
                <Zap size={22} color="#00897B" strokeWidth={1.5} />
              </div>
              <div>
                <h3
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    fontSize: '15px',
                    color: '#3D3C52',
                    marginBottom: '4px',
                  }}
                >
                  Auto-discover pages
                </h3>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '13px',
                    lineHeight: '18px',
                    color: '#6B697B',
                  }}
                >
                  We automatically crawl your app and discover pages for you. Sit back and watch.
                </p>
                <div
                  className="flex items-center"
                  style={{ gap: '12px', marginTop: '10px' }}
                >
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '11px',
                      color: '#9998A7',
                    }}
                  >
                    ⚡ Zero effort
                  </span>
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '11px',
                      color: '#9998A7',
                    }}
                  >
                    🌐 Broad coverage
                  </span>
                </div>
              </div>
            </div>
          </button>

          <div className="flex-1" />

          {/* Back */}
          <button
            onClick={() => setShowModeChoice(false)}
            style={{
              alignSelf: 'flex-start',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 500,
              fontSize: '13px',
              color: '#6B697B',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '4px 0',
            }}
          >
            ← Back to overview
          </button>
        </div>
      </div>
    )
  }

  /* ──────────────────────────────────────────────
     Screen 1 — 3‑step explainer
  ────────────────────────────────────────────── */
  return (
    <div className="flex flex-col h-full" style={{ backgroundColor: '#FCFCFD' }}>
      {/* Header */}
      <div style={{ padding: '24px 24px 0', flexShrink: 0 }}>
        <div className="flex items-center" style={{ marginBottom: '4px' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M13 3L20 10H13V3Z" fill="#E45913" />
            <path d="M13 3L20 3L20 10" fill="#F58857" />
            <path d="M4 14L11 14V21L4 14Z" fill="#E45913" />
            <path d="M4 14L4 21L11 21" fill="#C44410" />
          </svg>
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: '13px',
              color: '#6B697B',
              marginLeft: '6px',
            }}
          >
            STUDIO ONBOARDING
          </span>
        </div>
        <h2
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 700,
            fontSize: '20px',
            lineHeight: '28px',
            color: '#3D3C52',
            marginTop: '12px',
          }}
        >
          Create your first walkthrough
        </h2>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
            fontSize: '14px',
            lineHeight: '20px',
            color: '#6B697B',
            marginTop: '4px',
          }}
        >
          It's simple — just 3 steps.
        </p>
      </div>

      {/* Progress dots */}
      <div className="flex items-center" style={{ padding: '20px 24px 0', gap: '6px' }}>
        {steps.map((_, i) => (
          <div
            key={i}
            style={{
              height: '3px',
              flex: 1,
              borderRadius: '2px',
              backgroundColor: i <= currentStep ? '#E45913' : '#ECECF3',
              transition: 'background-color 300ms',
            }}
          />
        ))}
      </div>

      {/* Step content */}
      <div className="flex-1 flex flex-col" style={{ padding: '28px 24px' }}>
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 600,
            fontSize: '11px',
            color: step.color,
            backgroundColor: step.bgColor,
            padding: '4px 10px',
            borderRadius: '100px',
            display: 'inline-flex',
            alignSelf: 'flex-start',
            marginBottom: '16px',
            letterSpacing: '0.5px',
          }}
        >
          STEP {currentStep + 1} OF 3
        </div>

        <div
          className="flex items-center justify-center"
          style={{
            width: '56px',
            height: '56px',
            borderRadius: '16px',
            backgroundColor: step.bgColor,
            marginBottom: '20px',
          }}
        >
          <step.icon size={28} color={step.color} strokeWidth={1.5} />
        </div>

        <h3
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 700,
            fontSize: '18px',
            lineHeight: '24px',
            color: '#3D3C52',
            marginBottom: '8px',
          }}
        >
          {step.title}
        </h3>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
            fontSize: '14px',
            lineHeight: '22px',
            color: '#6B697B',
            maxWidth: '300px',
          }}
        >
          {step.description}
        </p>

        <div className="flex-1" />

        {/* Contextual tips */}
        {currentStep === 0 && (
          <Tip color="#E45913" bg="#FFF8F5" border="#FEE2D6">
            <strong>Tip:</strong> The more pages you visit, the richer your content will be.
          </Tip>
        )}
        {currentStep === 1 && (
          <Tip color="#00897B" bg="#F0FBF9" border="#C8F0EA">
            <strong>Privacy:</strong> We only capture page structure, not your personal data.
          </Tip>
        )}
        {currentStep === 2 && (
          <Tip color="#E45913" bg="#FFF8F5" border="#FEE2D6">
            <strong>Fast:</strong> Most walkthroughs are ready in under 2 minutes.
          </Tip>
        )}
      </div>

      {/* Footer */}
      <div
        style={{
          padding: '16px 24px 24px',
          flexShrink: 0,
          display: 'flex',
          gap: '12px',
        }}
      >
        {currentStep > 0 && (
          <button
            onClick={() => setCurrentStep(currentStep - 1)}
            style={{
              flex: '0 0 auto',
              height: '44px',
              padding: '0 20px',
              borderRadius: '8px',
              border: '1px solid #DFDDE7',
              backgroundColor: '#FFFFFF',
              color: '#3D3C52',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 500,
              fontSize: '14px',
              cursor: 'pointer',
              transition: 'background-color 150ms',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#F6F6F9')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#FFFFFF')}
          >
            Back
          </button>
        )}
        <button
          onClick={handleNext}
          className="flex items-center justify-center"
          style={{
            flex: 1,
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
          {currentStep === steps.length - 1 ? "Let's go!" : 'Next'}
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  )
}

/* ── Reusable tip component ── */
const Tip: React.FC<{
  color: string
  bg: string
  border: string
  children: React.ReactNode
}> = ({ color, bg, border, children }) => (
  <div
    className="flex items-center"
    style={{
      padding: '12px 16px',
      backgroundColor: bg,
      borderRadius: '8px',
      border: `1px solid ${border}`,
      gap: '10px',
      marginBottom: '20px',
    }}
  >
    <div
      style={{
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        backgroundColor: color,
        flexShrink: 0,
      }}
    />
    <p
      style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: '12px',
        lineHeight: '16px',
        color: '#3D3C52',
      }}
    >
      {children}
    </p>
  </div>
)

export default WelcomeModal
