import React, { useState, useCallback } from 'react'
import LoginScreen from './LoginScreen'
import WelcomeModal from './WelcomeModal'
import RecordingPanel from './RecordingPanel'
import AutoCrawlPanel from './AutoCrawlPanel'
import PagesReview from './PagesReview'
import ProcessingScreen from './ProcessingScreen'
import OutputScreen from './OutputScreen'
import type { CapturedPage } from './RecordingMode'
import type { CaptureMode } from './WelcomeModal'

/**
 * Onboarding flow state machine
 *
 *   login → welcome → ┬─ manual-recording ─┬→ review → processing → output → studio
 *                      └─ auto-crawl ───────┘            ↑   (record more)
 *                                                ↑───────┘
 *
 * During `manual-recording` and `auto-crawl`, the right panel shows a
 * minimal status view while the web app (left side) is the primary surface.
 */
export type FlowStep =
  | 'login'
  | 'welcome'
  | 'manual-recording'
  | 'auto-crawl'
  | 'review'
  | 'processing'
  | 'output'

export interface OnboardingState {
  step: FlowStep
  capturedPages: CapturedPage[]
  captureMode: CaptureMode | null
}

interface OnboardingFlowProps {
  /** Called when the whole onboarding is complete */
  onComplete: () => void
  /**
   * Lifted state so App.tsx can control the browser area.
   * If not provided, the component manages its own state.
   */
  state?: OnboardingState
  onStateChange?: (state: OnboardingState) => void
}

const OnboardingFlow: React.FC<OnboardingFlowProps> = ({
  onComplete,
  state: externalState,
  onStateChange,
}) => {
  /* ── Internal state (used when external state is not provided) ── */
  const [internalState, setInternalState] = useState<OnboardingState>({
    step: 'login',
    capturedPages: [],
    captureMode: null,
  })

  const state = externalState ?? internalState
  const setState = useCallback(
    (next: OnboardingState | ((prev: OnboardingState) => OnboardingState)) => {
      if (onStateChange) {
        const value = typeof next === 'function' ? next(externalState!) : next
        onStateChange(value)
      } else {
        setInternalState(next as any)
      }
    },
    [onStateChange, externalState],
  )

  /* ── Handlers ── */
  const handleLogin = useCallback(() => {
    setState((s) => ({ ...s, step: 'welcome' }))
  }, [setState])

  const handleWelcomeStart = useCallback(
    (mode: CaptureMode) => {
      setState((s) => ({
        ...s,
        step: mode === 'manual' ? 'manual-recording' : 'auto-crawl',
        captureMode: mode,
        capturedPages: [],
      }))
    },
    [setState],
  )

  const handleRecordingFinish = useCallback(() => {
    setState((s) => ({ ...s, step: 'review' }))
  }, [setState])

  const handleAutoCrawlFinish = useCallback(
    (pages: CapturedPage[]) => {
      setState((s) => ({ ...s, capturedPages: pages, step: 'review' }))
    },
    [setState],
  )

  const handleReviewConfirm = useCallback(
    (pages: CapturedPage[]) => {
      setState((s) => ({ ...s, capturedPages: pages, step: 'processing' }))
    },
    [setState],
  )

  const handleRecordMore = useCallback(() => {
    setState((s) => ({
      ...s,
      step: s.captureMode === 'auto' ? 'auto-crawl' : 'manual-recording',
    }))
  }, [setState])

  const handleProcessingComplete = useCallback(() => {
    setState((s) => ({ ...s, step: 'output' }))
  }, [setState])

  const handleStartCreating = useCallback(() => {
    onComplete()
  }, [onComplete])

  /* ── Render ── */
  return (
    <div className="h-full w-full">
      {state.step === 'login' && <LoginScreen onLogin={handleLogin} />}

      {state.step === 'welcome' && <WelcomeModal onStart={handleWelcomeStart} />}

      {state.step === 'manual-recording' && (
        <RecordingPanel pages={state.capturedPages} />
      )}

      {state.step === 'auto-crawl' && (
        <AutoCrawlPanel
          onFinish={handleAutoCrawlFinish}
          onPageDiscovered={(page) =>
            setState((s) => ({
              ...s,
              capturedPages: [...s.capturedPages, page],
            }))
          }
        />
      )}

      {state.step === 'review' && (
        <PagesReview
          pages={state.capturedPages}
          onConfirm={handleReviewConfirm}
          onRecordMore={handleRecordMore}
        />
      )}

      {state.step === 'processing' && (
        <ProcessingScreen
          pages={state.capturedPages}
          onComplete={handleProcessingComplete}
        />
      )}

      {state.step === 'output' && (
        <OutputScreen
          pages={state.capturedPages}
          onStartCreating={handleStartCreating}
        />
      )}
    </div>
  )
}

export default OnboardingFlow
