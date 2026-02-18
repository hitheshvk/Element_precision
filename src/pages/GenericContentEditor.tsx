import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Save,
  Eye,
  Link,
  Video,
  FileText,
  ExternalLink,
} from 'lucide-react'

interface GenericContentEditorProps {
  type: string
}

const typeInfo: Record<string, { title: string; icon: React.ReactNode; fields: string[] }> = {
  link: {
    title: 'Link',
    icon: <Link size={20} />,
    fields: ['title', 'url', 'description', 'openIn'],
  },
  video: {
    title: 'Video',
    icon: <Video size={20} />,
    fields: ['title', 'videoUrl', 'description', 'autoplay'],
  },
  text: {
    title: 'Text',
    icon: <FileText size={20} />,
    fields: ['title', 'content', 'format'],
  },
}

const GenericContentEditor: React.FC<GenericContentEditorProps> = ({ type }) => {
  const navigate = useNavigate()
  const info = typeInfo[type] || typeInfo.text
  const [title, setTitle] = useState(`My ${info.title}`)

  return (
    <div className="flex flex-col h-full bg-wf-panel-bg">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 bg-white border-b border-wf-border">
        <button
          onClick={() => navigate('/')}
          className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
        >
          <ArrowLeft size={18} />
        </button>
        <div className="flex items-center gap-2 flex-1">
          <div className="w-6 h-6 rounded-md bg-orange-100 text-wf-orange flex items-center justify-center">
            {info.icon}
          </div>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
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

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {type === 'link' && (
          <>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Link Title</label>
              <input
                type="text"
                defaultValue="Getting Started Guide"
                className="w-full text-sm bg-white border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-wf-orange/50"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">URL</label>
              <div className="flex items-center gap-2">
                <input
                  type="url"
                  defaultValue="https://example.com/guide"
                  className="flex-1 text-sm bg-white border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-wf-orange/50"
                />
                <button className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50">
                  <ExternalLink size={14} className="text-gray-500" />
                </button>
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Description</label>
              <textarea
                defaultValue="A comprehensive guide to getting started..."
                className="w-full text-sm bg-white border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-wf-orange/50 resize-none"
                rows={3}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Open in</label>
              <select className="w-full text-sm bg-white border border-gray-200 rounded-lg px-3 py-2 outline-none">
                <option>New Tab</option>
                <option>Same Tab</option>
                <option>Modal</option>
              </select>
            </div>
          </>
        )}

        {type === 'video' && (
          <>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Video Title</label>
              <input
                type="text"
                defaultValue="Product Walkthrough"
                className="w-full text-sm bg-white border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-wf-orange/50"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Video URL</label>
              <input
                type="url"
                defaultValue="https://youtube.com/watch?v=..."
                className="w-full text-sm bg-white border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-wf-orange/50"
              />
            </div>
            <div className="bg-gray-900 rounded-xl h-40 flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                <Video size={20} className="text-white ml-0.5" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Description</label>
              <textarea
                defaultValue="Watch this quick walkthrough to learn..."
                className="w-full text-sm bg-white border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-wf-orange/50 resize-none"
                rows={3}
              />
            </div>
          </>
        )}

        {type === 'text' && (
          <>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Title</label>
              <input
                type="text"
                defaultValue="Help Article"
                className="w-full text-sm bg-white border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-wf-orange/50"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Content</label>
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                <div className="flex items-center gap-1 px-2 py-1.5 border-b border-gray-100 bg-gray-50">
                  <button className="px-2 py-0.5 text-xs font-bold text-gray-500 hover:bg-gray-200 rounded">B</button>
                  <button className="px-2 py-0.5 text-xs italic text-gray-500 hover:bg-gray-200 rounded">I</button>
                  <button className="px-2 py-0.5 text-xs underline text-gray-500 hover:bg-gray-200 rounded">U</button>
                  <div className="w-px h-4 bg-gray-200 mx-1" />
                  <button className="px-2 py-0.5 text-xs text-gray-500 hover:bg-gray-200 rounded">H1</button>
                  <button className="px-2 py-0.5 text-xs text-gray-500 hover:bg-gray-200 rounded">H2</button>
                </div>
                <textarea
                  defaultValue="Write your help content here. You can use rich text formatting to style your content."
                  className="w-full text-sm px-3 py-2 outline-none resize-none"
                  rows={8}
                />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default GenericContentEditor


