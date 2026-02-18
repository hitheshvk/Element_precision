import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Plus,
  GripVertical,
  Trash2,
  Play,
  Save,
  Settings,
  Eye,
  MousePointer2,
} from 'lucide-react'
import type { FlowStep } from '../types'

const FlowEditor: React.FC = () => {
  const navigate = useNavigate()
  const [flowTitle, setFlowTitle] = useState('Untitled Flow')
  const [steps, setSteps] = useState<FlowStep[]>([
    {
      id: '1',
      title: 'Step 1',
      description: 'Click on the "Get Started" button',
      targetSelector: '',
      position: 'bottom',
      order: 1,
    },
  ])

  const addStep = () => {
    const newStep: FlowStep = {
      id: String(Date.now()),
      title: `Step ${steps.length + 1}`,
      description: '',
      targetSelector: '',
      position: 'bottom',
      order: steps.length + 1,
    }
    setSteps([...steps, newStep])
  }

  const removeStep = (id: string) => {
    setSteps(steps.filter((s) => s.id !== id))
  }

  const updateStep = (id: string, field: keyof FlowStep, value: string) => {
    setSteps(steps.map((s) => (s.id === id ? { ...s, [field]: value } : s)))
  }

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
          <div className="w-2 h-2 rounded-full bg-wf-orange" />
          <input
            type="text"
            value={flowTitle}
            onChange={(e) => setFlowTitle(e.target.value)}
            className="text-sm font-medium text-wf-text bg-transparent border-none outline-none flex-1"
          />
        </div>
        <div className="flex items-center gap-1.5">
          <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500" title="Preview">
            <Eye size={16} />
          </button>
          <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500" title="Settings">
            <Settings size={16} />
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-wf-orange text-white text-xs font-medium rounded-lg hover:bg-orange-600 transition-colors">
            <Save size={13} />
            Save
          </button>
        </div>
      </div>

      {/* Steps list */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {steps.map((step, index) => (
          <div
            key={step.id}
            className="bg-white rounded-xl border border-wf-border p-4 hover:border-wf-orange/30 transition-colors group"
          >
            <div className="flex items-start gap-3">
              <div className="flex items-center gap-2 mt-1">
                <GripVertical size={14} className="text-gray-300 cursor-grab" />
                <div className="w-6 h-6 rounded-full bg-wf-orange/10 text-wf-orange flex items-center justify-center text-xs font-bold">
                  {index + 1}
                </div>
              </div>
              <div className="flex-1 space-y-2.5">
                <input
                  type="text"
                  value={step.title}
                  onChange={(e) => updateStep(step.id, 'title', e.target.value)}
                  className="text-sm font-medium text-wf-text bg-transparent border-none outline-none w-full"
                  placeholder="Step title"
                />
                <textarea
                  value={step.description}
                  onChange={(e) => updateStep(step.id, 'description', e.target.value)}
                  className="text-xs text-gray-500 bg-gray-50 rounded-lg px-3 py-2 w-full resize-none outline-none border border-transparent focus:border-wf-orange/30"
                  rows={2}
                  placeholder="Describe what the user should do..."
                />
                <div className="flex items-center gap-2">
                  <button className="flex items-center gap-1.5 text-xs text-wf-accent-blue hover:text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md transition-colors">
                    <MousePointer2 size={12} />
                    Select target element
                  </button>
                  <select
                    value={step.position}
                    onChange={(e) => updateStep(step.id, 'position', e.target.value)}
                    className="text-xs bg-gray-50 border border-gray-200 rounded-md px-2 py-1 outline-none"
                  >
                    <option value="top">Top</option>
                    <option value="bottom">Bottom</option>
                    <option value="left">Left</option>
                    <option value="right">Right</option>
                  </select>
                </div>
              </div>
              <button
                onClick={() => removeStep(step.id)}
                className="p-1.5 rounded-lg hover:bg-red-50 text-gray-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}

        {/* Add step button */}
        <button
          onClick={addStep}
          className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-gray-200 rounded-xl text-sm text-gray-400 hover:border-wf-orange hover:text-wf-orange transition-colors"
        >
          <Plus size={16} />
          Add Step
        </button>
      </div>

      {/* Bottom bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-white border-t border-wf-border">
        <span className="text-xs text-gray-400">{steps.length} step{steps.length !== 1 ? 's' : ''}</span>
        <button className="flex items-center gap-1.5 px-4 py-2 bg-green-500 text-white text-xs font-medium rounded-lg hover:bg-green-600 transition-colors">
          <Play size={13} />
          Preview Flow
        </button>
      </div>
    </div>
  )
}

export default FlowEditor


