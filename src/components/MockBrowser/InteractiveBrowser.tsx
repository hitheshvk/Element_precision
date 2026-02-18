import React, { useState, useCallback } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Star,
  Share,
  Download,
  MoreVertical,
  Plus,
  Lock,
  Puzzle,
} from 'lucide-react'
import type { CapturedPage } from '../../pages/onboarding/RecordingMode'
import { SIMULATED_PAGES } from '../../pages/onboarding/RecordingMode'

interface InteractiveBrowserProps {
  /** When true, clicking navigation items captures pages */
  isRecording: boolean
  /** Called when user "navigates" to a new page during recording */
  onPageCapture?: (page: CapturedPage) => void
  /** Current page being shown (for auto-crawl mode) */
  currentPageUrl?: string
  /** Whether auto-crawl is controlling navigation */
  isAutoCrawl?: boolean
}

/*
  Simulated "pages" the user can navigate to.
  Each has a distinct layout so it feels like real navigation.
*/
const PAGE_LAYOUTS: Record<string, { title: string; domain: string; path: string; content: React.ReactNode }> = {
  '/dashboard': {
    title: 'Dashboard',
    domain: 'app.acme.com',
    path: '/dashboard',
    content: (
      <div className="max-w-[900px] mx-auto py-6 px-4 space-y-4">
        <div className="flex gap-4">
          <div className="flex-1 h-24 rounded-lg bg-gradient-to-br from-blue-500/10 to-blue-600/10 border border-blue-200/50 p-4">
            <div className="text-xs text-gray-400 mb-1">Total Users</div>
            <div className="text-2xl font-bold text-gray-700">12,847</div>
          </div>
          <div className="flex-1 h-24 rounded-lg bg-gradient-to-br from-green-500/10 to-green-600/10 border border-green-200/50 p-4">
            <div className="text-xs text-gray-400 mb-1">Active Today</div>
            <div className="text-2xl font-bold text-gray-700">3,421</div>
          </div>
          <div className="flex-1 h-24 rounded-lg bg-gradient-to-br from-purple-500/10 to-purple-600/10 border border-purple-200/50 p-4">
            <div className="text-xs text-gray-400 mb-1">Tasks Done</div>
            <div className="text-2xl font-bold text-gray-700">89%</div>
          </div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 h-48" />
        <div className="bg-white rounded-lg border border-gray-200 h-36" />
      </div>
    ),
  },
  '/admin/users': {
    title: 'User Management',
    domain: 'app.acme.com',
    path: '/admin/users',
    content: (
      <div className="max-w-[900px] mx-auto py-6 px-4 space-y-3">
        <div className="flex items-center justify-between mb-2">
          <div className="h-8 w-48 rounded bg-gray-100" />
          <div className="h-8 w-24 rounded bg-blue-500/10 border border-blue-200" />
        </div>
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex items-center gap-3 bg-white rounded-lg border border-gray-200 p-3">
            <div className="w-8 h-8 rounded-full bg-gray-200" />
            <div className="flex-1">
              <div className="h-3 w-32 rounded bg-gray-200 mb-1" />
              <div className="h-2 w-48 rounded bg-gray-100" />
            </div>
            <div className="h-6 w-16 rounded bg-green-100 border border-green-200" />
          </div>
        ))}
      </div>
    ),
  },
  '/settings/general': {
    title: 'Settings',
    domain: 'app.acme.com',
    path: '/settings/general',
    content: (
      <div className="max-w-[700px] mx-auto py-6 px-4 space-y-5">
        <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-4">
          <div className="h-4 w-32 rounded bg-gray-200" />
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="h-3 w-40 rounded bg-gray-100" />
                <div className="w-10 h-5 rounded-full bg-blue-400" />
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-4">
          <div className="h-4 w-24 rounded bg-gray-200" />
          <div className="h-10 w-full rounded bg-gray-50 border border-gray-200" />
          <div className="h-10 w-full rounded bg-gray-50 border border-gray-200" />
        </div>
      </div>
    ),
  },
  '/reports': {
    title: 'Reports & Analytics',
    domain: 'app.acme.com',
    path: '/reports',
    content: (
      <div className="max-w-[900px] mx-auto py-6 px-4 space-y-4">
        <div className="flex gap-3 mb-2">
          {['Daily', 'Weekly', 'Monthly'].map((t) => (
            <div key={t} className="px-4 py-1.5 rounded-full bg-gray-100 text-xs text-gray-500">{t}</div>
          ))}
        </div>
        <div className="bg-white rounded-lg border border-gray-200 h-52 p-4">
          {/* Chart placeholder */}
          <div className="flex items-end gap-2 h-full pb-4">
            {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 50, 95].map((h, i) => (
              <div key={i} className="flex-1 rounded-t" style={{ height: `${h}%`, backgroundColor: `rgba(59,130,246,${0.3 + (h / 100) * 0.7})` }} />
            ))}
          </div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 h-28" />
      </div>
    ),
  },
  '/help': {
    title: 'Help Center',
    domain: 'app.acme.com',
    path: '/help',
    content: (
      <div className="max-w-[700px] mx-auto py-6 px-4 space-y-4">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-100 p-6 text-center">
          <div className="h-5 w-48 rounded bg-blue-200/50 mx-auto mb-2" />
          <div className="h-10 w-64 rounded bg-white/60 border border-blue-100 mx-auto" />
        </div>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white rounded-lg border border-gray-200 p-3 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gray-100 flex-shrink-0" />
            <div className="flex-1">
              <div className="h-3 w-40 rounded bg-gray-200 mb-1" />
              <div className="h-2 w-56 rounded bg-gray-100" />
            </div>
          </div>
        ))}
      </div>
    ),
  },
  '/profile': {
    title: 'Profile Settings',
    domain: 'app.acme.com',
    path: '/profile',
    content: (
      <div className="max-w-[600px] mx-auto py-6 px-4 space-y-5">
        <div className="bg-white rounded-lg border border-gray-200 p-6 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-300 to-pink-400" />
          <div>
            <div className="h-4 w-32 rounded bg-gray-200 mb-2" />
            <div className="h-3 w-48 rounded bg-gray-100" />
          </div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-10 w-full rounded bg-gray-50 border border-gray-200" />
          ))}
        </div>
      </div>
    ),
  },
  '/notifications': {
    title: 'Notifications',
    domain: 'app.acme.com',
    path: '/notifications',
    content: (
      <div className="max-w-[700px] mx-auto py-6 px-4 space-y-2">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className={`flex items-center gap-3 p-3 rounded-lg border ${i <= 2 ? 'bg-blue-50/50 border-blue-100' : 'bg-white border-gray-200'}`}>
            <div className="w-8 h-8 rounded-full bg-gray-200 flex-shrink-0" />
            <div className="flex-1">
              <div className="h-3 w-52 rounded bg-gray-200 mb-1" />
              <div className="h-2 w-24 rounded bg-gray-100" />
            </div>
            <div className={`w-2 h-2 rounded-full ${i <= 2 ? 'bg-blue-500' : 'bg-transparent'}`} />
          </div>
        ))}
      </div>
    ),
  },
  '/billing': {
    title: 'Billing',
    domain: 'app.acme.com',
    path: '/billing',
    content: (
      <div className="max-w-[700px] mx-auto py-6 px-4 space-y-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="h-4 w-24 rounded bg-gray-200" />
            <div className="h-6 w-20 rounded bg-green-100 border border-green-200" />
          </div>
          <div className="h-3 w-48 rounded bg-gray-100 mb-2" />
          <div className="text-3xl font-bold text-gray-700 mb-1">$49<span className="text-sm font-normal text-gray-400">/mo</span></div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
              <div className="h-3 w-32 rounded bg-gray-100" />
              <div className="h-3 w-16 rounded bg-gray-100" />
            </div>
          ))}
        </div>
      </div>
    ),
  },
}

