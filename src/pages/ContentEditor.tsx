import React from 'react'
import { useParams } from 'react-router-dom'
import FlowEditor from './FlowEditor'
import GenericContentEditor from './GenericContentEditor'

const ContentEditor: React.FC = () => {
  const { type = 'flow' } = useParams<{ type: string }>()

  if (type === 'flow') {
    return <FlowEditor />
  }

  return <GenericContentEditor type={type} />
}

export default ContentEditor


