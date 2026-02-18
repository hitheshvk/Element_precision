import React, { useState, useCallback } from 'react'
import { Routes, Route } from 'react-router-dom'
import MockBrowser from './components/MockBrowser/MockBrowser'
import InteractiveBrowser from './components/MockBrowser/InteractiveBrowser'
import StudioPanel from './components/Studio/StudioPanel'
import ContentEditor from './pages/ContentEditor'
import WidgetEditor from './pages/WidgetEditor'
import OnboardingFlow from './pages/onboarding/OnboardingFlow'
import RecordingOverlay from './pages/onboarding/RecordingOverlay'
import type { OnboardingState } from './pages/onboarding/OnboardingFlow'
import type { CapturedPage } from './pages/onboarding/RecordingMode'

const App: React.FC = () => {
  const [isStudioOpen, setIsStudioOpen] = useState(true)
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false)

  /* Onboarding state lifted here so we can control the browser + panel */
  const [onboardingState, setOnboardingState] = useState<OnboardingState>({
    step: 'login',
    capturedPages: [],
    captureMode: null,
  })

  const isManualRecording = onboardingState.step === 'manual-recording'
  const isAutoCrawl = onboardingState.step === 'auto-crawl'
  const isRecording = isManualRecording || isAutoCrawl

  /* During recording the right panel shrinks to a narrow status view */
  const panelWidth = isRecording ? 280 : 431

  /* Handle page capture from the interactive browser (manual mode) */
  const handlePageCapture = useCallback((page: CapturedPage) => {
    setOnboardingState((s) => ({
      ...s,
      capturedPages: [...s.capturedPages, page],
    }))
  }, [])

  /* Stop recording from the overlay */
  const handleRecordingFinish = useCallback(() => {
    setOnboardingState((s) => ({ ...s, step: 'review' }))
  }, [])

  /* Get current auto-crawl URL for driving the browser */
  const autoCrawlUrl =
    isAutoCrawl && onboardingState.capturedPages.length > 0
      ? onboardingState.capturedPages[onboardingState.capturedPages.length - 1].url
      : undefined

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-gray-100">
      {/* ═══════════ Left side — Browser / Web App ═══════════ */}
      <div className="flex-1 min-w-0 overflow-hidden relative">
        {hasCompletedOnboarding || (!isRecording && onboardingState.step === 'login') ? (
          /* Default mock browser */
          <MockBrowser />
        ) : isRecording ? (
          /* Interactive browser during recording */
          <InteractiveBrowser
            isRecording={isManualRecording}
            onPageCapture={handlePageCapture}
            currentPageUrl={autoCrawlUrl}
            isAutoCrawl={isAutoCrawl}
          />
        ) : (
          /* Static browser for non‑recording onboarding steps */
          <InteractiveBrowser
            isRecording={false}
          />
        )}

        {/* Floating recording overlay — only during manual recording */}
        {isManualRecording && (
          <RecordingOverlay
            pages={onboardingState.capturedPages}
            onFinish={handleRecordingFinish}
          />
        )}
      </div>

      {/* ═══════════ Right side — Studio Panel ═══════════ */}
      {isStudioOpen && (
        <div
          className="flex-shrink-0 h-full relative"
          style={{
            width: `${panelWidth}px`,
            transition: 'width 350ms cubic-bezier(.4,0,.2,1)',
          }}
        >
          {!hasCompletedOnboarding ? (
            /* Onboarding flow */
            <div
              className="h-full bg-white rounded-tl-[8px] rounded-bl-[8px] overflow-hidden"
              style={{
                boxShadow:
                  '0px 4px 30px 10px rgba(0,0,0,0.08), 0px 8px 28px 4px rgba(0,0,0,0.1), 0px 6px 22px 4px rgba(0,0,0,0.12)',
              }}
            >
              <OnboardingFlow
                onComplete={() => setHasCompletedOnboarding(true)}
                state={onboardingState}
                onStateChange={setOnboardingState}
              />
            </div>
          ) : (
            /* Main studio routes */
            <Routes>
              <Route
                path="/"
                element={<StudioPanel onClose={() => setIsStudioOpen(false)} />}
              />
              <Route
                path="/editor/:type"
                element={
                  <div
                    className="h-full bg-white rounded-tl-[8px] rounded-bl-[8px] overflow-hidden"
                    style={{
                      boxShadow:
                        '0px 4px 30px 10px rgba(0,0,0,0.08), 0px 8px 28px 4px rgba(0,0,0,0.1), 0px 6px 22px 4px rgba(0,0,0,0.12)',
                    }}
                  >
                    <ContentEditor />
                  </div>
                }
              />
              <Route
                path="/widget/:type"
                element={
                  <div
                    className="h-full bg-white rounded-tl-[8px] rounded-bl-[8px] overflow-hidden"
                    style={{
                      boxShadow:
                        '0px 4px 30px 10px rgba(0,0,0,0.08), 0px 8px 28px 4px rgba(0,0,0,0.1), 0px 6px 22px 4px rgba(0,0,0,0.12)',
                    }}
                  >
                    <WidgetEditor />
                  </div>
                }
              />
            </Routes>
          )}
        </div>
      )}

      {/* ═══════════ Reopen button ═══════════ */}
      {!isStudioOpen && (
        <button
          onClick={() => setIsStudioOpen(true)}
          className="fixed right-4 top-4 z-50 flex items-center gap-2 px-4 py-2.5 bg-[#E45913] text-white text-sm font-medium rounded-lg shadow-lg hover:bg-[#c94e10] transition-all hover:shadow-xl"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path
              d="M4 4V12H12"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M4 20H12V12"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Open Studio
        </button>
      )}
    </div>
  )
}

export default App
