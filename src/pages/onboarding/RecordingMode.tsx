import React from 'react'

/*
  RecordingMode is now split into two parts that live in App.tsx's layout:
    1. RecordingOverlay  — floating controls on top of the web app (left side)
    2. RecordingPanel    — minimal right‑side status panel

  This file re‑exports the shared types only.
*/

export interface CapturedPage {
  id: string
  title: string
  url: string
  timestamp: number
  thumbnail: string
}

/*
  Simulated pages the user "navigates" through.
  In production these would come from actual browser navigation events.
*/
export const SIMULATED_PAGES: Omit<CapturedPage, 'id' | 'timestamp'>[] = [
  { title: 'Dashboard',          url: '/dashboard',          thumbnail: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
  { title: 'User Management',    url: '/admin/users',        thumbnail: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
  { title: 'Settings',           url: '/settings/general',   thumbnail: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
  { title: 'Reports & Analytics', url: '/reports',           thumbnail: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' },
  { title: 'Help Center',        url: '/help',               thumbnail: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
  { title: 'Profile Settings',   url: '/profile',            thumbnail: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)' },
  { title: 'Notifications',      url: '/notifications',      thumbnail: 'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)' },
  { title: 'Billing',            url: '/billing',            thumbnail: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)' },
]

export default {}
