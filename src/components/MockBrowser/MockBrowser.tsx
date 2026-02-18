import React from 'react'
import {
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Star,
  Share,
  Search,
  Download,
  MoreVertical,
  Plus,
  Lock,
  Grid3X3,
  Puzzle,
} from 'lucide-react'

const MockBrowser: React.FC = () => {
  return (
    <div className="flex flex-col h-full bg-white" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
      {/* ===== Chrome Tab Bar ===== */}
      <div
        className="flex items-end px-0 relative select-none"
        style={{
          backgroundColor: '#dee1e6',
          paddingTop: '8px',
          paddingLeft: '78px', /* space for macOS traffic lights */
          minHeight: '42px',
        }}
      >
        {/* macOS traffic light buttons */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
          <div className="w-[12px] h-[12px] rounded-full bg-[#ff5f57] border border-[#e0443e]" />
          <div className="w-[12px] h-[12px] rounded-full bg-[#febc2e] border border-[#dea123]" />
          <div className="w-[12px] h-[12px] rounded-full bg-[#28c840] border border-[#1aab29]" />
        </div>

        {/* Active Tab */}
        <div
          className="relative flex items-center gap-2 px-3 min-w-[180px] max-w-[240px] h-[34px] rounded-t-lg"
          style={{
            backgroundColor: '#ffffff',
            marginBottom: '-1px',
            zIndex: 2,
          }}
        >
          {/* Tab favicon */}
          <div className="w-4 h-4 flex-shrink-0 rounded-sm overflow-hidden flex items-center justify-center bg-[#0a66c2]">
            <span className="text-white text-[8px] font-bold leading-none">in</span>
          </div>
          {/* Tab title */}
          <span className="text-[12px] text-[#1f1f1f] truncate flex-1">LinkedIn</span>
          {/* Tab close */}
          <button className="w-[18px] h-[18px] rounded-full flex items-center justify-center text-[#5f6368] hover:bg-[#e8eaed] text-[14px] leading-none flex-shrink-0">
            ×
          </button>
        </div>

        {/* Inactive tab example */}
        <div
          className="relative flex items-center gap-2 px-3 min-w-[160px] max-w-[200px] h-[30px] rounded-t-lg ml-0.5 cursor-pointer hover:bg-[#d0d4d8]"
          style={{
            backgroundColor: 'transparent',
            marginBottom: '-1px',
          }}
        >
          <div className="w-4 h-4 flex-shrink-0 rounded-sm overflow-hidden flex items-center justify-center bg-[#ea4335]">
            <span className="text-white text-[8px] font-bold leading-none">G</span>
          </div>
          <span className="text-[12px] text-[#5f6368] truncate flex-1">Google</span>
          <button className="w-[18px] h-[18px] rounded-full flex items-center justify-center text-[#5f6368] hover:bg-[#c6c9cc] text-[14px] leading-none flex-shrink-0 opacity-0 group-hover:opacity-100">
            ×
          </button>
        </div>

        {/* New tab button */}
        <button className="w-[28px] h-[28px] rounded-full flex items-center justify-center text-[#5f6368] hover:bg-[#c8ccd0] ml-1 mb-0.5 flex-shrink-0">
          <Plus size={16} strokeWidth={1.5} />
        </button>
      </div>

      {/* ===== Chrome Navigation / Toolbar ===== */}
      <div
        className="flex items-center gap-1 px-2"
        style={{
          backgroundColor: '#ffffff',
          height: '40px',
          borderBottom: '1px solid #e5e5e5',
        }}
      >
        {/* Nav buttons */}
        <button className="w-[30px] h-[30px] rounded-full flex items-center justify-center text-[#5f6368] hover:bg-[#f1f3f4]">
          <ChevronLeft size={18} strokeWidth={2} />
        </button>
        <button className="w-[30px] h-[30px] rounded-full flex items-center justify-center text-[#c4c7c9] cursor-default">
          <ChevronRight size={18} strokeWidth={2} />
        </button>
        <button className="w-[30px] h-[30px] rounded-full flex items-center justify-center text-[#5f6368] hover:bg-[#f1f3f4]">
          <RotateCw size={15} strokeWidth={2} />
        </button>

        {/* Omnibox / Address bar */}
        <div
          className="flex-1 flex items-center h-[30px] rounded-full mx-1 px-3"
          style={{
            backgroundColor: '#f1f3f4',
          }}
        >
          <Lock size={13} className="text-[#5f6368] mr-2 flex-shrink-0" strokeWidth={2} />
          <div className="flex items-center text-[13px]">
            <span className="text-[#5f6368]">linkedin.com</span>
            <span className="text-[#5f6368]">/feed</span>
          </div>
          <div className="ml-auto flex-shrink-0">
            <Star size={14} className="text-[#5f6368] hover:text-[#1a73e8] cursor-pointer" strokeWidth={2} />
          </div>
        </div>

        {/* Right side toolbar icons */}
        <div className="flex items-center gap-0">
          <button className="w-[30px] h-[30px] rounded-full flex items-center justify-center text-[#5f6368] hover:bg-[#f1f3f4]">
            <Share size={14} strokeWidth={2} />
          </button>
          <button className="w-[30px] h-[30px] rounded-full flex items-center justify-center text-[#5f6368] hover:bg-[#f1f3f4]">
            <Download size={14} strokeWidth={2} />
          </button>

          {/* Extensions puzzle icon */}
          <button className="w-[30px] h-[30px] rounded-full flex items-center justify-center text-[#5f6368] hover:bg-[#f1f3f4]">
            <Puzzle size={15} strokeWidth={2} />
          </button>

          {/* Profile avatar */}
          <button className="w-[28px] h-[28px] rounded-full flex items-center justify-center ml-1 overflow-hidden bg-[#1a73e8] hover:ring-2 hover:ring-[#e8f0fe]">
            <span className="text-white text-[13px] font-medium">J</span>
          </button>

          {/* Three dot menu */}
          <button className="w-[30px] h-[30px] rounded-full flex items-center justify-center text-[#5f6368] hover:bg-[#f1f3f4] ml-0.5">
            <MoreVertical size={16} strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* ===== Bookmarks Bar ===== */}
      <div
        className="flex items-center gap-1 px-3 select-none"
        style={{
          backgroundColor: '#ffffff',
          height: '30px',
          borderBottom: '1px solid #e5e5e5',
        }}
      >
        {[
          { label: 'Gmail', icon: '📧' },
          { label: 'YouTube', icon: '▶️' },
          { label: 'Google Drive', icon: '📁' },
          { label: 'Docs', icon: '📄' },
          { label: 'LinkedIn', icon: '💼' },
          { label: 'GitHub', icon: '🐙' },
        ].map((bm) => (
          <button
            key={bm.label}
            className="flex items-center gap-1.5 px-2 py-1 rounded text-[12px] text-[#5f6368] hover:bg-[#f1f3f4] cursor-pointer"
          >
            <span className="text-[11px]">{bm.icon}</span>
            <span>{bm.label}</span>
          </button>
        ))}
      </div>

      {/* ===== Simple Page Content ===== */}
      <div className="flex-1 overflow-y-auto" style={{ backgroundColor: '#f0f2f5' }}>
        <div className="max-w-[900px] mx-auto py-6 px-4">
          {/* Simple placeholder content blocks */}
          <div className="space-y-4">
            <div className="bg-white rounded-lg border border-[#e0e0e0] h-14" />
            <div className="bg-white rounded-lg border border-[#e0e0e0] h-36" />
            <div className="bg-white rounded-lg border border-[#e0e0e0] h-52" />
            <div className="bg-white rounded-lg border border-[#e0e0e0] h-28" />
            <div className="bg-white rounded-lg border border-[#e0e0e0] h-40" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default MockBrowser
