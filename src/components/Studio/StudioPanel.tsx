import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'
import ProjectBar from './ProjectBar'
import ContentSection from './ContentSection'
import WidgetsSection from './WidgetsSection'

interface StudioPanelProps {
  onClose?: () => void
}

const StudioPanel: React.FC<StudioPanelProps> = ({ onClose }) => {
  const navigate = useNavigate()
  const [activeView, setActiveView] = useState('home')
  const [projectName, setProjectName] = useState('Sharepoint_Demo')
  const [mode, setMode] = useState<'preview' | 'edit'>('preview')

  const handleContentClick = (type: string) => {
    navigate(`/editor/${type}`)
  }

  const handleWidgetClick = (type: string) => {
    navigate(`/widget/${type}`)
  }

  return (
    <div
      className="flex h-full overflow-hidden"
      style={{
        borderRadius: '8px 0 0 8px',
        boxShadow: '0px 4px 30px 10px rgba(0,0,0,0.08), 0px 8px 28px 4px rgba(0,0,0,0.1), 0px 6px 22px 4px rgba(0,0,0,0.12)',
      }}
    >
      {/* Dark sidebar navigation */}
      <Sidebar
        activeView={activeView}
        onViewChange={setActiveView}
      />

      {/* Main Panel */}
      <div
        className="flex flex-col flex-1 min-w-0"
        style={{ backgroundColor: '#F2F2F8' }}
      >
        {/* Header area */}
        <Header onClose={onClose} />

        {/* Project bar */}
        <ProjectBar
          projectName={projectName}
          mode={mode}
          onModeToggle={() => setMode(mode === 'preview' ? 'edit' : 'preview')}
          onProjectNameChange={setProjectName}
        />

        {/* Scrollable content area */}
        <div
          className="flex-1 overflow-y-auto"
          style={{ backgroundColor: '#FCFCFD' }}
        >
          <ContentSection onItemClick={handleContentClick} />
          <WidgetsSection onItemClick={handleWidgetClick} />
        </div>
      </div>
    </div>
  )
}

export default StudioPanel