/* Default page when nothing is navigated */
const DEFAULT_PAGE = {
  title: 'Acme App',
  domain: 'app.acme.com',
  path: '/feed',
  content: (
    <div className="max-w-[900px] mx-auto py-6 px-4 space-y-4">
      <div className="bg-white rounded-lg border border-gray-200 h-14" />
      <div className="bg-white rounded-lg border border-gray-200 h-36" />
      <div className="bg-white rounded-lg border border-gray-200 h-52" />
      <div className="bg-white rounded-lg border border-gray-200 h-28" />
      <div className="bg-white rounded-lg border border-gray-200 h-40" />
    </div>
  ),
}

/* Nav items displayed in the simulated app */
const NAV_ITEMS = [
  { label: 'Dashboard', url: '/dashboard' },
  { label: 'Users', url: '/admin/users' },
  { label: 'Settings', url: '/settings/general' },
  { label: 'Reports', url: '/reports' },
  { label: 'Help', url: '/help' },
  { label: 'Profile', url: '/profile' },
  { label: 'Notifications', url: '/notifications' },
  { label: 'Billing', url: '/billing' },
]

const InteractiveBrowser: React.FC<InteractiveBrowserProps> = ({
  isRecording,
  onPageCapture,
  currentPageUrl,
  isAutoCrawl,
}) => {
  const [activePath, setActivePath] = useState('/feed')
  const [history, setHistory] = useState<string[]>(['/feed'])
  const [historyIndex, setHistoryIndex] = useState(0)
  const capturedUrlsRef = React.useRef(new Set<string>())

  // When auto-crawl drives navigation
  React.useEffect(() => {
    if (isAutoCrawl && currentPageUrl) {
      setActivePath(currentPageUrl)
    }
  }, [isAutoCrawl, currentPageUrl])

  const navigateTo = useCallback(
    (url: string) => {
      setActivePath(url)
      setHistory((h) => [...h.slice(0, historyIndex + 1), url])
      setHistoryIndex((i) => i + 1)

      // If recording and this is a new page, capture it
      if (isRecording && onPageCapture && !capturedUrlsRef.current.has(url)) {
        const sim = SIMULATED_PAGES.find((p) => p.url === url)
        if (sim) {
          capturedUrlsRef.current.add(url)
          onPageCapture({
            id: String(Date.now()),
            title: sim.title,
            url: sim.url,
            timestamp: Date.now(),
            thumbnail: sim.thumbnail,
          })
        }
      }
    },
    [isRecording, onPageCapture, historyIndex],
  )

  const goBack = useCallback(() => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1
      setHistoryIndex(newIndex)
      setActivePath(history[newIndex])
    }
  }, [history, historyIndex])

  const goForward = useCallback(() => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1
      setHistoryIndex(newIndex)
      setActivePath(history[newIndex])
    }
  }, [history, historyIndex])

  const pageData = PAGE_LAYOUTS[activePath] || DEFAULT_PAGE

  return (
    <div
      className="flex flex-col h-full bg-white"
      style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}
    >
      {/* ===== Chrome Tab Bar ===== */}
      <div
        className="flex items-end px-0 relative select-none"
        style={{
          backgroundColor: '#dee1e6',
          paddingTop: '8px',
          paddingLeft: '78px',
          minHeight: '42px',
        }}
      >
        {/* macOS traffic lights */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
          <div className="w-[12px] h-[12px] rounded-full bg-[#ff5f57] border border-[#e0443e]" />
          <div className="w-[12px] h-[12px] rounded-full bg-[#febc2e] border border-[#dea123]" />
          <div className="w-[12px] h-[12px] rounded-full bg-[#28c840] border border-[#1aab29]" />
        </div>

        {/* Active Tab */}
        <div
          className="relative flex items-center gap-2 px-3 min-w-[180px] max-w-[240px] h-[34px] rounded-t-lg"
          style={{ backgroundColor: '#ffffff', marginBottom: '-1px', zIndex: 2 }}
        >
          <div className="w-4 h-4 flex-shrink-0 rounded-sm overflow-hidden flex items-center justify-center bg-[#4f46e5]">
            <span className="text-white text-[8px] font-bold leading-none">A</span>
          </div>
          <span className="text-[12px] text-[#1f1f1f] truncate flex-1">{pageData.title}</span>
          <button className="w-[18px] h-[18px] rounded-full flex items-center justify-center text-[#5f6368] hover:bg-[#e8eaed] text-[14px] leading-none flex-shrink-0">
            ×
          </button>
        </div>

        <button className="w-[28px] h-[28px] rounded-full flex items-center justify-center text-[#5f6368] hover:bg-[#c8ccd0] ml-1 mb-0.5 flex-shrink-0">
          <Plus size={16} strokeWidth={1.5} />
        </button>
      </div>

      {/* ===== Toolbar ===== */}
      <div
        className="flex items-center gap-1 px-2"
        style={{ backgroundColor: '#ffffff', height: '40px', borderBottom: '1px solid #e5e5e5' }}
      >
        <button
          onClick={goBack}
          className={`w-[30px] h-[30px] rounded-full flex items-center justify-center ${
            historyIndex > 0 ? 'text-[#5f6368] hover:bg-[#f1f3f4] cursor-pointer' : 'text-[#c4c7c9] cursor-default'
          }`}
        >
          <ChevronLeft size={18} strokeWidth={2} />
        </button>
        <button
          onClick={goForward}
          className={`w-[30px] h-[30px] rounded-full flex items-center justify-center ${
            historyIndex < history.length - 1 ? 'text-[#5f6368] hover:bg-[#f1f3f4] cursor-pointer' : 'text-[#c4c7c9] cursor-default'
          }`}
        >
          <ChevronRight size={18} strokeWidth={2} />
        </button>
        <button className="w-[30px] h-[30px] rounded-full flex items-center justify-center text-[#5f6368] hover:bg-[#f1f3f4]">
          <RotateCw size={15} strokeWidth={2} />
        </button>

        {/* Address bar */}
        <div className="flex-1 flex items-center h-[30px] rounded-full mx-1 px-3" style={{ backgroundColor: '#f1f3f4' }}>
          <Lock size={13} className="text-[#5f6368] mr-2 flex-shrink-0" strokeWidth={2} />
          <div className="flex items-center text-[13px]">
            <span className="text-[#5f6368]">{pageData.domain}</span>
            <span className="text-[#5f6368]">{pageData.path}</span>
          </div>
          <div className="ml-auto flex-shrink-0">
            <Star size={14} className="text-[#5f6368] hover:text-[#1a73e8] cursor-pointer" strokeWidth={2} />
          </div>
        </div>

        <div className="flex items-center gap-0">
          <button className="w-[30px] h-[30px] rounded-full flex items-center justify-center text-[#5f6368] hover:bg-[#f1f3f4]">
            <Share size={14} strokeWidth={2} />
          </button>
          <button className="w-[30px] h-[30px] rounded-full flex items-center justify-center text-[#5f6368] hover:bg-[#f1f3f4]">
            <Download size={14} strokeWidth={2} />
          </button>
          <button className="w-[30px] h-[30px] rounded-full flex items-center justify-center text-[#5f6368] hover:bg-[#f1f3f4]">
            <Puzzle size={15} strokeWidth={2} />
          </button>
          <button className="w-[28px] h-[28px] rounded-full flex items-center justify-center ml-1 overflow-hidden bg-[#1a73e8] hover:ring-2 hover:ring-[#e8f0fe]">
            <span className="text-white text-[13px] font-medium">J</span>
          </button>
          <button className="w-[30px] h-[30px] rounded-full flex items-center justify-center text-[#5f6368] hover:bg-[#f1f3f4] ml-0.5">
            <MoreVertical size={16} strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* ===== App content with sidebar nav ===== */}
      <div className="flex flex-1 overflow-hidden">
        {/* App sidebar navigation */}
        <div
          className="flex flex-col"
          style={{
            width: '200px',
            backgroundColor: '#fafafa',
            borderRight: '1px solid #e5e5e5',
            padding: '12px 8px',
            flexShrink: 0,
          }}
        >
          {/* App logo */}
          <div className="flex items-center gap-2 px-3 mb-4">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #4f46e5, #7c3aed)' }}
            >
              <span className="text-white text-xs font-bold">A</span>
            </div>
            <span style={{ fontSize: '14px', fontWeight: 600, color: '#1f1f1f' }}>Acme App</span>
          </div>

          {/* Nav links */}
          {NAV_ITEMS.map((item) => {
            const isActive = activePath === item.url
            return (
              <button
                key={item.url}
                onClick={() => navigateTo(item.url)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: isActive ? '#e8e5ff' : 'transparent',
                  color: isActive ? '#4f46e5' : '#5f6368',
                  fontFamily: 'inherit',
                  fontSize: '13px',
                  fontWeight: isActive ? 500 : 400,
                  cursor: 'pointer',
                  textAlign: 'left',
                  width: '100%',
                  transition: 'background-color 100ms',
                }}
                onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.backgroundColor = '#f1f1f1' }}
                onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.backgroundColor = 'transparent' }}
              >
                {item.label}
              </button>
            )
          })}
        </div>

        {/* Page content */}
        <div className="flex-1 overflow-y-auto" style={{ backgroundColor: '#f5f5f5' }}>
          {pageData.content}
        </div>
      </div>

      {/* Recording border glow */}
      {isRecording && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '0',
            border: '2px solid rgba(239,68,68,0.3)',
            pointerEvents: 'none',
            zIndex: 40,
          }}
        />
      )}
    </div>
  )
}

export default InteractiveBrowser

