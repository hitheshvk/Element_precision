import React from 'react'
import { Pencil } from 'lucide-react'

interface ProjectBarProps {
  projectName: string
  mode: 'preview' | 'edit'
  onModeToggle: () => void
  onProjectNameChange?: (name: string) => void
}

/* Broadcast / Preview icon — concentric signal arcs with center dot */
const PreviewIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#0975D7" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="8" cy="8" r="1.5" fill="#0975D7" stroke="none" />
    <path d="M4.5 11.5A5.25 5.25 0 0 1 4.5 4.5" />
    <path d="M11.5 4.5a5.25 5.25 0 0 1 0 7" />
    <path d="M2.5 13.5A8.25 8.25 0 0 1 2.5 2.5" />
    <path d="M13.5 2.5a8.25 8.25 0 0 1 0 11" />
  </svg>
)

const ProjectBar: React.FC<ProjectBarProps> = ({
  projectName,
  mode,
  onModeToggle,
  onProjectNameChange,
}) => {
  const [isEditing, setIsEditing] = React.useState(false)
  const [name, setName] = React.useState(projectName)

  const handleSubmit = () => {
    setIsEditing(false)
    onProjectNameChange?.(name)
  }

  return (
    <div
      className="flex items-center justify-between"
      style={{
        backgroundColor: '#FCFCFD',
        height: '56px',
        flexShrink: 0,
        paddingLeft: '24px',
        paddingRight: '24px',
      }}
    >
      {/* Project name */}
      <div className="flex items-center">
        {isEditing ? (
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={handleSubmit}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 500,
              fontSize: '14px',
              lineHeight: '20px',
              color: '#3D3C52',
              border: '1px solid #0975D7',
              borderRadius: '4px',
              padding: '2px 8px',
              outline: 'none',
            }}
            autoFocus
          />
        ) : (
          <span
            onClick={() => setIsEditing(true)}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 500,
              fontSize: '14px',
              lineHeight: '20px',
              color: '#3D3C52',
              cursor: 'pointer',
            }}
          >
            {name}
          </span>
        )}
      </div>

      {/* Preview/Edit mode button */}
      <button
        onClick={onModeToggle}
        className="flex items-center transition-colors"
        style={{
          gap: '8px',
          padding: '6px 12px',
          borderRadius: '4px',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#F2F2F8')}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
      >
        {mode === 'preview' ? (
          <>
            <PreviewIcon />
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                fontSize: '14px',
                lineHeight: '20px',
                color: '#0975D7',
              }}
            >
              Preview mode
            </span>
          </>
        ) : (
          <>
            <Pencil size={16} color="#0975D7" strokeWidth={1.5} />
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                fontSize: '14px',
                lineHeight: '20px',
                color: '#0975D7',
              }}
            >
              Edit mode
            </span>
          </>
        )}
      </button>
    </div>
  )
}

export default ProjectBar
