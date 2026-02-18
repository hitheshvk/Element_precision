import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Save,
  Settings,
  Eye,
  Palette,
  Type,
  Move,
  Target,
  Lightbulb,
  MessageSquare,
  Rocket,
} from 'lucide-react'

const widgetInfo: Record<string, { title: string; description: string; icon: React.ReactNode }> = {
  beacon: {
    title: 'Beacon',
    description: 'A pulsing hotspot that draws attention to specific UI elements.',
    icon: <Target size={20} />,
  },
  'smart-tip': {
    title: 'Smart-tip',
    description: 'Contextual tooltips that appear on hover or click.',
    icon: <Lightbulb size={20} />,
  },
  popup: {
    title: 'Popup',
    description: 'Modal dialogs for announcements, surveys, or guidance.',
    icon: <MessageSquare size={20} />,
  },
  launchers: {
    title: 'Launchers',
    description: 'Floating action buttons to trigger help content.',
    icon: <Rocket size={20} />,
  },
}

const WidgetEditor: React.FC = () => {
  const navigate = useNavigate()
  const { type = 'beacon' } = useParams<{ type: string }>()
  const widget = widgetInfo[type] || widgetInfo.beacon

  const [widgetTitle, setWidgetTitle] = useState(`My ${widget.title}`)
  const [activeTab, setActiveTab] = useState('content')

  const tabs = [
    { id: 'content', label: 'Content', icon: Type },
    { id: 'style', label: 'Style', icon: Palette },
    { id: 'position', label: 'Position', icon: Move },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  return (
    <div className="flex flex-col h-full bg-wf-panel-bg">
      {/* Editor header */}
      <div className="flex items-center gap-3 px-4 py-3 bg-white border-b border-wf-border">
        <button
          onClick={() => navigate('/')}
          className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
        >
          <ArrowLeft size={18} />
        </button>
        <div className="flex items-center gap-2 flex-1">
          <div className="w-6 h-6 rounded-md bg-purple-100 text-wf-purple flex items-center justify-center">
            {widget.icon}
          </div>
          <input
            type="text"
            value={widgetTitle}
            onChange={(e) => setWidgetTitle(e.target.value)}
            className="text-sm font-medium text-wf-text bg-transparent border-none outline-none flex-1"
          />
        </div>
        <div className="flex items-center gap-1.5">
          <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500" title="Preview">
            <Eye size={16} />
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-wf-orange text-white text-xs font-medium rounded-lg hover:bg-orange-600 transition-colors">
            <Save size={13} />
            Save
          </button>
        </div>
      </div>

      {/* Widget info */}
      <div className="px-4 py-4 bg-white border-b border-wf-border">
        <p className="text-xs text-gray-500">{widget.description}</p>
      </div>

      {/* Tabs */}
      <div className="flex items-center bg-white border-b border-wf-border px-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium border-b-2 transition-colors ${
              activeTab === tab.id
                ? 'border-wf-orange text-wf-orange'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <tab.icon size={13} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'content' && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Title</label>
              <input
                type="text"
                defaultValue={`Welcome to ${widget.title}`}
                className="w-full text-sm bg-white border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-wf-orange/50"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Body</label>
              <textarea
                defaultValue="Add your message here..."
                className="w-full text-sm bg-white border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-wf-orange/50 resize-none"
                rows={4}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">CTA Button Text</label>
              <input
                type="text"
                defaultValue="Got it"
                className="w-full text-sm bg-white border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-wf-orange/50"
              />
            </div>
          </div>
        )}

        {activeTab === 'style' && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Theme</label>
              <div className="grid grid-cols-3 gap-2">
                {['Light', 'Dark', 'Brand'].map((theme) => (
                  <button
                    key={theme}
                    className="py-2 px-3 text-xs border border-gray-200 rounded-lg hover:border-wf-orange transition-colors"
                  >
                    {theme}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Accent Color</label>
              <div className="flex items-center gap-2">
                {['#FF6B2B', '#7B2D8E', '#3b82f6', '#10b981', '#ef4444'].map((color) => (
                  <button
                    key={color}
                    className="w-8 h-8 rounded-lg border-2 border-transparent hover:border-gray-300 transition-colors"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'position' && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Target Element</label>
              <button className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-gray-200 rounded-lg text-sm text-gray-400 hover:border-wf-orange hover:text-wf-orange transition-colors">
                <Target size={16} />
                Click to select element on page
              </button>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Placement</label>
              <select className="w-full text-sm bg-white border border-gray-200 rounded-lg px-3 py-2 outline-none">
                <option>Top</option>
                <option>Bottom</option>
                <option>Left</option>
                <option>Right</option>
                <option>Center (Modal)</option>
              </select>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-700">Auto-dismiss</p>
                <p className="text-xs text-gray-400">Automatically close after a duration</p>
              </div>
              <button className="w-10 h-5 rounded-full bg-gray-200 relative">
                <div className="w-4 h-4 rounded-full bg-white absolute top-0.5 left-0.5 shadow" />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-700">Show once</p>
                <p className="text-xs text-gray-400">Display only on first visit</p>
              </div>
              <button className="w-10 h-5 rounded-full bg-wf-orange relative">
                <div className="w-4 h-4 rounded-full bg-white absolute top-0.5 right-0.5 shadow" />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-700">Analytics</p>
                <p className="text-xs text-gray-400">Track engagement metrics</p>
              </div>
              <button className="w-10 h-5 rounded-full bg-wf-orange relative">
                <div className="w-4 h-4 rounded-full bg-white absolute top-0.5 right-0.5 shadow" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default WidgetEditor


