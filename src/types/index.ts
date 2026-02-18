export type ContentType = 'flow' | 'link' | 'video' | 'text'
export type WidgetType = 'beacon' | 'smart-tip' | 'popup' | 'launchers'

export interface StudioProject {
  id: string
  name: string
  mode: 'preview' | 'edit'
}

export interface ContentItem {
  id: string
  type: ContentType
  title: string
  icon: string
  description?: string
  steps?: FlowStep[]
}

export interface WidgetItem {
  id: string
  type: WidgetType
  title: string
  icon: string
  description?: string
  config?: Record<string, unknown>
}

export interface FlowStep {
  id: string
  title: string
  description: string
  targetSelector?: string
  position?: 'top' | 'bottom' | 'left' | 'right'
  order: number
}

export interface StudioState {
  project: StudioProject
  activeView: 'home' | 'content-editor' | 'widget-editor' | 'settings'
  selectedContent: ContentItem | null
  selectedWidget: WidgetItem | null
  isPanelOpen: boolean
}


