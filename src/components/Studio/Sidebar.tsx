import React from 'react'

interface SidebarProps {
  activeView: string
  onViewChange: (view: string) => void
}

/* Whatfix brand mark — orange geometric shapes matching Figma */
const WhatfixMarkIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    {/* Top-right triangular shape */}
    <path d="M13 3L20 10H13V3Z" fill="#E45913" />
    <path d="M13 3L20 3L20 10" fill="#F58857" />
    {/* Bottom-left triangular shape */}
    <path d="M4 14L11 14V21L4 14Z" fill="#E45913" />
    <path d="M4 14L4 21L11 21" fill="#C44410" />
  </svg>
)

/* Salesforce/cloud icon — blue cloud matching Figma */
const CloudIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path
      d="M6.5 20C4.01 20 2 17.99 2 15.5c0-2.17 1.56-3.98 3.62-4.38C6.08 8.2 8.86 6 12.13 6c2.67 0 5.02 1.52 6.22 3.74.38-.16.79-.24 1.22-.24C21.46 9.5 23 11.04 23 12.93c0 .45-.09.88-.24 1.27A3.5 3.5 0 0 1 20.5 20h-14z"
      fill="#00A1E0"
    />
  </svg>
)

/* Plus icon for create button */
const PlusIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round">
    <path d="M7 1v12" />
    <path d="M1 7h12" />
  </svg>
)

/* Troubleshoot / diagnostics icon — circle with crosshair */
const TroubleshootIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#9998A7" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="10" cy="10" r="7" />
    <path d="M10 5.5v9" />
    <path d="M5.5 10h9" />
  </svg>
)

/* Logout icon */
const LogoutIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9998A7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
)

const Sidebar: React.FC<SidebarProps> = ({ activeView, onViewChange }) => {
  return (
    <div
      className="flex flex-col items-center h-full flex-shrink-0"
      style={{
        width: '48px',
        backgroundColor: '#1F1F32',
        borderTopLeftRadius: '8px',
        borderBottomLeftRadius: '8px',
      }}
    >
      {/* Navigation Items */}
      <div className="flex flex-col items-center" style={{ gap: '4px', paddingTop: '8px', paddingLeft: '4px', paddingRight: '4px' }}>
        {/* Whatfix product icon */}
        <button
          onClick={() => onViewChange('home')}
          className="relative flex items-center justify-center cursor-pointer"
          style={{ width: '40px', height: '40px', borderRadius: '8px' }}
        >
          <WhatfixMarkIcon />
          {/* Active indicator dot */}
          <div
            className="absolute rounded-full"
            style={{ width: '6px', height: '6px', backgroundColor: '#E45913', right: '2px', bottom: '2px' }}
          />
        </button>

        {/* Salesforce / cloud product icon */}
        <button
          onClick={() => onViewChange('salesforce')}
          className="relative flex items-center justify-center cursor-pointer"
          style={{ width: '40px', height: '40px', borderRadius: '8px' }}
        >
          <CloudIcon />
          <div
            className="absolute rounded-full"
            style={{ width: '6px', height: '6px', backgroundColor: '#E45913', right: '2px', bottom: '2px' }}
          />
        </button>

        {/* Add / Create new — dark bg with border */}
        <button
          onClick={() => onViewChange('add')}
          className="flex items-center justify-center cursor-pointer"
          style={{ width: '40px', height: '40px', padding: '4px' }}
        >
          <div
            className="flex items-center justify-center"
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              backgroundColor: '#3D3C52',
              border: '1px solid #525066',
            }}
          >
            <PlusIcon />
          </div>
        </button>

        {/* Troubleshoot / Diagnostics */}
        <button
          onClick={() => onViewChange('troubleshoot')}
          className="flex items-center justify-center cursor-pointer"
          style={{ width: '40px', height: '40px', borderRadius: '8px' }}
        >
          <TroubleshootIcon />
        </button>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Footer Items — separator + logout */}
      <div className="flex flex-col items-center" style={{ paddingLeft: '4px', paddingRight: '4px', paddingBottom: '8px' }}>
        {/* Separator line */}
        <div style={{ width: '40px', height: '1px', backgroundColor: '#525066', marginBottom: '8px' }} />

        {/* Logout */}
        <button
          className="flex items-center justify-center cursor-pointer"
          style={{ width: '40px', height: '40px', borderRadius: '8px' }}
        >
          <LogoutIcon />
        </button>
      </div>
    </div>
  )
}

export default Sidebar
